"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/data/site";

const rise = {
  hidden: { y: "112%" },
  visible: { y: "0%" },
};

/**
 * The opening statement. Two lines of the name at the largest size the
 * viewport allows, the creative statement set as a counterweight to the
 * right, and nothing else competing for attention.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.15]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      ref={ref}
      className="canvas-ink grain relative flex min-h-svh flex-col justify-between overflow-hidden bg-bg pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[clamp(7rem,16vh,11rem)] text-fg"
    >
      {/* On phones everything anchors to the bottom as one block, so the
          opening reads as air then name, rather than a tall empty gap.
          From tablet up the meta row returns to the top rule. */}
      <motion.div
        style={{ y, opacity: fade }}
        className="flex flex-1 flex-col justify-end sm:justify-between"
      >
        {/* Meta row */}
        <div className="shell">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9, ease }}
            className="flex items-start justify-between gap-6"
          >
            {/* On phones the role sits under the name instead, so the top
                rule stays a single quiet line. */}
            <p className="label hidden text-muted sm:block">
              {site.roles.join(" · ")}
            </p>
            <p className="label flex items-center gap-2 text-muted whitespace-nowrap">
              <span className="relative flex h-[6px] w-[6px]">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                <span className="relative inline-flex h-full w-full rounded-full bg-current" />
              </span>
              Open for work
            </p>
          </motion.div>
        </div>

        {/* Name + statement */}
        <div className="shell mt-7 sm:mt-[clamp(3rem,10vh,7rem)]">
          <motion.h1
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.09, delayChildren: 0.15 }}
            className="display text-mega uppercase"
          >
            <span className="mask-line block">
              <motion.span
                className="block"
                variants={reduced ? undefined : rise}
                transition={{ duration: 1.25, ease }}
              >
                Victor
              </motion.span>
            </span>
            <span className="mask-line block">
              <motion.span
                className="block"
                variants={reduced ? undefined : rise}
                transition={{ duration: 1.25, ease }}
              >
                Olisa
              </motion.span>
            </span>
          </motion.h1>

          <p className="label mt-7 text-muted sm:hidden">
            {site.roles.join(" · ")}
          </p>

          <div className="mt-[clamp(2rem,5vw,4rem)] grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5 md:col-start-8">
              <span className="mask-line block">
                <motion.p
                  initial={reduced ? { opacity: 0 } : { y: "110%" }}
                  animate={reduced ? { opacity: 1 } : { y: "0%" }}
                  transition={{ duration: 1.2, delay: 0.5, ease }}
                  className="text-lead tracking-[-0.02em]"
                >
                  {site.statement}
                </motion.p>
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.15, ease }}
        className="shell mt-12 flex items-end justify-between gap-6"
      >
        <a href="#opportunities" className="label group flex items-center gap-4 text-muted">
          <span className="relative block h-9 w-px overflow-hidden bg-line">
            <span
              aria-hidden
              className="absolute inset-x-0 block h-full bg-fg"
              style={{ animation: "vo-scroll-hint 2.6s cubic-bezier(0.76,0,0.24,1) infinite" }}
            />
          </span>
          <span className="transition-colors duration-300 group-hover:text-fg">
            Scroll to explore ↓
          </span>
        </a>
        <p className="label hidden text-muted sm:block">Portfolio — Vol. 01</p>
      </motion.div>
    </section>
  );
}
