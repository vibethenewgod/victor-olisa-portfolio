"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * A single inverted dot that opens into a ring over anything interactive.
 * Desktop, fine-pointer, non-reduced-motion only.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.28 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.28 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const el = e.target as HTMLElement | null;
      setActive(
        Boolean(
          el?.closest?.(
            'a, button, [data-cursor], input, textarea, select, [role="button"]'
          )
        )
      );
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{ x: sx, y: sy }}
    >
      {/* A ring that opens around the native pointer over interactive things.
          The native cursor is never hidden — it stays the source of truth. */}
      <motion.span
        className="block h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
        initial={false}
        animate={{
          opacity: visible && active ? 1 : 0,
          scale: active ? 1 : 0.35,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  );
}
