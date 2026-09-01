import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

interface SectionProps {
  id?: string;
  canvas?: "ink" | "paper";
  className?: string;
  children: ReactNode;
  /** Trim the vertical rhythm for sections that sit inside a run. */
  size?: "default" | "sm" | "flush";
}

export function Section({
  id,
  canvas = "ink",
  className,
  children,
  size = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        canvas === "ink" ? "canvas-ink" : "canvas-paper",
        "relative bg-bg text-fg",
        size === "default" && "py-section",
        size === "sm" && "py-section-sm",
        className
      )}
    >
      {children}
    </section>
  );
}

interface SectionHeadProps {
  index: string;
  eyebrow: string;
  title?: string;
  /** Right-hand column note, set in body type. */
  note?: ReactNode;
  className?: string;
}

/**
 * The recurring masthead: a full-bleed hairline, a numbered mono index on
 * the left, an optional note on the right, then the display heading.
 */
export function SectionHead({
  index,
  eyebrow,
  title,
  note,
  className,
}: SectionHeadProps) {
  return (
    <div className={cn("shell", className)}>
      <Reveal>
        <div className="hairline" />
        <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
          <span className="label text-muted">
            <span className="tabular-nums">{index}</span>
            <span className="mx-2 opacity-40">/</span>
            {eyebrow}
          </span>
          {note ? (
            <span className="label text-muted sm:max-w-[54ch] sm:text-right">{note}</span>
          ) : null}
        </div>
      </Reveal>

      {title ? (
        <TextReveal
          as="h2"
          text={title}
          className="display text-h2 mt-[clamp(2.5rem,6vw,6rem)]"
        />
      ) : null}
    </div>
  );
}
