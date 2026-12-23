import { ArrowRight, ArrowUpRight } from "lucide-react";
import Section from "../components/layout/Section";
import Button from "../components/ui/Button";
import SectionIntro from "../components/ui/SectionIntro";
import StatusBadge from "../components/ui/StatusBadge";
import ProjectMedia from "../components/ui/project-media/ProjectMedia";
import { additionalSlugs, flagshipSlugs, projects } from "../data/projects";

const orderedProjects = (slugs) =>
  slugs.map((slug) => projects.find((project) => project.slug === slug));

function FlagshipProject({ index, project }) {
  const mediaOnRight = index % 2 === 1;

  return (
    <article id={project.slug} className="scroll-mt-32 border-t border-slate-300 py-8 sm:py-10">
      <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
        <div className={mediaOnRight ? "min-w-0 lg:order-2 lg:col-span-7" : "min-w-0 lg:col-span-7"}>
          <ProjectMedia project={project} variant="index" />
        </div>
        <div className={mediaOnRight ? "min-w-0 lg:order-1 lg:col-span-5" : "min-w-0 lg:col-span-5"}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
              {project.title}
            </h2>
            <StatusBadge status={project.status} />
          </div>
          <p className="mt-3 max-w-prose text-base leading-7 text-slate-700">{project.summary}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button to={`/work/${project.slug}`}>
              Read case study
              <span className="sr-only">{` for ${project.title}`}</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
            {project.liveHref ? (
              <Button href={project.liveHref} variant="ghost">
                {project.liveLabel ?? "Live product"}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project }) {
  return (
    <article id={project.slug} className="grid min-w-0 grid-cols-1 gap-3 border-t border-slate-300 py-5 last:border-b md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_auto] md:items-center md:gap-5">
      <div className="min-w-0">
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
        <div className="mt-2"><StatusBadge status={project.status} /></div>
      </div>
      <p className="max-w-prose text-sm leading-6 text-slate-700">{project.summary}</p>
      <Button to={`/work/${project.slug}`} variant="secondary" className="justify-self-start">
        Read case study
        <span className="sr-only">{` for ${project.title}`}</span>
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
    </article>
  );
}

export default function Work() {
  return (
    <>
      <Section className="pt-8 sm:pt-12">
        <SectionIntro className="mb-7" title="Work" titleAs="h1" titleClassName="!text-4xl sm:!text-5xl lg:!text-6xl" />
        {orderedProjects(flagshipSlugs).map((project, index) => (
          <FlagshipProject key={project.slug} index={index} project={project} />
        ))}
      </Section>
      <Section tone="subtle" aria-labelledby="more-work">
        <h2 id="more-work" className="mb-5 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          More projects
        </h2>
        {orderedProjects(additionalSlugs).map((project) => (
          <CompactProject key={project.slug} project={project} />
        ))}
      </Section>
    </>
  );
}
