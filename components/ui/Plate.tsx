"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface PlateProps {
  src?: string;
  alt?: string;
  /** CSS aspect-ratio string, e.g. "16 / 9". */
  aspect?: string;
  /** Mono caption shown while the plate is empty. */
  label?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Scale the image slightly on hover of the parent `group`. */
  hoverScale?: boolean;
  children?: React.ReactNode;
}

/**
 * Every image on the site goes through here. With a `src` it renders the
 * picture; without one it renders a considered empty plate — hairline weave,
 * corner ticks, grain — so the layout reads as finished before the assets
 * arrive. Drop a file into /public/images and set `src` to replace it.
 */
export default function Plate({
  src,
  alt = "",
  aspect = "4 / 3",
  label = "Image",
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 60vw",
  hoverScale = true,
  children,
}: PlateProps) {
  return (
    <div
      className={cn(
        "grain relative overflow-hidden bg-veil",
        className
      )}
      style={{ aspectRatio: aspect }}
      data-cursor={src ? "view" : undefined}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-cover",
            hoverScale &&
              "transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          )}
        />
      ) : (
        <div className="weave absolute inset-0">
          {/* Corner ticks */}
          {[
            "left-3 top-3",
            "right-3 top-3",
            "left-3 bottom-3",
            "right-3 bottom-3",
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden
              className={cn(
                "absolute h-[7px] w-[7px] text-muted opacity-70",
                pos
              )}
            >
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
              <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
            </span>
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="label text-muted">{label}</span>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
