import Link from "next/link";
import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";
import Plate from "@/components/ui/Plate";
import DirectionPlate from "@/components/ui/DirectionPlate";
import ArrowLink from "@/components/ui/ArrowLink";
import FilmWall from "@/components/ui/FilmWall";
import {
  byCategory,
  categories,
  featuredBy,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

/* Web and creative direction flip their composition so the eye keeps moving. */
const layout: Record<ProjectCategory, { flip: boolean; aspect: string }> = {
  videography: { flip: false, aspect: "16 / 9" },
  web: { flip: true, aspect: "16 / 10" },
  "creative-direction": { flip: false, aspect: "3 / 2" },
};

/** The numbered rule that opens every discipline. */
function BlockHead({
  category,
  className,
}: {
  category: ProjectCategory;
  className?: string;
}) {
  const meta = categories[category];
  return (
    <Reveal className={className}>
      <div className="hairline" />
      <div className="flex items-baseline gap-6 py-6 sm:gap-10 sm:py-8">
        <span className="label shrink-0 text-muted tabular-nums">{meta.index}</span>
        <h3 className="display text-h2 uppercase transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[clamp(0.5rem,1.5vw,1.75rem)]">
          {meta.title}
        </h3>
        <span
          aria-hidden
          className="ml-auto hidden shrink-0 translate-y-1 text-h3 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 sm:block"
        >
          ↗
        </span>
      </div>
    </Reveal>
  );
}

/**
 * Videography carries real work, so it gets the room: a full-width wall of the
 * ten selected films rather than a single still. The block is not wrapped in a
 * link — each tile is its own control.
 */
function FilmBlock() {
  const meta = categories.videography;
  // Six on tablet and desktop, four on a phone. Change which six by
  // moving `featured` in data/projects.ts.
  const films = featuredBy("videography").slice(0, 6);
  const total = byCategory("videography").length;

  return (
    <article>
      <Link href={meta.href} className="group block cursor-pointer">
        <BlockHead category="videography" />
      </Link>

      <div className="flex flex-col gap-6 pb-[clamp(2rem,4vw,3.5rem)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-12">
        <Reveal>
          <p className="text-body-lg max-w-[30ch]">{meta.blurb}</p>
        </Reveal>
        <Reveal delay={0.06}>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
            {meta.services.map((s) => (
              <li key={s} className="label text-muted">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal y={40}>
        <FilmWall films={films} variant="showcase" mobileLimit={4} />
      </Reveal>

      <Reveal>
        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <ArrowLink href={meta.href} size="lg">
            View all {total} films
          </ArrowLink>
        </div>
      </Reveal>
    </article>
  );
}

/** Web and creative direction: one still, one column of type. */
function WorkBlock({ category }: { category: Exclude<ProjectCategory, "videography"> }) {
  const meta = categories[category];
  const { flip, aspect } = layout[category];
  const items = byCategory(category);
  const cover = items.find((p) => p.thumbnail)?.thumbnail;

  // With no case studies published yet, the discipline still gets to state
  // itself — it just points at a conversation instead of an empty index.
  const hasWork = items.length > 0;
  const argued = category === "creative-direction"; // its page argues the discipline
  const href = hasWork || argued ? meta.href : "/#contact";
  const cta = hasWork
    ? meta.cta
    : argued
      ? "Read the approach"
      : "Available on request";

  return (
    <Link
      href={href}
      className="group block cursor-pointer"
      aria-label={`${meta.title} — ${cta}`}
    >
      <article>
        <BlockHead category={category} />

        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <div
            className={cn(
              "flex flex-col justify-between gap-8 md:col-span-4",
              flip ? "md:order-2 md:col-start-9" : "md:col-start-1"
            )}
          >
            <Reveal delay={0.05}>
              <p className="text-body-lg max-w-[26ch]">{meta.blurb}</p>
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal delay={0.1}>
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  {meta.services.map((s) => (
                    <li key={s} className="label text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
              {hasWork && (
                <Reveal delay={0.14}>
                  <span className="label text-muted">
                    {items.length} {items.length === 1 ? "project" : "projects"}
                  </span>
                </Reveal>
              )}
              <Reveal delay={0.18}>
                <ArrowLink href={href} size="lg" interactive={false}>
                  {cta}
                </ArrowLink>
              </Reveal>
            </div>
          </div>

          <Reveal
            className={cn(
              "md:col-span-7",
              flip ? "md:order-1 md:col-start-1" : "md:col-start-6"
            )}
            delay={0.08}
            y={40}
          >
            {argued && !cover ? (
              <DirectionPlate aspect={aspect} />
            ) : (
              <Plate
                src={cover}
                alt={`${meta.title} preview`}
                aspect={aspect}
                label={meta.title}
                sizes="(max-width: 768px) 100vw, 58vw"
              />
            )}
          </Reveal>
        </div>
      </article>
    </Link>
  );
}

export default function SelectedWork() {
  return (
    <Section id="work" canvas="ink">
      <SectionHead
        index={sectionIndex("work")}
        eyebrow="Selected Work"
        note="Organised by discipline, not by client"
      />

      <div className="shell mt-[clamp(3rem,7vw,6rem)]">
        <TextReveal
          as="p"
          text="Three ways I put ideas into the world."
          className="display text-h3 max-w-[18ch]"
          stagger={0.03}
        />
      </div>

      <div className="shell mt-[clamp(4rem,9vw,9rem)] flex flex-col gap-[clamp(5rem,11vw,11rem)]">
        <FilmBlock />
        <WorkBlock category="web" />
        <WorkBlock category="creative-direction" />
      </div>
    </Section>
  );
}
