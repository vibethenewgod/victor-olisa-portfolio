/* -------------------------------------------------------------------------
   THE LAB — experiments, half-built ideas, things made because they can be.
   Add real experiments here; `status` keeps the honesty of a working notebook.
   ------------------------------------------------------------------------- */

export type LabCategory =
  | "AI Experiments"
  | "Web Experiments"
  | "Creative Experiments"
  | "Personal Projects"
  | "Things I’m Learning";

export interface LabEntry {
  title: string;
  category: LabCategory;
  description: string;
  year?: string;
  status?: "Building" | "Exploring" | "Shipped" | "Paused";
  href?: string;
  image?: string;
  placeholder?: boolean;
}

export const labCategories: LabCategory[] = [
  "AI Experiments",
  "Web Experiments",
  "Creative Experiments",
  "Personal Projects",
  "Things I’m Learning",
];

export const lab: LabEntry[] = [
  {
    title: "Untitled experiment",
    category: "AI Experiments",
    description: "Add what you were testing and what surprised you.",
    status: "Exploring",
    placeholder: true,
  },
  {
    title: "Untitled experiment",
    category: "Web Experiments",
    description: "Add what you were testing and what surprised you.",
    status: "Building",
    placeholder: true,
  },
  {
    title: "Untitled experiment",
    category: "Creative Experiments",
    description: "Add what you were testing and what surprised you.",
    status: "Exploring",
    placeholder: true,
  },
  {
    title: "Untitled project",
    category: "Personal Projects",
    description: "Add what you were testing and what surprised you.",
    status: "Building",
    placeholder: true,
  },
  {
    title: "Untitled study",
    category: "Things I’m Learning",
    description: "Add what you were testing and what surprised you.",
    status: "Exploring",
    placeholder: true,
  },
];
