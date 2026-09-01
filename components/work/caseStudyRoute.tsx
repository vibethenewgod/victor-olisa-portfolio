import { notFound } from "next/navigation";
import CaseStudy from "@/components/work/CaseStudy";
import {
  byCategory,
  categories,
  findProject,
  type ProjectCategory,
} from "@/data/projects";
import type { Metadata } from "next";

type Params = { params: Promise<{ slug: string }> };

/** Builds the metadata + page pair for a category’s case-study route. */
export function createCaseStudyRoute(category: ProjectCategory) {
  const staticParams = () =>
    byCategory(category).map((p) => ({ slug: p.slug }));

  const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
    const { slug } = await params;
    const project = findProject(category, slug);
    if (!project) return { title: "Not found" };
    return {
      title: project.title,
      description: project.description,
    };
  };

  const Page = async ({ params }: Params) => {
    const { slug } = await params;
    const project = findProject(category, slug);
    if (!project) notFound();

    const siblings = byCategory(category);
    const index = siblings.findIndex((p) => p.slug === slug);
    const nextProject = siblings[(index + 1) % siblings.length];
    const isOnly = siblings.length <= 1;

    return (
      <CaseStudy
        project={project}
        next={
          isOnly
            ? {
                label: "Back to",
                title: categories[category].title,
                href: categories[category].href,
              }
            : {
                label: "Next project",
                title: nextProject.title,
                href: `/work/${category}/${nextProject.slug}`,
              }
        }
      />
    );
  };

  return { staticParams, generateMetadata, Page };
}
