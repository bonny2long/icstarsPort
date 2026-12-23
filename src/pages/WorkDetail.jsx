import { Navigate, useParams } from "react-router-dom";
import Section from "../components/layout/Section";
import Button from "../components/ui/Button";
import NasCaseStudy from "../components/ui/NasCaseStudy";
import ProjectCaseStudy from "../components/ui/ProjectCaseStudy";
import { additionalSlugs, flagshipSlugs, projects } from "../data/projects";

const workOrder = [...flagshipSlugs, ...additionalSlugs];

export default function WorkDetail() {
  const { slug } = useParams();
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const nextSlug = workOrder[(workOrder.indexOf(slug) + 1) % workOrder.length];
  const nextProject = projects.find((entry) => entry.slug === nextSlug);
  const CaseStudy = slug === "nas-media-platform" ? NasCaseStudy : ProjectCaseStudy;

  return (
    <Section className="pt-6 sm:pt-10 lg:pt-10">
      <div className="mb-5 sm:mb-7">
        <Button to="/work" variant="secondary">
          Back to all work
        </Button>
      </div>
      <CaseStudy nextProject={nextProject} project={project} />
    </Section>
  );
}
