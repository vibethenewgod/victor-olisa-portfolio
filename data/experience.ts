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
  },
  {
    // Confirm the exact title.
    role: "Assistant Creative Director",
    company: "WADN Africa — We Are Design Nation Africa",
    date: "2023 — 2024",
  },
];
