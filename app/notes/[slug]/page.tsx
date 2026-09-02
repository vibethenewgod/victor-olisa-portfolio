import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import Reveal from "@/components/ui/Reveal";
import { findNote, publishedNotes } from "@/data/notes";
import { isEnabled } from "@/data/sections";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  if (!isEnabled("notes")) return [];
  return publishedNotes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const note = findNote(slug);
  if (!note) return { title: "Not found" };
  return { title: note.title, description: note.excerpt };
}

export default async function NotePage({ params }: Params) {
  const { slug } = await params;
  if (!isEnabled("notes")) notFound();
  const note = findNote(slug);
  if (!note) notFound();

  const index = publishedNotes.findIndex((n) => n.slug === slug);
  const next = publishedNotes[(index + 1) % publishedNotes.length];
  const hasBody = (note.body?.length ?? 0) > 0;

  return (
    <>
      <PageHero
        index={String(index + 1).padStart(2, "0")}
        eyebrow="Notes"
        title={note.title}
        intro={note.excerpt}
        meta={[
          { label: "Date", value: note.date },
          { label: "Subject", value: note.tag ?? "—" },
          { label: "Reading time", value: note.readingTime ?? "—" },
          { label: "Status", value: hasBody ? "Published" : "In progress" },
        ]}
        back={{ href: "/notes", label: "All notes" }}
      />

      <article className="canvas-paper bg-bg pb-section pt-section text-fg">
        <div className="shell grid md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-4">
            {hasBody ? (
              <div className="flex flex-col gap-[clamp(1.5rem,3vw,2.25rem)]">
                {note.body!.map((paragraph, i) => (
                  <Reveal key={i}>
                    <p className="text-body-lg text-muted">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal>
                <div className="border-y border-line py-[clamp(3rem,7vw,6rem)]">
                  <p className="display text-h3 max-w-[20ch]">
                    This one is still being written.
                  </p>
                  <p className="text-micro mt-6 max-w-[46ch] text-muted">
                    Add the body paragraphs for this note under{" "}
                    <span className="text-fg">body</span> in{" "}
                    <span className="text-fg">data/notes.ts</span> and it will
                    appear here.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </article>

      <NextUp
        label={publishedNotes.length > 1 ? "Next note" : "Back to"}
        title={publishedNotes.length > 1 ? next.title : "All notes"}
        href={publishedNotes.length > 1 ? `/notes/${next.slug}` : "/notes"}
      />
    </>
  );
}
