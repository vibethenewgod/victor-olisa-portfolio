"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * A single arrow that returns you to the top from anywhere on the page.
 *
 * It is an anchor to #top rather than a scroll handler, so the site's inertial
 * scrolling picks it up on the way — and it still works if JavaScript never
 * arrives. Set in `mix-blend-difference` like the navigation, so it inverts
 * itself against whichever canvas is behind it instead of guessing.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : 12 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-[80] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/45 text-white mix-blend-difference sm:h-14 sm:w-14"
          data-cursor="link"
        >
          {/* The arrow leaves upward and the next one arrives from below. */}
          <span className="relative block h-[1em] w-[1em] overflow-hidden text-body">
            <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
              ↑
            </span>
            <span className="absolute inset-0 flex translate-y-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
              ↑
            </span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
