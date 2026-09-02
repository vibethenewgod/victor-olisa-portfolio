/* -------------------------------------------------------------------------
   PROJECTS — the single source of truth for every piece of work.

   Add a project by appending an object to `projects`. Anything with
   `placeholder: true` renders as an empty editorial plate, so the layout
   holds its shape until the real asset arrives. Delete the placeholders
   once you have real work in place.

   Media:
     thumbnail / images  -> files in /public/images  (e.g. "/images/foo.jpg")
     video               -> youtube | vimeo | file
   ------------------------------------------------------------------------- */

export type ProjectCategory = "videography" | "web" | "creative-direction";

export interface ProjectVideo {
  provider: "youtube" | "vimeo" | "file";
  /** YouTube/Vimeo id, or a path under /public for `file`. */
  id: string;
  poster?: string;
  /** CSS aspect-ratio, e.g. "16 / 9" or "9 / 16". */
  aspect?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Leave as "—" until confirmed. Never guess. */
  year: string;
  client?: string;
  /** One line, used on index rows. */
  description: string;
  /** Long form, used on the case-study page. */
  overview?: string;
  role?: string;
  whatIDid?: string[];
  services?: string[];
  tools?: string[];
  thumbnail?: string;
  images?: string[];
  video?: ProjectVideo;
  /** External link — Vimeo, YouTube, Behance, a campaign page. */
  externalUrl?: string;
  /** Live site for web work. */
  liveUrl?: string;
  featured?: boolean;
  /** True while the entry is still a shell awaiting real content. */
  placeholder?: boolean;
}

export const categories: Record<
  ProjectCategory,
  {
    index: string;
    title: string;
    blurb: string;
    cta: string;
    href: string;
    /** What the discipline covers — shown as metadata on the work block. */
    services: string[];
  }
> = {
  videography: {
    index: "01",
    title: "Videography",
    blurb: "Selected moving image work.",
    cta: "Explore videos",
    href: "/work/videography",
    services: ["Direction", "Scriptwriting", "Camera", "Drone Flight", "Editing"],
  },
  web: {
    index: "02",
    title: "Web Design",
    blurb: "Digital experiences I’ve designed and built.",
    cta: "Explore web projects",
    href: "/work/web",
    services: ["Web Design", "Web Development", "UI Design", "Digital Experiences"],
  },
  "creative-direction": {
    index: "03",
    title: "Creative Direction",
    blurb: "Ideas, campaigns and visual direction.",
    cta: "Explore creative work",
    href: "/work/creative-direction",
    services: [
      "Creative Direction",
      "Brand Management",
      "Campaign Direction",
      "Visual Direction",
    ],
  },
};

export const projects: Project[] = [
  /* ---------------------------------------------------------------- VIDEO */
  {
    slug: "video-01",
    title: "Untitled Film",
    category: "videography",
    year: "—",
    description: "Add a short line about this piece.",
    services: ["Direction", "Camera", "Editing"],
    video: { provider: "youtube", id: "", aspect: "16 / 9" },
    featured: true,
    placeholder: true,
  },
  {
    slug: "video-02",
    title: "Untitled Film",
    category: "videography",
    year: "—",
    description: "Add a short line about this piece.",
    services: ["Direction", "Scriptwriting"],
    video: { provider: "youtube", id: "", aspect: "16 / 9" },
    featured: true,
    placeholder: true,
  },
  {
    slug: "video-03",
    title: "Untitled Film",
    category: "videography",
    year: "—",
    description: "Add a short line about this piece.",
    services: ["Camera", "Drone Flight"],
    video: { provider: "youtube", id: "", aspect: "9 / 16" },
    placeholder: true,
  },
  {
    slug: "video-04",
    title: "Untitled Film",
    category: "videography",
    year: "—",
    description: "Add a short line about this piece.",
    services: ["Direction"],
    video: { provider: "youtube", id: "", aspect: "9 / 16" },
    placeholder: true,
  },
  {
    slug: "video-05",
    title: "Untitled Film",
    category: "videography",
    year: "—",
    description: "Add a short line about this piece.",
    services: ["Editing"],
    video: { provider: "youtube", id: "", aspect: "16 / 9" },
    placeholder: true,
  },

  /* ------------------------------------------------------------------ WEB */
  {
    slug: "web-01",
    title: "Untitled Website",
    category: "web",
    year: "—",
    description: "Add a short line about this project.",
    overview: "Add the project overview here — the problem, the idea, the outcome.",
    role: "Add your role",
    whatIDid: ["Add a responsibility", "Add a responsibility", "Add a responsibility"],
    services: ["Web Design", "Development"],
    tools: ["Add tool", "Add tool"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "web-02",
    title: "Untitled Website",
    category: "web",
    year: "—",
    description: "Add a short line about this project.",
    overview: "Add the project overview here — the problem, the idea, the outcome.",
    role: "Add your role",
    whatIDid: ["Add a responsibility", "Add a responsibility"],
    services: ["UI Design"],
    tools: ["Add tool"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "web-03",
    title: "Untitled Experience",
    category: "web",
    year: "—",
    description: "Add a short line about this project.",
    overview: "Add the project overview here — the problem, the idea, the outcome.",
    role: "Add your role",
    whatIDid: ["Add a responsibility"],
    services: ["Digital Experience"],
    tools: ["Add tool"],
    placeholder: true,
  },

  /* ----------------------------------------------------- CREATIVE DIRECTION */
  {
    slug: "cd-01",
    title: "Untitled Campaign",
    category: "creative-direction",
    year: "—",
    description: "Add a short line about this project.",
    overview: "Add the thinking behind the work — the insight, the direction, the execution.",
    role: "Add your role",
    whatIDid: ["Add a responsibility", "Add a responsibility"],
    services: ["Creative Direction", "Campaign"],
    tools: ["Add tool"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "cd-02",
    title: "Untitled Identity",
    category: "creative-direction",
    year: "—",
    description: "Add a short line about this project.",
    overview: "Add the thinking behind the work — the insight, the direction, the execution.",
    role: "Add your role",
    whatIDid: ["Add a responsibility"],
    services: ["Brand Development"],
    tools: ["Add tool"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "cd-03",
    title: "Untitled Direction",
    category: "creative-direction",
    year: "—",
    description: "Add a short line about this project.",
    overview: "Add the thinking behind the work — the insight, the direction, the execution.",
    role: "Add your role",
    whatIDid: ["Add a responsibility"],
    services: ["Content Direction"],
    tools: ["Add tool"],
    placeholder: true,
  },
];

export const byCategory = (category: ProjectCategory) =>
  projects.filter((p) => p.category === category);

export const featuredBy = (category: ProjectCategory) =>
  byCategory(category).filter((p) => p.featured);

export const findProject = (category: ProjectCategory, slug: string) =>
  projects.find((p) => p.category === category && p.slug === slug);
