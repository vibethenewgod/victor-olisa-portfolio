"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** How far the button leans toward the pointer, in px. */
  strength?: number;
}

/**
 * A primary CTA that leans toward the cursor. Desktop only — on touch it is
 * a plain, large tap target.
 */
export default function MagneticButton({
  href,
  children,
  className,
  strength = 26,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 18, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 180, damping: 18, mass: 0.35 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength * 0.6);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  const isExternal =
    href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf");

  const content = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={cn(
        "relative inline-flex items-center gap-4 sm:gap-6",
        "border border-line-strong px-7 py-4 sm:px-10 sm:py-6",
        "text-lead leading-none tracking-[-0.03em] whitespace-nowrap",
        "transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "overflow-hidden cursor-pointer",
        className
      )}
      data-cursor="cta"
    >
      {/* Inversion wipe */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 origin-bottom bg-fg transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)]",
          hovered ? "scale-y-100" : "scale-y-0"
        )}
      />
      <span
        className={cn(
          "relative z-10 transition-colors duration-300",
          hovered && "text-bg"
        )}
      >
        {children}
      </span>
      <span
        aria-hidden
        className={cn(
          "relative z-10 text-[0.8em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          hovered ? "translate-x-1 text-bg" : ""
        )}
      >
        →
      </span>
    </motion.span>
  );

  const props = {
    ref,
    onMouseMove: handleMove,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: reset,
    className: "inline-block",
  };

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel="noreferrer noopener"
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {content}
    </Link>
  );
}
