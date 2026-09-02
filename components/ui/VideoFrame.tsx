"use client";

import { useEffect, useRef, useState } from "react";
import Plate from "./Plate";
import type { ProjectVideo } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Video that costs nothing until it is wanted.
 *
 * Nothing is requested until the frame is near the viewport. At that point a
 * self-hosted file loads only its metadata and parks on a frame just after the
 * start — that frame is the poster, so no separate thumbnail files are needed.
 * YouTube and Vimeo stay entirely unloaded until the viewer presses play.
 *
 * Self-hosted files must have their `moov` atom at the front, or the browser
 * downloads the whole clip to read metadata. `scripts/faststart.py` does that.
 */
export default function VideoFrame({
  video,
  title,
  className,
  label = "Video",
  /** Frame used as the poster, in seconds. Late enough to clear a
   *  typical opening transition; override per video in the data. */
  posterAt = 1.5,
}: {
  video?: ProjectVideo;
  title: string;
  className?: string;
  label?: string;
  posterAt?: number;
}) {
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const aspect = video?.aspect ?? "16 / 9";
  const ready = Boolean(video?.id);

  // Only reach for the network once the frame is close to being seen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  if (!ready || failed) {
    return <Plate aspect={aspect} label={failed ? "Video unavailable" : label} className={className} />;
  }

  const isFile = video!.provider === "file";

  const embedSrc =
    video!.provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${video!.id}?autoplay=1&rel=0&modestbranding=1`
      : `https://player.vimeo.com/video/${video!.id}?autoplay=1&title=0&byline=0&portrait=0`;

  const play = () => {
    setPlaying(true);
    const el = videoRef.current;
    if (el) {
      el.currentTime = 0;
      el.muted = false;
      void el.play();
    }
  };

  return (
    <div
      ref={wrapRef}
      className={cn("group/video relative overflow-hidden bg-veil", className)}
      style={{ aspectRatio: aspect }}
    >
      {isFile ? (
        near ? (
          <video
            ref={videoRef}
            /* The media fragment parks the file on a real frame, which the
               browser then paints as the poster. */
            src={`${video!.id}#t=${video!.posterAt ?? posterAt}`}
            poster={video!.poster}
            preload="metadata"
            muted
            playsInline
            controls={playing}
            controlsList="nodownload"
            onError={() => setFailed(true)}
            onEnded={() => setPlaying(false)}
            className="h-full w-full object-cover"
          />
        ) : null
      ) : playing ? (
        <iframe
          src={embedSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <Plate
          src={video!.poster}
          alt={title}
          aspect={aspect}
          label={label}
          className="absolute inset-0"
        />
      )}

      {/* Play affordance — removed once the viewer is watching. */}
      {!playing && (
        <button
          type="button"
          onClick={play}
          aria-label={`Play ${title}`}
          className="absolute inset-0 flex cursor-pointer items-center justify-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line-strong bg-bg/25 backdrop-blur-[2px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/video:scale-110 sm:h-16 sm:w-16">
            <span className="ml-[3px] block h-0 w-0 border-y-[7px] border-l-[12px] border-y-transparent border-l-current" />
          </span>
        </button>
      )}
    </div>
  );
}
