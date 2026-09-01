import type { Metadata } from "next";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import Reveal from "@/components/ui/Reveal";
import VideoFrame from "@/components/ui/VideoFrame";
import ArrowLink from "@/components/ui/ArrowLink";
import { byCategory, categories } from "@/data/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Videography",
  description: "Selected moving image work by Victor Olisa.",
};

export default function VideographyPage() {
  const films = byCategory("videography");
  const meta = categories.videography;

  return (
    <>
      <PageHero
        index={meta.index}
        eyebrow="Selected Work"
        title="Videography"
        intro="Selected moving image work — direction, camera and edit. Each film sits on its own, at the size it was meant to be seen."
        meta={[
          { label: "Discipline", value: "Moving image" },
          { label: "Films", value: String(films.length) },
          { label: "Formats", value: "Landscape & vertical" },
          { label: "Status", value: "Adding work" },
        ]}
        back={{ href: "/#work", label: "All work" }}
      />

      <section className="canvas-ink bg-bg pb-section pt-[clamp(3rem,7vw,6rem)] text-fg">
        <div className="shell flex flex-col gap-[clamp(5rem,12vw,12rem)]">
          {films.map((film, i) => {
            const vertical = film.video?.aspect === "9 / 16";

            return (
              <article key={film.slug} id={film.slug}>
                {/* Title bar */}
                <Reveal>
                  <div className="hairline" />
                  <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 py-5 sm:gap-x-10">
                    <span className="label text-muted tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2
                      className={cn(
                        "display text-h3",
                        film.placeholder && "text-muted"
                      )}
                    >
                      {film.title}
                    </h2>
                    <span className="label ml-auto text-muted tabular-nums">
                      {film.year}
                    </span>
                  </div>
                </Reveal>

                {/* Frame */}
                <Reveal y={40} delay={0.05}>
                  <div
                    className={cn(
                      vertical &&
                        "mx-auto w-full max-w-[min(26rem,80vw)] sm:max-w-[22rem]"
                    )}
                  >
                    <VideoFrame
                      video={film.video}
                      title={film.title}
                      label={vertical ? "Vertical film" : "Film"}
                    />
                  </div>
                </Reveal>

                {/* Caption */}
                <div className="mt-8 grid gap-6 md:grid-cols-12 md:gap-8">
                  <Reveal className="md:col-span-5" delay={0.08}>
                    <p className="text-body-lg max-w-[40ch] text-muted">
                      {film.description}
                    </p>
                  </Reveal>

                  <Reveal className="md:col-span-3 md:col-start-7" delay={0.1}>
                    <p className="label text-muted">Role</p>
                    <ul className="mt-3 flex flex-col gap-1">
                      {(film.services ?? []).map((s, si) => (
                        <li key={`${s}-${si}`} className="text-micro">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  {film.externalUrl && (
                    <Reveal className="md:col-span-2 md:col-start-11" delay={0.12}>
                      <ArrowLink href={film.externalUrl} external>
                        Watch
                      </ArrowLink>
                    </Reveal>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {films.some((f) => f.placeholder) && (
          <div className="shell mt-[clamp(3rem,6vw,5rem)]">
            <Reveal>
              <p className="label text-muted">
                Add films in <span className="text-fg">data/projects.ts</span> —
                set a YouTube or Vimeo id and the frame goes live.
              </p>
            </Reveal>
          </div>
        )}
      </section>

      <NextUp label="Next" title="Web Design" href="/work/web" />
    </>
  );
}
