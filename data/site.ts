/* -------------------------------------------------------------------------
   SITE CONFIG — core identity, navigation and contact details.
   ------------------------------------------------------------------------- */

import { isEnabled } from "./sections";

export const site = {
  name: "Victor Olisa",
  shortName: "VO",
  role: "Creative Director · Digital Creative · Builder",
  roles: ["Creative Director", "Digital Creative", "Builder"],
  statement: "I make things happen.",
  description:
    "Victor Olisa is a creative director and digital creative working across creative direction, marketing, content, videography, web design and digital experiences.",
  url: "https://victorolisa.com", // TODO: replace with the live domain
} as const;

export const contact = {
  email: "olisavictor2@gmail.com",
  phone: "+2348028914265",
  phoneDisplay: "+234 802 891 4265",
  instagram: "https://instagram.com/whoisvibe",
  instagramHandle: "@whoisvibe",
  cv: "/victor-olisa-cv.pdf", // TODO: drop the PDF into /public with this name
} as const;

export const socials = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phone}` },
  { label: "Instagram", value: contact.instagramHandle, href: contact.instagram },
  { label: "CV", value: "Download (PDF)", href: contact.cv },
] as const;

/* Nav entries tied to a section disappear with it. */
const navSource = [
  { label: "Work", href: "/#work", section: "work" as const },
  { label: "About", href: "/#about", section: "about" as const },
  { label: "Lab", href: "/lab", section: "lab" as const },
  { label: "Notes", href: "/notes", section: "notes" as const },
  { label: "Contact", href: "/#contact", section: "contact" as const },
  { label: "CV", href: contact.cv, external: true },
];

export const nav = navSource.filter((item) =>
  "section" in item && item.section ? isEnabled(item.section) : true
);
