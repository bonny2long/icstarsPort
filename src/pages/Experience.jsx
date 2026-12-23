import { createElement } from "react";
import { ArrowRight, Download } from "lucide-react";
import Section from "../components/layout/Section";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { education, professionalDevelopment } from "../data/education";
import { experience, priorExperience } from "../data/experience";
import { profile } from "../data/profile";
import { skillGroups } from "../data/skills";

function ExperienceEntry({ compact = false, entry, headingAs = "h3" }) {
  const columns = compact
    ? "xl:grid-cols-[9rem_minmax(0,1fr)] xl:gap-6"
    : "md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8";

  return (
    <article className={`relative grid min-w-0 grid-cols-1 gap-3 ${columns}`}>
      <div className={compact ? "xl:text-right" : "md:text-right"}>
        <p className="text-sm font-semibold text-slate-950">{entry.dates}</p>
        <p className="mt-1 text-xs text-slate-600">{entry.location}</p>
      </div>
      <div className="relative min-w-0 border-l border-slate-300 pl-5 sm:pl-8">
        <span aria-hidden="true" className="absolute -left-[0.38rem] top-1.5 size-3 rounded-full border-2 border-stone-50 bg-teal-600 ring-4 ring-teal-100" />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {createElement(headingAs, {
            className: "text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl",
          }, entry.role)}
          {entry.current ? (
            <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-900">
              Current
            </span>
          ) : null}
        </div>
        <p className="mt-1.5 text-sm font-semibold text-teal-800 sm:text-base">
          {entry.company}{entry.practice ? ` · ${entry.practice}` : ""}
        </p>
        {entry.summary ? (
          <p className="mt-3 max-w-[52ch] text-sm leading-6 text-slate-700">{entry.summary}</p>
        ) : null}
        {entry.bullets?.length ? (
          <ul className="mt-4 max-w-[70ch] list-disc space-y-2 pl-4 text-sm leading-6 text-slate-700 marker:text-teal-700 sm:text-base">
            {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function EducationCard({ entry }) {
  return (
    <Card className="h-full" eyebrow={entry.dates} title={entry.institution}>
      <p className="font-semibold text-slate-900">{entry.program}</p>
      {entry.location ? <p className="mt-1 text-sm text-slate-600">{entry.location}</p> : null}
      <p className="mt-2">{entry.details}</p>
    </Card>
  );
}

export default function Experience() {
  return (
    <>
      <Section className="pt-8 sm:pt-12">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Experience
          </h1>
          <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-wrap">
            <Button href={profile.resumeHref} download>
              <Download aria-hidden="true" className="size-4" />
              Résumé
            </Button>
            <Button to="/about#contact" variant="secondary">
              Contact
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>
        <div className="mt-8 space-y-7 border-t border-slate-300 pt-6 sm:mt-10 sm:space-y-9">
          {experience.map((entry) => (
            <ExperienceEntry key={entry.company} entry={entry} headingAs="h2" />
          ))}
        </div>
      </Section>

      <Section tone="subtle" aria-labelledby="technical-foundation">
        <h2 id="technical-foundation" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Electrical &amp; construction experience
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {priorExperience.map((entry) => (
            <ExperienceEntry key={entry.company} compact entry={entry} />
          ))}
        </div>
      </Section>

      <Section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Technical skills
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="min-w-0 border-t border-slate-300 py-4">
              <h3 className="text-base font-semibold text-slate-950">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="max-w-full rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="subtle" aria-labelledby="education-heading">
        <h2 id="education-heading" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Education &amp; development
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...education, ...professionalDevelopment].map((entry) => (
            <EducationCard key={entry.institution} entry={entry} />
          ))}
        </div>
      </Section>
    </>
  );
}
