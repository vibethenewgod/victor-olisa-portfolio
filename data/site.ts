/* -------------------------------------------------------------------------
   SITE CONFIG — core identity, navigation and contact details.
   Replace the CONTACT + SOCIAL placeholders with your real handles.
   ------------------------------------------------------------------------- */

export const site = {
  name: "Victor Olisa",
  shortName: "VO",
  role: "Creative Director · Digital Creative · Builder",
  roles: ["Creative Director", "Digital Creative", "Builder"],
  statement: "I make ideas happen, from the first thought to the final pixel.",
  description:
    "Victor Olisa is a creative director and digital creative working across creative direction, marketing, content, videography, web design and digital experiences.",
  url: "https://victorolisa.com", // TODO: replace with the live domain
  location: "", // e.g. "Lagos, Nigeria" — leave empty to hide
} as const;

/* Contact — replace the placeholder values below. */
export const contact = {
  email: "hello@victorolisa.com", // TODO: replace with your real email
  cv: "/victor-olisa-cv.pdf", // TODO: drop the PDF into /public with this name
} as const;

export const socials = [
  { label: "Email", value: "hello@victorolisa.com", href: `mailto:${contact.email}` },
  { label: "LinkedIn", value: "/in/victorolisa", href: "https://linkedin.com" }, // TODO
  { label: "Instagram", value: "@victorolisa", href: "https://instagram.com" }, // TODO
  { label: "CV", value: "Download (PDF)", href: contact.cv },
] as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Lab", href: "/lab" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/#contact" },
  { label: "CV", href: contact.cv, external: true },
] as const;
