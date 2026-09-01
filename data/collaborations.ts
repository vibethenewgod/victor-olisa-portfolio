/* -------------------------------------------------------------------------
   COLLABORATIONS — brands, companies and projects.
   These are empty shells: replace `name` / `industry` / `role` / `year`
   with real organisations only. Nothing here is invented.
   Add `logo: "/images/logos/name.svg"` to show a logo instead of a name.
   ------------------------------------------------------------------------- */

export interface Collaboration {
  name: string;
  industry?: string;
  role?: string;
  year?: string;
  href?: string;
  logo?: string;
  placeholder?: boolean;
}

export const collaborations: Collaboration[] = [
  { name: "Company name", industry: "Industry", role: "Role", year: "Year", placeholder: true },
  { name: "Company name", industry: "Industry", role: "Role", year: "Year", placeholder: true },
  { name: "Project name", industry: "Industry", role: "Role", year: "Year", placeholder: true },
  { name: "Company name", industry: "Industry", role: "Role", year: "Year", placeholder: true },
  { name: "Brand name", industry: "Industry", role: "Role", year: "Year", placeholder: true },
  { name: "Project name", industry: "Industry", role: "Role", year: "Year", placeholder: true },
];

/* Sectors worked in — stated in the About/What I Do copy, kept editable here. */
export const sectors = ["Real Estate", "Technology", "Events", "Personal Brands"];
