import Link from "next/link";
import { Section, SectionHead } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";
import Plate from "@/components/ui/Plate";
import ArrowLink from "@/components/ui/ArrowLink";
import { byCategory, categories, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

/* Each block flips the composition so the eye keeps moving down the page. */
const layout: Record<ProjectCategory, { flip: boolean; aspect: string }> = {
  videography: { flip: false, aspect: "16 / 9" },
  web: { flip: true, aspect: "4 / 3" },
  "creative-direction": { flip: false, aspect: "3 / 2" },
};

function WorkBlock({ category }: { category: ProjectCategory }) {
  const meta = categories[category];
  const { flip, aspect } = layout[category];
  const items = byCategory(category);
  const cover = items.find((p) => p.thumbnail)?.thumbnail;
  const services = Array.from(
    new Set(items.flatMap((p) => p.services ?? []))
  ).slice(0, 4);

  return (
    <Link
      href={meta.href}
      className="group block cursor-pointer"
      aria-label={`${meta.title} — ${meta.cta}`}
    >
      <article>
        {/* Title bar — the recurring full-width beat of this section. */}
        <Reveal>
          <div className="hairline" />
          <div className="pt-5 pb-[clamp(2rem,4vw,3.5rem)]">
            <div className="flex items-center justify-between gap-6">
              <span className="label text-muted tabular-nums">{meta.index}</span>
              <span
                aria-hidden
                className="hidden shrink-0 translate-y-1 text-h3 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 sm:block"
              >
                ↗
              </span>
            </div>
            <h3 className="display text-h2 mt-[clamp(1.5rem,3vw,2.5rem)] uppercase transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[clamp(0.5rem,1.5vw,1.75rem)]">
              {meta.title}
            </h3>
          </div>
        </Reveal>

        {/* Body — text column and visual, alternating sides. */}
        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <div
            className={cn(
              "flex flex-col justify-between gap-8 md:col-span-4",
              flip ? "md:col-start-9 md:order-2" : "md:col-start-1"
            )}
          >
            <Reveal delay={0.05}>
              <p className="text-body-lg max-w-[26ch]">{meta.blurb}</p>
            </Reveal>

            <div className="flex flex-col gap-6">
              {services.length > 0 && (
                <Reveal delay={0.1}>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {services.map((s) => (
                      <li key={s} className="label text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
              <Reveal delay={0.14}>
                <span className="label text-muted">
                  {items.length} {items.length === 1 ? "project" : "projects"}
                </span>
              </Reveal>
              <Reveal delay={0.18}>
                <ArrowLink href={meta.href} size="lg" interactive={false}>
                  {meta.cta}
                </ArrowLink>
              </Reveal>
            </div>
          </div>

          <Reveal
            className={cn(
              "md:col-span-7",
              flip ? "md:col-start-1 md:order-1" : "md:col-start-6"
            )}
            delay={0.08}
            y={40}
          >
            <Plate
              src={cover}
              alt={`${meta.title} preview`}
              aspect={aspect}
              label={`${meta.title} — preview`}
              sizes="(max-width: 768px) 100vw, 58vw"
            />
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
        index="04"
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
        <WorkBlock category="videography" />
        <WorkBlock category="web" />
        <WorkBlock category="creative-direction" />
      </div>
    </Section>
  );
}
