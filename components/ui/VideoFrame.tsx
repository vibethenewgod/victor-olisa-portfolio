"use client";

import { useState } from "react";
import Plate from "./Plate";
import type { ProjectVideo } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Click-to-load video. Nothing from YouTube or Vimeo is requested until the
 * viewer asks for it, which keeps the page quiet and fast. An empty `id`
 * falls back to the editorial plate.
 */
export default function VideoFrame({
  video,
  title,
  className,
  label = "Video",
}: {
  video?: ProjectVideo;
  title: string;
  className?: string;
  label?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const aspect = video?.aspect ?? "16 / 9";
  const ready = Boolean(video?.id);

  if (!ready) {
    return <Plate aspect={aspect} label={label} className={className} />;
  }

  const src =
    video!.provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${video!.id}?autoplay=1&rel=0&modestbranding=1`
      : video!.provider === "vimeo"
        ? `https://player.vimeo.com/video/${video!.id}?autoplay=1&title=0&byline=0&portrait=0`
        : video!.id;

  if (playing && video!.provider === "file") {
    return (
      <div className={cn("relative overflow-hidden bg-veil", className)} style={{ aspectRatio: aspect }}>
        <video
          src={src}
          poster={video!.poster}
          controls
          autoPlay
          playsInline
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (playing) {
    return (
      <div className={cn("relative overflow-hidden bg-veil", className)} style={{ aspectRatio: aspect }}>
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      className={cn("group/play relative block w-full cursor-pointer", className)}
    >
      <Plate
        src={video!.poster}
        alt={title}
        aspect={aspect}
        label={label}
        hoverScale
      >
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line-strong bg-bg/20 backdrop-blur-[2px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/play:scale-110 sm:h-20 sm:w-20">
            <span className="ml-1 block h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-current" />
          </span>
        </span>
      </Plate>
    </button>
  );
}
