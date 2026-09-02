/* -------------------------------------------------------------------------
   CAPABILITIES — four disciplines, typographic only. No skill bars, ever.
   Order here is the order on the page, and the numbering follows it.
   ------------------------------------------------------------------------- */

export interface Capability {
  index: string;
  title: string;
  items: string[];
}

const groups: Omit<Capability, "index">[] = [
  {
    title: "Creative Direction",
    items: [
      "Creative Strategy",
      "Concept Development",
      "Campaign Direction",
      "Visual Direction",
    ],
  },
  {
    title: "Content",
    items: [
      "Videography",
      "Video Shooting",
      "Premium Video Editing",
      "Drone Flight",
      "Photography",
      "Content Creation",
      "Graphic Design",
      "Visual Storytelling",
    ],
  },
  {
    title: "Marketing",
    items: [
      "Digital Marketing",
      "Social Media",
      "Campaign Development",
      "Content Strategy",
    ],
  },
  {
    title: "Digital",
    items: ["Web Design", "Web Development", "UI Design", "Digital Experiences"],
  },
];

export const capabilities: Capability[] = groups.map((g, i) => ({
  ...g,
  index: String(i + 1).padStart(2, "0"),
}));
