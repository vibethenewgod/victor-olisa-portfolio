#!/usr/bin/env python3
"""
Move the `moov` atom of an MP4 from the end of the file to the front.

Camera and editor exports usually leave `moov` (the index) after the media
data, which means a browser has to download the whole file before it can play
or even seek. Moving it to the front makes the file progressively streamable.

This is a byte-level remux: no re-encoding, no quality loss. It does not make
files smaller — for that you still want ffmpeg.

    python3 scripts/faststart.py <src-dir-or-file> [--out DIR] [--rename]
"""

from __future__ import annotations

import argparse
import pathlib
import re
import shutil
import struct
import sys

CONTAINERS = {b"moov", b"trak", b"mdia", b"minf", b"stbl", b"edts", b"udta"}


def read_atoms(buf: bytes, start: int, end: int):
    """Yield (type, header_end, atom_end) for each atom in a byte range."""
    pos = start
    while pos + 8 <= end:
        size = struct.unpack_from(">I", buf, pos)[0]
        typ = bytes(buf[pos + 4 : pos + 8])
        head = pos + 8
        if size == 1:
            size = struct.unpack_from(">Q", buf, pos + 8)[0]
            head = pos + 16
        elif size == 0:
            size = end - pos
        if size < 8:
            return
        yield typ, head, pos + size
        pos += size


def shift_chunk_offsets(moov: bytes, delta: int) -> bytes:
    """Add `delta` to every chunk offset in the moov atom's stco/co64 tables."""
    out = bytearray(moov)

    def walk(start: int, end: int):
        for typ, head, stop in read_atoms(out, start, end):
            if typ in CONTAINERS:
                walk(head, stop)
            elif typ == b"stco":
                count = struct.unpack_from(">I", out, head + 4)[0]
                base = head + 8
                for i in range(count):
                    at = base + i * 4
                    struct.pack_into(">I", out, at, struct.unpack_from(">I", out, at)[0] + delta)
            elif typ == b"co64":
                count = struct.unpack_from(">I", out, head + 4)[0]
                base = head + 8
                for i in range(count):
                    at = base + i * 8
                    struct.pack_into(">Q", out, at, struct.unpack_from(">Q", out, at)[0] + delta)

    walk(0, len(out))
    return bytes(out)


def faststart(src: pathlib.Path, dst: pathlib.Path) -> str:
    data = src.read_bytes()
    top = list(read_atoms(data, 0, len(data)))
    kinds = [t for t, _, _ in top]

    if b"moov" not in kinds:
        return "skipped (no moov)"
    if b"mdat" not in kinds:
        return "skipped (no mdat)"
    if kinds.index(b"moov") < kinds.index(b"mdat"):
        if src != dst:
            shutil.copy2(src, dst)
        return "already faststart"

    moov_start = moov_end = None
    for typ, head, stop in top:
        if typ == b"moov":
            moov_start, moov_end = head - 8, stop
    moov = data[moov_start:moov_end]

    if b"cmov" in moov[:4096]:
        return "skipped (compressed moov — needs ffmpeg)"

    patched = shift_chunk_offsets(moov, len(moov))

    ftyp_end = 0
    for typ, head, stop in top:
        if typ == b"ftyp":
            ftyp_end = stop
            break

    dst.write_bytes(
        data[:ftyp_end] + patched + data[ftyp_end:moov_start] + data[moov_end:]
    )
    return "moved moov to front"


def web_name(name: str) -> str:
    stem = pathlib.Path(name).stem.strip().lower()
    stem = re.sub(r"\s+", " ", stem)
    m = re.match(r"^(.*?)\s*(\d+)$", stem)
    if m:
        stem = f"{m.group(1).strip()}-{int(m.group(2)):02d}"
    return re.sub(r"[^a-z0-9]+", "-", stem).strip("-") + ".mp4"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--out", default=None)
    ap.add_argument("--rename", action="store_true", help="slugify output filenames")
    args = ap.parse_args()

    src = pathlib.Path(args.src)
    files = sorted(src.glob("*.mp4")) if src.is_dir() else [src]
    if not files:
        print("no .mp4 files found", file=sys.stderr)
        return 1

    out_dir = pathlib.Path(args.out) if args.out else (src if src.is_dir() else src.parent)
    out_dir.mkdir(parents=True, exist_ok=True)

    for f in files:
        target = out_dir / (web_name(f.name) if args.rename else f.name)
        status = faststart(f, target)
        print(f"{f.name:<26} -> {target.name:<22} {status}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
