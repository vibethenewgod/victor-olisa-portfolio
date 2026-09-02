"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  /** Visual weight: inline text link, or a standalone section CTA. */
  size?: "sm" | "lg";
  /**
   * Render the cue without its own anchor. Use inside a parent that is already
   * a link, so the markup never nests one <a> inside another.
   */
  interactive?: boolean;
}

/**
 * The site's one link idiom: label, hairline that draws in, and an arrow that
 * steps away and returns.
 *
 * The anchor is the flex row itself rather than a wrapper around one. Nesting
 * an inline-level box inside an inline-block anchor makes the outer box resolve
 * its width against an unresolved inner width, and the label gets clipped.
 */
export default function ArrowLink({
  href,
  children,
  className,
  external,
  size = "sm",
  interactive = true,
}: ArrowLinkProps) {
  const classes = cn(
    "group/arrow relative inline-flex w-max shrink-0 items-center gap-3 whitespace-nowrap",
    size === "lg" ? "text-body-lg" : "text-micro",
    interactive && "cursor-pointer",
    className
  );

  const body = (
    <>
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute -bottom-[2px] left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/arrow:origin-left group-hover/arrow:scale-x-100 group-hover:origin-left group-hover:scale-x-100"
        />
      </span>
      <span
        aria-hidden
        className="relative block h-[1em] w-[1em] shrink-0 overflow-hidden"
      >
        <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/arrow:translate-x-full group-hover/arrow:-translate-y-full group-hover:translate-x-full group-hover:-translate-y-full">
          ↗
        </span>
        <span className="absolute inset-0 flex -translate-x-full translate-y-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/arrow:translate-x-0 group-hover/arrow:translate-y-0 group-hover:translate-x-0 group-hover:translate-y-0">
          ↗
        </span>
      </span>
    </>
  );

  // Inside a link, the cue is decoration: the parent owns the navigation.
  if (!interactive) {
    return (
      <span className={classes} data-cursor="link">
        {body}
      </span>
    );
  }

  const isExternal =
    external ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.endsWith(".pdf");

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel="noreferrer noopener"
        className={classes}
        data-cursor="link"
      >
        {body}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-cursor="link">
      {body}
    </Link>
  );
}
