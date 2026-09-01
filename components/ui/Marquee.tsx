"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * A single slow band of type. Used once on the page — restraint is the point.
 */
export default function Marquee({
  items,
  speed = 42,
  className,
}: {
  items: string[];
  /** Seconds per full loop. Higher is slower. */
  speed?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const track = [...items, ...items];

  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y border-line py-5",
        className
      )}
      aria-hidden
    >
      <div
        className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10 sm:gap-16 sm:pr-16"
        style={
          reduced
            ? undefined
            : { animation: `vo-marquee ${speed}s linear infinite` }
        }
      >
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="label flex items-center gap-10 sm:gap-16">
            {item}
            <span className="opacity-40">✳</span>
          </span>
        ))}
      </div>
      <div
        className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10 sm:gap-16 sm:pr-16"
        style={
          reduced
            ? undefined
            : { animation: `vo-marquee ${speed}s linear infinite` }
        }
      >
        {track.map((item, i) => (
          <span key={`b-${item}-${i}`} className="label flex items-center gap-10 sm:gap-16">
            {item}
            <span className="opacity-40">✳</span>
          </span>
        ))}
      </div>

    </div>
  );
}
