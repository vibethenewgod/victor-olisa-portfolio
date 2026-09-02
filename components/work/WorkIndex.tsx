import Link from "next/link";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import Reveal from "@/components/ui/Reveal";
import Plate from "@/components/ui/Plate";
import ArrowLink from "@/components/ui/ArrowLink";
import { byCategory, categories, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

/*
 * An asymmetric rhythm: sizes and offsets cycle so no two rows sit level.
 * The offsets only start at `lg` — on a tablet the narrow columns squeeze the
 * titles, so that width gets a plain two-up grid instead.
 */
const composition = [
  { cls: "md:col-span-6 lg:col-span-7 lg:col-start-1", aspect: "4 / 3" },
  { cls: "md:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-[-6vw]", aspect: "3 / 4" },
  { cls: "md:col-span-6 lg:col-span-5 lg:col-start-2", aspect: "1 / 1" },
  { cls: "md:col-span-6 lg:col-span-6 lg:col-start-7 lg:mt-[-4vw]", aspect: "4 / 3" },
];

export default function WorkIndex({
  category,
  intro,
  next,
}: {
  category: ProjectCategory;
  intro: string;
  next: { title: string; href: string };
}) {
  const meta = categories[category];
  const items = byCategory(category);

  return (
    <>
      <PageHero
        index={meta.index}
        eyebrow="Selected Work"
        title={meta.title}
        intro={intro}
        meta={[
          { label: "Discipline", value: meta.title },
          { label: "Projects", value: items.length ? String(items.length) : "On request" },
          { label: "Detail", value: "Case studies" },
          { label: "Covering", value: meta.services.slice(0, 2).join(", ") },
        ]}
        back={{ href: "/#work", label: "All work" }}
      />

      <section className="canvas-ink bg-bg pb-section pt-[clamp(3rem,7vw,6rem)] text-fg">
        {items.length === 0 && (
          <div className="shell">
            <Reveal>
              <div className="border-y border-line py-[clamp(3rem,8vw,7rem)]">
                <p className="display text-h3 max-w-[22ch]">
                  Case studies for this work are being written.
                </p>
                <p className="text-body-lg mt-6 max-w-[46ch] text-muted">
                  Happy to walk you through any of it in the meantime.
                </p>
                <div className="mt-10">
                  <ArrowLink href="/#contact" size="lg">
                    Get in touch
                  </ArrowLink>
                </div>
              </div>
            </Reveal>
          </div>
        )}

        <div className="shell grid gap-[clamp(4rem,9vw,9rem)] md:grid-cols-12 md:gap-x-8">
          {items.map((project, i) => {
            const c = composition[i % composition.length];
            // Screenshots keep their browser proportions; only the widths vary.
            const aspect = category === "web" ? "16 / 10" : c.aspect;

            return (
              <Reveal
                key={project.slug}
                className={cn("md:self-start", c.cls)}
                y={40}
              >
                <Link
                  href={`/work/${category}/${project.slug}`}
                  className="group block cursor-pointer"
                >
                  <Plate
                    src={project.thumbnail}
                    alt={project.title}
                    aspect={aspect}
                    label={project.title}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  <div className="mt-6 flex items-baseline gap-5">
                    <span className="label shrink-0 text-muted tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2
                        className={cn(
                          "display text-h3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5",
                          project.placeholder && "text-muted"
                        )}
                      >
                        {project.title}
                      </h2>
                      <p className="text-micro mt-2 text-muted">
                        {project.description}
                      </p>
                    </div>
                    <span className="label shrink-0 whitespace-nowrap text-muted tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  {project.services && project.services.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 pl-[calc(2ch+1.25rem)]">
                      {project.services.map((s, si) => (
                        <li key={`${s}-${si}`} className="label text-muted">
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              </Reveal>
            );
          })}
        </div>

      </section>

      <NextUp label="Next" title={next.title} href={next.href} />
    </>
  );
}
