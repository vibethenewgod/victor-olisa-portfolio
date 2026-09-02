import type { Metadata } from "next";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import Reveal from "@/components/ui/Reveal";
import VideoFrame from "@/components/ui/VideoFrame";
import ArrowLink from "@/components/ui/ArrowLink";
import { byCategory, categories } from "@/data/projects";

export const metadata: Metadata = {
  title: "Videography",
  description: "Selected moving image work by Victor Olisa.",
};

export default function VideographyPage() {
  const films = byCategory("videography");
  const meta = categories.videography;
  const needsTitles = films.some((f) => /^(Real Estate|Vlog) \d+$/.test(f.title));

  return (
    <>
      <PageHero
        index={meta.index}
        eyebrow="Selected Work"
        title="Videography"
        intro="Vertical films — shot, directed and cut for the feed. Press play on any of them; nothing loads until you do."
        meta={[
          { label: "Discipline", value: "Moving image" },
          { label: "Films", value: String(films.length) },
          { label: "Format", value: "Vertical 9:16" },
          { label: "Covering", value: meta.services.join(", ") },
        ]}
        back={{ href: "/#work", label: "All work" }}
      />

      <section className="canvas-ink bg-bg pb-section pt-[clamp(2rem,5vw,4rem)] text-fg">
        <div className="shell">
          <Reveal>
            <div className="hairline" />
          </Reveal>

          {/*
           * A uniform, numbered grid. Vertical work reads best at a consistent
           * size — the order carries the emphasis, not the scale.
           */}
          <ol className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-x-[clamp(1rem,2.5vw,2.5rem)] gap-y-[clamp(2.5rem,5vw,4.5rem)] sm:grid-cols-2 lg:grid-cols-3">
            {films.map((film, i) => (
              <li key={film.slug} id={film.slug}>
                <Reveal delay={(i % 3) * 0.06} y={34}>
                  <article>
                    <VideoFrame
                      video={film.video}
                      title={film.title}
                      label="Film"
                    />

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div className="flex min-w-0 items-baseline gap-4">
                        <span className="label shrink-0 text-muted tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-body-lg truncate">{film.title}</h2>
                      </div>
                      <span className="label shrink-0 text-muted tabular-nums">
                        {film.duration ?? film.year}
                      </span>
                    </div>

                    {film.description ? (
                      <p className="text-micro mt-2 max-w-[38ch] pl-[calc(2ch+1rem)] text-muted">
                        {film.description}
                      </p>
                    ) : null}

                    {film.externalUrl ? (
                      <div className="mt-3 pl-[calc(2ch+1rem)]">
                        <ArrowLink href={film.externalUrl} external>
                          Watch
                        </ArrowLink>
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          {needsTitles && (
            <Reveal>
              <p className="label mt-[clamp(2.5rem,5vw,4rem)] text-muted">
                Titles, years and descriptions live in{" "}
                <span className="text-fg">data/projects.ts</span> — the order
                above is the order in that file.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <NextUp label="Next" title="Web Design" href="/work/web" />
    </>
  );
}
