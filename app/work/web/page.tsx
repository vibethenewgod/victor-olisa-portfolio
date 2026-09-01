import type { Metadata } from "next";
import WorkIndex from "@/components/work/WorkIndex";

export const metadata: Metadata = {
  title: "Web Design",
  description: "Websites, landing pages and digital experiences designed and built by Victor Olisa.",
};

export default function WebPage() {
  return (
    <WorkIndex
      category="web"
      intro="Websites, landing pages, interfaces and interactive experiments — designed, and in most cases built."
      next={{ title: "Creative Direction", href: "/work/creative-direction" }}
    />
  );
}
