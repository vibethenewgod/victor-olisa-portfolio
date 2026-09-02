import type { Metadata } from "next";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import FilmArchive from "@/components/work/FilmArchive";
import { byCategory, categories, seriesFor } from "@/data/projects";

export const metadata: Metadata = {
  title: "Videography",
  description:
    "The full archive of Victor Olisa's moving image work — vertical films shot, directed and cut in-house.",
};

export default function VideographyPage() {
  const films = byCategory("videography");
  const meta = categories.videography;
  const series = seriesFor("videography");

  return (
    <>
      <PageHero
        index={meta.index}
        eyebrow="Selected Work"
        title="Videography"
        intro="The full archive. Vertical films, shot, directed and cut — hover any frame to see it move, click to watch it properly."
        meta={[
          { label: "Films", value: String(films.length) },
          { label: "Format", value: "Vertical 9:16" },
          { label: "Series", value: series.join(", ") },
          { label: "Covering", value: meta.services.join(", ") },
        ]}
        back={{ href: "/#work", label: "All work" }}
      />

      <section className="canvas-ink bg-bg pb-section pt-[clamp(1rem,3vw,2.5rem)] text-fg">
        <div className="shell">
          <FilmArchive films={films} series={series} />

        </div>
      </section>

      <NextUp label="Next" title="Web Design" href="/work/web" />
    </>
  );
}
