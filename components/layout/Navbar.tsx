"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { nav, site, socials } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * The navigation is set in `mix-blend-difference`, so it inverts itself
 * against whichever canvas is behind it — white over ink, black over paper —
 * without ever needing to know which section it is passing.
 *
 * It retracts on the way down and returns on the way up.
 */
export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (!open) {
        setHidden(y > last && y > 180);
      }
      last = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Lock the page while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: reduced ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-white",
          !open && "mix-blend-difference"
        )}
      >
        <nav
          className={cn(
            "shell flex items-center justify-between transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            scrolled ? "py-4 sm:py-5" : "py-6 sm:py-9"
          )}
          aria-label="Primary"
        >
          <Link
            href="/"
            className="label cursor-pointer tracking-[0.24em] hover:opacity-60 transition-opacity duration-300"
            data-cursor="link"
            onClick={() => setOpen(false)}
          >
            {site.name}
          </Link>

          {/* Desktop */}
          <ul className="hidden items-center gap-8 md:flex lg:gap-11">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  target={"external" in item && item.external ? "_blank" : undefined}
                  rel={"external" in item && item.external ? "noreferrer noopener" : undefined}
                  className="label link-underline cursor-pointer"
                  data-cursor="link"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="label -mr-1 cursor-pointer px-1 py-2 md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="canvas-ink fixed inset-0 z-40 bg-bg text-fg md:hidden"
          >
            <div className="shell flex h-full flex-col justify-between pb-[max(2rem,env(safe-area-inset-bottom))] pt-32">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <li key={item.label} className="border-b border-line">
                    <motion.div
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: reduced ? 0 : 0.16 + i * 0.05,
                        duration: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        target={"external" in item && item.external ? "_blank" : undefined}
                        className="flex items-baseline justify-between py-5"
                      >
                        <span className="display text-h3">{item.label}</span>
                        <span className="label text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-10">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    className="label text-muted"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
