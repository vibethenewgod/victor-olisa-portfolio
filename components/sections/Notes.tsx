import Link from "next/link";
import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import ArrowLink from "@/components/ui/ArrowLink";
import { publishedNotes } from "@/data/notes";

export default function Notes() {
  return (
    <Section id="notes" canvas="paper">
      <SectionHead
        index={sectionIndex("notes")}
        eyebrow="Notes"
        title="Thoughts, observations and things I’m figuring out."
        note="Written slowly, published quietly"
      />

      <div className="shell mt-[clamp(3rem,7vw,6rem)]">
        <ul>
          {publishedNotes.slice(0, 4).map((note, i) => (
            <li key={note.slug} className="border-t border-line last:border-b">
              <Reveal>
                <Link
                  href={`/notes/${note.slug}`}
                  className="group grid cursor-pointer gap-3 py-[clamp(1.75rem,3.5vw,3rem)] md:grid-cols-12 md:gap-8"
                >
                  <span className="label text-muted tabular-nums md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="md:col-span-6">
                    <h3 className="display text-h3 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                      {note.title}
                    </h3>
                  </div>

                  <div className="md:col-span-4">
                    <p className="text-micro max-w-[42ch] text-muted">
                      {note.excerpt}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-4 md:col-span-1 md:justify-end">
                    <span className="label text-muted">{note.tag}</span>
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

        <Reveal>
          <div className="mt-12">
            <ArrowLink href="/notes" size="lg">
              Read all notes
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
