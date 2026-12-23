import { ArrowRight, BarChart3, BrainCircuit, Code2, MapPin, PanelsTopLeft } from "lucide-react";
import Section from "../components/layout/Section";
import Button from "../components/ui/Button";
import PretextHeading from "../components/ui/PretextHeading";
import ProjectCard from "../components/ui/ProjectCard";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { engineeringProfile } from "../data/skills";

const capabilityIcons = {
  "Product design": PanelsTopLeft,
  "Full-stack systems": Code2,
  "Data & automation": BarChart3,
  "Applied AI": BrainCircuit,
};

const selectedWork = ["time-ledger", "chefbonbon", "nas-media-platform", "syncup"].map(
  (slug) => projects.find((project) => project.slug === slug),
);

const headlineSizes = [
  { minWidth: 0, fontFamily: '"Instrument Serif"', fontSize: 34, fontStyle: "italic", fontWeight: 400, idealLines: 2, lineHeight: 36 },
  { minWidth: 450, fontFamily: '"Instrument Serif"', fontSize: 46, fontStyle: "italic", fontWeight: 400, idealLines: 1, lineHeight: 48 },
];

export default function Home() {
  return (
    <>
      <Section className="pt-4 sm:pt-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:items-center">
          <div className="min-w-0 max-w-[46rem]">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              {profile.location}
            </p>
            <h1 className="mt-6 break-words text-[clamp(2.375rem,10.5vw,3.125rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-slate-950 sm:mt-7 sm:text-6xl md:text-7xl lg:text-[clamp(3.75rem,5.75vw,4.6rem)] xl:text-[5rem]">
              <span className="block">Bonny</span>{" "}
              <span className="block">Makaniankhondo</span>
            </h1>
            <PretextHeading
              as="p"
              className="mt-6 text-stone-700"
              sizes={headlineSizes}
              text={profile.headline}
            />
            <p className="mt-5 max-w-md text-lg leading-7 text-slate-700 sm:text-xl sm:leading-8">
              {profile.shortBio}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <Button to="/work">
                View work
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
              <Button href={profile.resumeHref} download variant="secondary">
                Résumé
              </Button>
            </div>
          </div>

          <aside aria-labelledby="capabilities" className="min-w-0 rounded-[2rem] border border-slate-800 bg-slate-950 p-5 text-white shadow-[0_30px_90px_-45px_rgba(15,23,42,0.95)] sm:p-7">
            <h2 id="capabilities" className="text-lg font-semibold tracking-tight text-white">
              What I build
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {engineeringProfile.map(({ body, title }) => {
                const Icon = capabilityIcons[title];

                return (
                  <div key={title} className="min-w-0 rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
                    <Icon aria-hidden="true" className="size-5 text-teal-200" />
                    <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="subtle" aria-labelledby="selected-work">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="selected-work" className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Selected work
          </h2>
          <Button to="/work" variant="secondary">
            All work
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {selectedWork.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>
    </>
  );
}
