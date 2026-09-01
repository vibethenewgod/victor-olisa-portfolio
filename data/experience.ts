/* -------------------------------------------------------------------------
   EXPERIENCE — concise, not a résumé.
   NOTE: the first entry uses the role/company/date given in the brief.
   Verify it and add the rest; nothing else here is assumed.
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
    role: "Role",
    company: "Company",
    date: "Year — Year",
    description: "Add a line or two on what you owned here.",
    placeholder: true,
  },
  {
    role: "Role",
    company: "Company",
    date: "Year — Year",
    description: "Add a line or two on what you owned here.",
    placeholder: true,
  },
];
