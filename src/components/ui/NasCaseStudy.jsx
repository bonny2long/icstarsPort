import ProjectCaseStudy from "./ProjectCaseStudy";
import SystemDiagram from "./SystemDiagram";

export default function NasCaseStudy({ nextProject, project }) {
  return (
    <ProjectCaseStudy
      architecture={<SystemDiagram />}
      nextProject={nextProject}
      project={project}
    />
  );
}
