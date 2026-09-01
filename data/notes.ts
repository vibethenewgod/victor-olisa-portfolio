/* -------------------------------------------------------------------------
   NOTES — short editorial pieces. Titles come from the brief; the bodies
   are yours to write. Set `published: true` to surface a note.
   ------------------------------------------------------------------------- */

export interface Note {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime?: string;
  tag?: string;
  /** Body paragraphs. Empty while the note is still a placeholder. */
  body?: string[];
  published?: boolean;
  placeholder?: boolean;
}

export const notes: Note[] = [
  {
    slug: "things-im-currently-learning",
    title: "Things I’m currently learning",
    excerpt: "A running list of what has my attention right now, and why.",
    date: "—",
    tag: "Learning",
    body: [],
    published: true,
    placeholder: true,
  },
  {
    slug: "why-creatives-should-understand-technology",
    title: "Why creatives should understand technology",
    excerpt: "On the gap between having an idea and being able to build it yourself.",
    date: "—",
    tag: "Craft",
    body: [],
    published: true,
    placeholder: true,
  },
  {
    slug: "building-things-from-scratch",
    title: "Building things from scratch",
    excerpt: "What starting with an empty file teaches you that a template never will.",
    date: "—",
    tag: "Process",
    body: [],
    published: true,
    placeholder: true,
  },
  {
    slug: "how-ai-is-changing-creative-workflows",
    title: "How AI is changing creative workflows",
    excerpt: "Notes from working with new tools, and what still needs a human.",
    date: "—",
    tag: "Technology",
    body: [],
    published: true,
    placeholder: true,
  },
];

export const publishedNotes = notes.filter((n) => n.published);
export const findNote = (slug: string) => notes.find((n) => n.slug === slug);
