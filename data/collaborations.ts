/* -------------------------------------------------------------------------
   COLLABORATIONS — brands, companies and projects worked with.

   Only names and locations are recorded here, because that is what has been
   confirmed. Add `role`, `year`, `href` or `logo` to any row as those get
   confirmed and the extra columns fill themselves in.
   ------------------------------------------------------------------------- */

export interface Collaboration {
  name: string;
  location?: string;
  industry?: string;
  role?: string;
  year?: string;
  href?: string;
  logo?: string;
  placeholder?: boolean;
}

export const collaborations: Collaboration[] = [
  { name: "Poly Property Limited", location: "Nigeria" },
  { name: "Zions Chamber", location: "Nigeria" },
  { name: "Nexxgentech Conference", location: "Nigeria" },
  { name: "Genimpact", location: "United Kingdom" },
  { name: "WADN", location: "United Kingdom" },
  { name: "Tomi Law Office", location: "Canada" },
  { name: "E4 Healthcare", location: "Russia" },
];

/* Sectors worked in — referenced in the What I Do copy, kept editable here. */
export const sectors = ["Real Estate", "Technology", "Events", "Personal Brands"];
