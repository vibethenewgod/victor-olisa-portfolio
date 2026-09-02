import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import Reveal from "@/components/ui/Reveal";
import { publishedNotes } from "@/data/notes";
import { isEnabled } from "@/data/sections";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Thoughts, observations and things Victor Olisa is learning and building.",
};

export default function NotesPage() {
/* Hidden while the section is switched off in data/sections.ts, so the page
   cannot be reached by URL either. */
  if (!isEnabled("notes")) notFound();

  return (
    <>
      <PageHero
        index="10"
        eyebrow="Notes"
        title="Thoughts, observations and things I’m figuring out."
        intro="Short pieces on creativity, technology and the work of making things. Written when there’s something worth saying."
        meta={[
          { label: "Entries", value: String(publishedNotes.length) },
          { label: "Subjects", value: "Craft, tech, process" },
          { label: "Length", value: "Short" },
          { label: "Schedule", value: "When ready" },
        ]}
        back={{ href: "/", label: "Home" }}
      />

      <section className="canvas-paper bg-bg pb-section pt-[clamp(3rem,7vw,6rem)] text-fg">
        <div className="shell">
          <ul>
            {publishedNotes.map((note, i) => (
              <li key={note.slug} className="border-t border-line last:border-b">
                <Reveal>
                  <Link
                    href={`/notes/${note.slug}`}
                    className="group grid cursor-pointer gap-4 py-[clamp(2rem,4vw,3.5rem)] md:grid-cols-12 md:gap-8"
                  >
                    <span className="label text-muted tabular-nums md:col-span-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="md:col-span-6">
                      <h2 className="display text-h3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                        {note.title}
                      </h2>
                      <p className="text-body mt-4 max-w-[52ch] text-muted">
                        {note.excerpt}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-6 md:col-span-4 md:col-start-9 md:justify-end">
                      <span className="label text-muted">{note.tag}</span>
                      <span className="label text-muted tabular-nums">
                        {note.date}
                      </span>
                      <span
                        aria-hidden
                        className="text-micro opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NextUp label="Next" title="The Lab" href="/lab" />
    </>
  );
}
