"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------
   A wall of vertical films.

   Each tile shows a still. Hovering it starts the real clip, muted, in place —
   the work itself becomes the hover state, so the page needs no decoration to
   look alive. Clicking opens the film full height with sound.

   Stills are cheap (a JPEG), so ten of them cost less than one video would.
   No video is fetched until a pointer actually lands on a tile.
   ------------------------------------------------------------------------- */

function FilmTile({
  film,
  index,
  onOpen,
}: {
  film: Project;
  index: number;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();

  const enter = useCallback(() => {
    if (reduced) return;
    setArmed(true);
  }, [reduced]);

  const leave = useCallback(() => {
    const v = videoRef.current;
    if (v) {
      v.pause();
      try {
        v.currentTime = 0;
      } catch {
        /* seeking before metadata is fine to ignore */
      }
    }
    setPlaying(false);
  }, []);

  // Start playback once the element exists, not on the hover event itself.
  useEffect(() => {
    if (!armed) return;
    const v = videoRef.current;
    if (!v) return;
    const play = () => {
      void v.play().then(() => setPlaying(true)).catch(() => {});
    };
    if (v.readyState >= 2) play();
    else v.addEventListener("loadeddata", play, { once: true });
    return () => v.removeEventListener("loadeddata", play);
  }, [armed]);

  return (
    <article
      className="group/film relative"
      onMouseEnter={enter}
      onMouseLeave={leave}
    >
      <div className="hairline" />

      <div className="flex items-baseline gap-3 py-3">
        <span className="label shrink-0 text-muted tabular-nums transition-colors duration-500 group-hover/film:text-fg">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="label min-w-0 flex-1 truncate transition-colors duration-500">
          {film.title}
        </h3>
        {film.duration && (
          /* Held back on the narrowest screens so the title keeps its room. */
          <span className="label hidden shrink-0 text-muted tabular-nums sm:block">
            {film.duration}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`Play ${film.title}`}
        className="relative block w-full cursor-pointer overflow-hidden bg-veil"
        style={{ aspectRatio: "9 / 16" }}
      >
        {film.thumbnail && (
          <Image
            src={film.thumbnail}
            alt={film.title}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 19vw"
            className={cn(
              "object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              "group-hover/film:scale-[1.03]",
              playing ? "opacity-0" : "opacity-100"
            )}
          />
        )}

        {armed && (
          <video
            ref={videoRef}
            src={film.video?.id}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
              playing ? "opacity-100" : "opacity-0"
            )}
          />
        )}

        {/* Bottom scrim + cue. Restrained: the frame is the point. */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent opacity-0 transition-opacity duration-500 group-hover/film:opacity-100" />
        <span className="label pointer-events-none absolute bottom-4 left-4 translate-y-2 text-white opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/film:translate-y-0 group-hover/film:opacity-100">
          Play ↗
        </span>
      </button>
    </article>
  );
}

export default function FilmWall({
  films,
  className,
  /** Offsets alternate columns so the wall reads as a strip, not a table. */
  stagger = true,
  /**
   * "archive" packs five across for browsing everything.
   * "showcase" runs six across in a single row — a curated strip, not a grid.
   */
  variant = "archive",
  /**
   * How many tiles survive on phones. The rest are hidden rather than dropped,
   * so the markup stays the same at every size.
   */
  mobileLimit,
}: {
  films: Project[];
  className?: string;
  stagger?: boolean;
  variant?: "archive" | "showcase";
  mobileLimit?: number;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const current = open === null ? null : films[open];

  const step = useCallback(
    (dir: number) =>
      setOpen((i) => (i === null ? null : (i + dir + films.length) % films.length)),
    [films.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, step]);

  return (
    <>
      <div
        className={cn(
          "grid grid-cols-2 gap-x-[clamp(0.75rem,1.6vw,1.5rem)] gap-y-[clamp(2rem,4vw,3.5rem)]",
          "md:grid-cols-3",
          variant === "showcase" ? "lg:grid-cols-6" : "lg:grid-cols-5",
          className
        )}
      >
        {films.map((film, i) => (
          <div
            key={film.slug}
            className={cn(
              stagger && "md:max-lg:[&:nth-child(3n+2)]:translate-y-8",
              stagger &&
                (variant === "showcase"
                  ? "lg:[&:nth-child(2n)]:translate-y-10"
                  : "lg:[&:nth-child(5n+2)]:translate-y-10 lg:[&:nth-child(5n+4)]:translate-y-10"),
              mobileLimit !== undefined && i >= mobileLimit && "hidden md:block"
            )}
          >
            <FilmTile film={film} index={i} onOpen={() => setOpen(i)} />
          </div>
        ))}
      </div>

      {/* Player */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-[#050505]/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            {/* Header */}
            <div className="shell flex shrink-0 items-baseline justify-between gap-6 py-5">
              <span className="label text-white/60">
                <span className="tabular-nums">
                  {String((open ?? 0) + 1).padStart(2, "0")}
                </span>
                <span className="mx-2 opacity-40">/</span>
                {current.title}
              </span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="label cursor-pointer text-white/60 transition-colors hover:text-white"
              >
                Close ✕
              </button>
            </div>

            {/* Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous film"
                className="label absolute left-2 z-10 hidden cursor-pointer p-4 text-white/50 transition-colors hover:text-white sm:block"
              >
                ←
              </button>

              <motion.video
                key={current.slug}
                initial={{ opacity: 0, scale: reduced ? 1 : 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                src={current.video?.id}
                poster={current.thumbnail}
                controls
                autoPlay
                playsInline
                controlsList="nodownload"
                className="max-h-full max-w-full bg-black"
                style={{ aspectRatio: current.video?.aspect ?? "9 / 16" }}
              />

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next film"
                className="label absolute right-2 z-10 hidden cursor-pointer p-4 text-white/50 transition-colors hover:text-white sm:block"
              >
                →
              </button>
            </div>

            {/* Footer meta */}
            <div className="shell flex shrink-0 items-baseline justify-between gap-6 pb-6">
              <span className="label text-white/40">
                {[current.series, current.duration].filter(Boolean).join(" · ")}
              </span>
              <span className="label hidden text-white/40 sm:block">
                ← → to move · Esc to close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
