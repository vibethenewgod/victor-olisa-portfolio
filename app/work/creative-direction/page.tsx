import type { Metadata } from "next";
import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import WorkIndex from "@/components/work/WorkIndex";
import DirectionStatement from "@/components/work/DirectionStatement";
import { byCategory, categories } from "@/data/projects";

export const metadata: Metadata = {
  title: "Creative Direction",
  description:
    "How Victor Olisa approaches creative direction — campaigns, brand development and visual direction, from the brief to the last frame.",
};

export default function CreativeDirectionPage() {
  const projects = byCategory("creative-direction");
  const meta = categories["creative-direction"];

  // Once case studies exist they lead; until then the discipline argues itself.
  if (projects.length > 0) {
    return (
      <WorkIndex
        category="creative-direction"
        intro="Campaigns, identities and content direction — work where the thinking mattered as much as the making."
        next={{ title: "Videography", href: "/work/videography" }}
      />
    );
  }

  return (
    <>
      <PageHero
        index={meta.index}
        eyebrow="Selected Work"
        title="Creative Direction"
        intro="Campaigns, identities and content direction — work where the thinking matters as much as the making."
        meta={[
          { label: "Discipline", value: "Creative Direction" },
          { label: "Covering", value: meta.services.join(", ") },
          { label: "Works across", value: "Brand, campaign, content, digital" },
          { label: "Case studies", value: "On request" },
        ]}
        back={{ href: "/#work", label: "All work" }}
      />

      <DirectionStatement />

      <NextUp label="Next" title="Videography" href="/work/videography" />
    </>
  );
}
