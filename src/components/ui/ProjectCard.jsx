import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ featured = false, project }) {
  return (
    <article
      className={
        "group border-t border-slate-300 pt-5 " +
        (featured ? "md:col-span-2" : "")
      }
    >
      <div
        className={
          "grid h-full grid-cols-1 gap-6 " +
          (featured ? "lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center" : "")
        }
      >
        <ProjectVisual compact={!featured} project={project} />

        <div className="flex h-full min-w-0 flex-col py-2">
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 lg:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              {project.eyebrow}
            </p>
            {project.status ? (
              <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-amber-700">
                {project.status}
              </span>
            ) : null}
          </div>

          <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
            {project.shortTitle ?? project.title}
          </h3>

          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-[0.95rem]">
            {project.summary}
          </p>

          {project.secondary ? (
            <p className="mt-4 text-sm font-medium leading-6 text-slate-800">
              {project.secondary}
            </p>
          ) : null}

          <ul className="mt-6 space-y-2 text-sm leading-6 text-slate-600">
            {project.highlights.slice(0, featured ? 3 : 2).map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3 max-lg:empty:hidden">
            {project.liveHref ? (
              <Button
                href={project.liveHref}
                variant="primary"
                className="px-4 py-2.5"
              >
                Live app
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            ) : null}
            {project.githubHref ? (
              <Button
                href={project.githubHref}
                variant="secondary"
                className="px-4 py-2.5"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            ) : null}
          </div>

          <Link
            to={"/work/" + project.slug}
            className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 text-sm font-semibold text-slate-950 transition group-hover:text-teal-700 lg:min-h-0 lg:pt-6"
          >
            View case study
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
