/* -------------------------------------------------------------------------
   CAPABILITIES — four disciplines, typographic only. No skill bars, ever.
   ------------------------------------------------------------------------- */

export interface Capability {
  index: string;
  title: string;
  items: string[];
}

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "Creative Direction",
    items: ["Creative Strategy", "Concept Development", "Campaign Direction", "Visual Direction"],
  },
  {
    index: "02",
    title: "Marketing",
    items: ["Digital Marketing", "Social Media", "Campaign Development", "Content Strategy"],
  },
  {
    index: "03",
    title: "Digital",
    items: ["Web Design", "Web Development", "UI Design", "Digital Experiences"],
  },
  {
    index: "04",
    title: "Content",
    items: ["Videography", "Content Creation", "Graphic Design", "Visual Storytelling"],
  },
];
