import type { Metadata } from "next";
import WorkIndex from "@/components/work/WorkIndex";

export const metadata: Metadata = {
  title: "Creative Direction",
  description: "Campaigns, brand development and visual direction by Victor Olisa.",
};

export default function CreativeDirectionPage() {
  return (
    <WorkIndex
      category="creative-direction"
      intro="Campaigns, identities and content direction — work where the thinking mattered as much as the making."
      next={{ title: "Videography", href: "/work/videography" }}
    />
  );
}
