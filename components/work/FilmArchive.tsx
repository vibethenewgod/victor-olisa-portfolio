"use client";

import { useMemo, useState } from "react";
import FilmWall from "@/components/ui/FilmWall";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * The full archive. A single filter rail across the top, then everything —
 * the point of this page is depth, so nothing is hidden behind pagination.
 */
export default function FilmArchive({
  films,
  series,
}: {
  films: Project[];
  series: string[];
}) {
  const [filter, setFilter] = useState<string>("All");
  const filters = ["All", ...series];

  const shown = useMemo(
    () => (filter === "All" ? films : films.filter((f) => f.series === filter)),
    [films, filter]
  );

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-4 border-b border-line pb-5">
        <div className="flex flex-wrap gap-x-2 gap-y-2">
          {filters.map((f) => {
            const count =
              f === "All" ? films.length : films.filter((x) => x.series === f).length;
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

        <span className="label text-muted">
          {shown.length} {shown.length === 1 ? "film" : "films"}
        </span>
      </div>

      <FilmWall films={shown} className="mt-[clamp(2.5rem,5vw,4rem)]" />
    </div>
  );
}
