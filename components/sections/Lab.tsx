import Link from "next/link";
import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import { lab, labCategories } from "@/data/lab";
import { cn } from "@/lib/utils";

/**
 * The Lab runs on a different grid to the rest of the site — a loose,
 * ruled index card system. It should feel like a workbench, not a portfolio.
 */
export default function Lab() {
  return (
    <Section id="lab" canvas="ink">
      <SectionHead
        index={sectionIndex("lab")}
        eyebrow="The Lab"
        title="Experiments, ideas and things I’m building just because I can."
        note="Unfinished on purpose"
      />

      <div className="shell mt-[clamp(3rem,7vw,6rem)]">
        {/* Category index */}
        <Reveal>
          <ul className="flex flex-wrap gap-x-3 gap-y-2 border-y border-line py-5">
            {labCategories.map((c, i) => (
              <li key={c} className="label text-muted">
                {c}
                {i < labCategories.length - 1 && (
                  <span className="ml-3 opacity-40">/</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Entries */}
        <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {lab.map((entry, i) => {
            const inner = (
              <div
                className={cn(
                  "group relative flex h-full min-h-[clamp(14rem,22vw,19rem)] flex-col justify-between bg-bg p-6 transition-colors duration-500 sm:p-8",
                  entry.placeholder && "opacity-70"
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
                  <h3 className="display text-h3 leading-[1.05]">{entry.title}</h3>
                  <p className="text-micro mt-4 max-w-[34ch] text-muted">
                    {entry.description}
                  </p>
                </div>

                <div className="mt-8 flex items-end justify-between gap-4">
                  <span className="label text-muted tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {entry.href && (
                    <span
                      aria-hidden
                      className="text-h3 translate-y-1 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      ↗
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <Reveal key={`${entry.title}-${i}`} delay={i * 0.04}>
                {entry.href ? (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="block h-full cursor-pointer"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}

          {/* Trailing card — the lab is never finished. */}
          <Reveal delay={lab.length * 0.04}>
            <Link
              href="/lab"
              className="weave group flex h-full min-h-[clamp(14rem,22vw,19rem)] cursor-pointer flex-col justify-between bg-bg p-6 sm:p-8"
            >
              <span className="label text-muted">Next</span>
              <span className="display text-h3 max-w-[12ch]">
                Something is always in progress.
              </span>
              <span className="label">Enter the lab ↗</span>
            </Link>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-12">
            <ArrowLink href="/lab" size="lg">
              See everything in the lab
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
