#!/usr/bin/env bash
# Compress every film in public/videos for the web, using the AVFoundation
# transcoder in compress.swift (macOS built-in — no ffmpeg needed).
#
#   ./scripts/compress-all.sh [longEdge] [kbps] [outDir]
#
# Writes alongside the originals as <name>-web.mp4 by default.
set -euo pipefail

LONG_EDGE="${1:-1080}"
KBPS="${2:-1100}"
OUT_DIR="${3:-public/videos/web}"

mkdir -p "$OUT_DIR"

for f in public/videos/*.mp4; do
  [ -e "$f" ] || continue
  name="$(basename "$f")"
  out="$OUT_DIR/$name"
  if [ -f "$out" ]; then
    echo "skip $name (already done)"
    continue
  fi
  swift scripts/compress.swift "$f" "$out" "$LONG_EDGE" "$KBPS" 2>/dev/null || echo "FAILED $name"
done

echo
echo "originals: $(du -sh public/videos/*.mp4 2>/dev/null | awk '{s+=$1} END {print s}')"
du -sh "$OUT_DIR"
