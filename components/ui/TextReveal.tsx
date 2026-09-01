"use client";

import { motion, useReducedMotion } from "framer-motion";
import { createElement } from "react";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface TextRevealProps {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

/**
 * Word-by-word mask reveal. Each word carries its own overflow box, so the
 * type rises out of the line without needing line measurement — it reflows
 * correctly at every breakpoint.
 */
export default function TextReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  once = true,
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  const MotionTag = motion[as] as typeof motion.h2;

  if (reduced) {
    return createElement(as, { className }, text);
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="mask-word"
          aria-hidden
        >
          {/* The inner span must be `block`, not `inline-block`: an inline-block
              inside the inline-block mask resolves its width against the
              parent’s unresolved width and collapses to a fraction of the
              word, clipping the very text the mask is meant to reveal. */}
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              visible: { y: "0%" },
            }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
