/* -------------------------------------------------------------------------
   SECTION REGISTRY

   One switch per homepage section. Flip `enabled` to false and the section
   disappears from the page, the nav and the footer — and the numbering of
   everything after it closes up automatically, so the index never shows a
   gap. Flip it back on when the content is ready; nothing else to change.
   ------------------------------------------------------------------------- */

export type SectionId =
  | "hero"
  | "opportunities"
  | "what-i-do"
  | "work"
  | "collaborations"
  | "capabilities"
  | "lab"
  | "about"
  | "experience"
  | "notes"
  | "contact";

export interface SectionDef {
  id: SectionId;
  label: string;
  enabled: boolean;
}

export const sections: SectionDef[] = [
  { id: "hero", label: "Hero", enabled: true },
  { id: "opportunities", label: "Opportunities", enabled: true },
  { id: "what-i-do", label: "What I Do", enabled: true },
  { id: "work", label: "Selected Work", enabled: true },
  { id: "collaborations", label: "Selected Collaborations", enabled: true },
  { id: "capabilities", label: "Capabilities", enabled: true },
  // Off until there are experiments worth showing.
  { id: "lab", label: "The Lab", enabled: false },
  { id: "about", label: "About Me", enabled: true },
  { id: "experience", label: "Experience", enabled: true },
  // Off until the first notes are written.
  { id: "notes", label: "Notes", enabled: false },
  { id: "contact", label: "Contact", enabled: true },
];

const enabledSections = () => sections.filter((s) => s.enabled);

export const isEnabled = (id: SectionId) =>
  sections.find((s) => s.id === id)?.enabled ?? false;

/** Two-digit index counted across visible sections only. */
export const sectionIndex = (id: SectionId) => {
  const i = enabledSections().findIndex((s) => s.id === id);
  return i < 0 ? "--" : String(i + 1).padStart(2, "0");
};
