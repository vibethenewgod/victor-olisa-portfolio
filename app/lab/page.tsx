import type { Metadata } from "next";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import Reveal from "@/components/ui/Reveal";
import LabGrid from "@/components/sections/LabGrid";
import { lab } from "@/data/lab";
import { isEnabled } from "@/data/sections";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "The Lab",
  description:
    "Experiments, ideas and things Victor Olisa is building just because he can.",
};

export default function LabPage() {
/* Hidden while the section is switched off in data/sections.ts, so the page
   cannot be reached by URL either. */
  if (!isEnabled("lab")) notFound();

  return (
    <>
      <PageHero
        index="07"
        eyebrow="The Lab"
        title="Experiments, ideas and things I’m building just because I can."
        intro="Not everything here is finished, and that’s the point. This is where I test tools, chase ideas and work things out in public."
        meta={[
          { label: "Entries", value: String(lab.length) },
          { label: "Fields", value: "AI, web, creative" },
          { label: "Finished", value: "Rarely" },
          { label: "Updated", value: "Ongoing" },
        ]}
        back={{ href: "/", label: "Home" }}
      />

      <section className="canvas-ink bg-bg pb-section pt-[clamp(2rem,5vw,4rem)] text-fg">
        <div className="shell">
          <LabGrid />

          {lab.some((e) => e.placeholder) && (
            <Reveal>
              <p className="label mt-8 text-muted">
                Add experiments in <span className="text-fg">data/lab.ts</span>
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <NextUp label="Next" title="Notes" href="/notes" />
    </>
  );
}
