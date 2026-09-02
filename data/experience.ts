/* -------------------------------------------------------------------------
   EXPERIENCE — concise, not a résumé.
   Roles marked `placeholder` still need a title and a description.
   ------------------------------------------------------------------------- */

export interface ExperienceItem {
  role: string;
  company: string;
  date: string;
  description?: string;
  href?: string;
  placeholder?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    role: "Creative Director",
    company: "Poly Property Limited",
    date: "2024 — Present",
    description: "Add a line or two on what you own here.",
  },
  {
    role: "Add your role",
    company: "WADN Africa — We Are Design Nation Africa",
    date: "2023 — 2024",
    description: "Add a line or two on what you owned here.",
    placeholder: true,
  },
];
