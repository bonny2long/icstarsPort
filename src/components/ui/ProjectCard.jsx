import { ArrowRight } from "lucide-react";
import Button from "./Button";
import StatusBadge from "./StatusBadge";
import ProjectMedia from "./project-media/ProjectMedia";

export default function ProjectCard({ project }) {
  return (
    <article className="flex min-w-0 flex-col rounded-[1.5rem] border border-slate-200 bg-white/80 p-4 sm:p-5">
      <ProjectMedia project={project} variant="card" />
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
          {project.shortTitle ?? project.title}
        </h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-3 max-w-prose text-sm leading-6 text-slate-700 sm:text-base">
        {project.summary}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-5">
        <ul aria-label="Stack" className="flex min-w-0 flex-wrap gap-1.5">
          {project.stack.map((tool) => (
            <li key={tool} className="max-w-full rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">
              {tool}
            </li>
          ))}
        </ul>
        <Button to={`/work/${project.slug}`} variant="ghost" className="!px-0">
          Read case study
          <span className="sr-only">{` for ${project.title}`}</span>
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </article>
  );
}
