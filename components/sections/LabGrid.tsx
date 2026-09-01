"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { lab, labCategories, type LabCategory } from "@/data/lab";
import { cn } from "@/lib/utils";

type Filter = LabCategory | "All";

export default function LabGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduced = useReducedMotion();

  const filters: Filter[] = ["All", ...labCategories];
  const entries = useMemo(
    () => (filter === "All" ? lab : lab.filter((e) => e.category === filter)),
    [filter]
  );

  return (
    <div>
      {/* Filter row */}
      <div className="flex flex-wrap gap-x-2 gap-y-2 border-y border-line py-4">
        {filters.map((f) => {
          const count =
            f === "All" ? lab.length : lab.filter((e) => e.category === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={cn(
                "label cursor-pointer border px-3 py-2 transition-colors duration-300",
                active
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-line-strong hover:text-fg"
              )}
            >
              {f}
              <span className="ml-2 opacity-50 tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Entries */}
      <div className="mt-px grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {entries.map((entry, i) => (
            <motion.article
              key={`${entry.category}-${entry.title}-${i}`}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.03 }}
              className={cn(
                "group relative flex min-h-[clamp(15rem,24vw,21rem)] flex-col justify-between bg-bg p-6 sm:p-8",
                entry.placeholder && "opacity-75"
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="label text-muted">{entry.category}</span>
                {entry.status && (
                  <span className="label flex items-center gap-2 text-muted">
                    <span className="block h-[5px] w-[5px] rounded-full bg-current" />
                    {entry.status}
                  </span>
                )}
              </div>

              <div className="mt-10">
                <h2 className="display text-h3 leading-[1.05]">{entry.title}</h2>
                <p className="text-micro mt-4 max-w-[34ch] text-muted">
                  {entry.description}
                </p>
              </div>

              <div className="mt-8 flex items-end justify-between gap-4">
                <span className="label text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {entry.href && (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="label link-underline cursor-pointer"
                  >
                    Open ↗
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
