import { createCaseStudyRoute } from "@/components/work/caseStudyRoute";

const route = createCaseStudyRoute("web");

export const generateStaticParams = route.staticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
