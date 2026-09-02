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
  /**
   * Which second of a self-hosted file to freeze on as the poster frame.
   * Raise it for a clip that opens on a transition. Defaults to 1.5.
   */
  posterAt?: number;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Leave as "—" until confirmed. Never guess. */
  year: string;
  /** Run time, m:ss. Read off the file, not estimated. */
  duration?: string;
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
  /* ----------------------------------------------------------------- VIDEO
     Vertical films, in the order Victor set: real estate 01-03, then the two
     vlogs, then the rest. Durations are read from the files. Titles, years
     and descriptions are placeholders — replace them as they're confirmed.
     ---------------------------------------------------------------------- */
  {
    slug: "real-estate-01",
    title: "Real Estate 01",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:21",
    video: { provider: "file", id: "/videos/real-estate-01.mp4", aspect: "9 / 16" },
    featured: true,
  },
  {
    slug: "real-estate-02",
    title: "Real Estate 02",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:27",
    video: { provider: "file", id: "/videos/real-estate-02.mp4", aspect: "9 / 16" },
    featured: true,
  },
  {
    slug: "real-estate-03",
    title: "Real Estate 03",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/real-estate-03.mp4", aspect: "9 / 16" },
    featured: true,
  },
  {
    slug: "vlog-01",
    title: "Vlog 01",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:51",
    video: { provider: "file", id: "/videos/vlog-01.mp4", aspect: "9 / 16" },
    featured: true,
  },
  {
    slug: "vlog-02",
    title: "Vlog 02",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:33",
    video: { provider: "file", id: "/videos/vlog-02.mp4", aspect: "9 / 16" },
    featured: true,
  },
  {
    slug: "real-estate-04",
    title: "Real Estate 04",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/real-estate-04.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-05",
    title: "Real Estate 05",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:17",
    video: { provider: "file", id: "/videos/real-estate-05.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-06",
    title: "Real Estate 06",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/real-estate-06.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-07",
    title: "Real Estate 07",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/real-estate-07.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-08",
    title: "Real Estate 08",
    category: "videography",
    year: "—",
    description: "",
    duration: "2:00",
    video: { provider: "file", id: "/videos/real-estate-08.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-09",
    title: "Real Estate 09",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/real-estate-09.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-10",
    title: "Real Estate 10",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/real-estate-10.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-11",
    title: "Real Estate 11",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:26",
    video: { provider: "file", id: "/videos/real-estate-11.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-12",
    title: "Real Estate 12",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:05",
    video: { provider: "file", id: "/videos/real-estate-12.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-13",
    title: "Real Estate 13",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/real-estate-13.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-14",
    title: "Real Estate 14",
    category: "videography",
    year: "—",
    description: "",
    duration: "2:14",
    video: { provider: "file", id: "/videos/real-estate-14.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "real-estate-15",
    title: "Real Estate 15",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:02",
    video: { provider: "file", id: "/videos/real-estate-15.mp4", aspect: "9 / 16" },
    featured: false,
  },
  {
    slug: "vlog-03",
    title: "Vlog 03",
    category: "videography",
    year: "—",
    description: "",
    duration: "1:30",
    video: { provider: "file", id: "/videos/vlog-03.mp4", aspect: "9 / 16" },
    featured: false,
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
