import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";
import Button from "./Button";
import StatusBadge from "./StatusBadge";
import ProjectMediaGallery from "./project-media/ProjectMediaGallery";

export default function ProjectCaseStudy({ architecture, nextProject, project }) {
  const { hash } = useLocation();
  const links = [
    ...(project.liveHref ? [{ name: project.liveLabel ?? "Live app", href: project.liveHref }] : []),
    ...(project.githubHref ? [{ name: "GitHub", href: project.githubHref }] : []),
    ...(project.repositories ?? []),
  ];

  return (
    <article id={project.slug} className="scroll-mt-32">
      <header>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <h1 className="max-w-full text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <StatusBadge status={project.status} />
        </div>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-slate-700 sm:text-xl">
          {project.summary}
        </p>
        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-300 py-4 min-[375px]:grid-cols-2 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1.75fr)]">
          <div className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Role</dt>
            <dd className="mt-2 text-sm font-medium text-slate-900">{project.role}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Stack</dt>
            <dd className="mt-2 text-sm font-medium break-words text-slate-900">{project.stack.join(" · ")}</dd>
          </div>
          {links.length ? (
            <div className="min-w-0 min-[375px]:col-span-2 lg:col-span-1">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Links</dt>
              <dd className="mt-1 flex flex-wrap gap-x-4">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded text-sm font-semibold text-teal-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    {link.name}
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  </a>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </header>

      <section className="mt-8 grid grid-cols-1 gap-2 sm:mt-10 sm:grid-cols-[minmax(8rem,0.3fr)_minmax(0,1fr)] sm:gap-6">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">The problem</h2>
        <p className="max-w-[58ch] text-base leading-7 text-slate-700">{project.problem}</p>
      </section>

      <div className="mt-10 sm:mt-12">
        <ProjectMediaGallery project={project} />
      </div>

      <section className="mt-10 sm:mt-14" aria-labelledby="decisions-heading">
        <h2 id="decisions-heading" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Product &amp; engineering decisions
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
          {project.decisions.map(({ title, body }) => (
            <section key={title} className="min-w-0 border-t border-slate-300 py-4 sm:py-5">
              <h3 className="text-base font-semibold text-slate-950">{title}</h3>
              <div className="mt-2 max-w-prose space-y-1.5 text-sm leading-6 text-slate-700">
                {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
      </section>

      <details id="architecture" open={hash === "#architecture"} tabIndex={-1} className="group mt-8 scroll-mt-32 rounded-[1.25rem] border border-slate-300 bg-white/80 sm:mt-10">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-[inherit] px-4 py-3 text-base font-semibold text-slate-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-6 [&::-webkit-details-marker]:hidden">
          Architecture &amp; validation
          <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-teal-800 transition-transform group-open:rotate-180" />
        </summary>
        <div className="border-t border-slate-200 px-4 py-4 sm:px-6 sm:py-6">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-8">
            {project.specs.map(({ label, value }) => (
              <div key={label} className="min-w-0">
                <dt className="text-sm font-semibold text-slate-950">{label}</dt>
                <dd className="mt-1 max-w-prose space-y-1.5 text-sm leading-6 text-slate-700">
                  {value.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </dd>
              </div>
            ))}
          </dl>
          {architecture ? <div className="mt-6">{architecture}</div> : null}
        </div>
      </details>

      <footer className="mt-10 border-t border-slate-300 pt-5 sm:mt-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Next project</p>
        <Button to={`/work/${nextProject.slug}`} variant="secondary" className="mt-3">
          {nextProject.title}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </footer>
    </article>
  );
}
