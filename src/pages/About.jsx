import {
  ArrowRight,
  Compass,
  FileText,
  Github,
  Linkedin,
  Mail,
  Wrench,
} from "lucide-react";
import Section from "../components/layout/Section";
import SectionIntro from "../components/ui/SectionIntro";
import { leadershipImages, leadershipPillars } from "../data/leadership";
import { profile } from "../data/profile";
import { buildPrinciples } from "../data/skills";

const systemsFlow = [
  "Problem",
  "Data flow",
  "Ownership",
  "Reliability",
  "Interface",
];

const careerPath = [
  {
    stage: "Construction and electrical systems",
    contribution:
      "Years as an electrical technician and union heat and frost insulator built practical problem-solving, technical precision, diagnostics, and systems thinking.",
  },
  {
    stage: "i.c.stars and United Airlines D.A.S.H.",
    contribution:
      "Served as technical lead on a team that won a competitive United Airlines RFP, delivering an AI-enabled customer analytics platform for executives and analysts.",
  },
  {
    stage: "Independent products and systems",
    contribution:
      "Building SaaS products, mobile applications, multi-service automation platforms, AI-enabled applications, and software that interfaces with legacy hardware.",
  },
  {
    stage: "Aon Data & Analytics",
    contribution:
      "Combining my technical background and construction industry experience to contribute to Power BI reporting, SharePoint/Power Platform automation, and enterprise data solutions.",
  },
];

const contactActions = [
  {
    label: "Email",
    value: profile.email,
    href: "mailto:" + profile.email,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: profile.links.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "Explore the engineering",
    href: profile.links.github,
    icon: Github,
  },
  {
    label: "Resume",
    value: "Download the latest PDF",
    href: profile.resumeHref,
    icon: FileText,
    download: true,
  },
];

export default function About() {
  return (
    <>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,390px)] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              About
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
              I build systems that solve real problems.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700 sm:text-xl">
              I'm a software engineer driven by curiosity about how things work,
              how they connect, and how they can be improved. My work spans
              full-stack software engineering, systems architecture, data
              analytics, business intelligence, and applied artificial
              intelligence.
            </p>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Currently, I work within Aon's Construction & Infrastructure Data
              & Analytics team, where I combine my technical background and
              previous construction industry experience to contribute to
              data-driven solutions, business intelligence, and process
              automation.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              My journey into technology is rooted in construction and
              electrical systems. Although my tools have changed, my approach
              remains the same: understand the problem, break it down, and build
              something that works reliably. I believe technology is most
              valuable when it simplifies complexity, empowers people, and
              solves meaningful problems. Always learning. Always building.
            </p>
          </div>

          <figure className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.75)]">
            <img
              src={leadershipImages.headshot}
              alt="Portrait of Bonny Makaniankhondo"
              className="h-[28rem] w-full object-cover object-top"
            />
          </figure>
        </div>
      </Section>

      <Section tone="subtle">
        <SectionIntro
          eyebrow="Systems first"
          title="Understand the system before polishing the surface."
          subtitle="The sequence is deliberate: clarify the work, map responsibility, protect the failure boundaries, and then make the interface feel simple."
        />

        <ol
          aria-label="Bonny's systems-first sequence"
          className="mt-9 grid overflow-hidden border-y border-slate-300/80 sm:grid-cols-5"
        >
          {systemsFlow.map((step, index) => (
            <li
              key={step}
              className="relative border-b border-slate-300/80 px-4 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-teal-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 font-semibold text-slate-950">{step}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-x-8 gap-y-7 md:grid-cols-2">
          {buildPrinciples.map((principle) => (
            <article key={principle.title} className="border-t border-slate-300 pt-5">
              <h2 className="text-lg font-semibold text-slate-950">
                {principle.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(230px,0.55fr)_minmax(0,1.45fr)]">
          <div>
            <Wrench className="h-6 w-6 text-teal-700" />
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              The path here
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Range became an engineering advantage.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Each chapter added a different way to understand risk, people,
              products, and the systems that connect them.
            </p>
          </div>

          <ol className="border-t border-slate-300">
            {careerPath.map((entry, index) => (
              <li
                key={entry.stage}
                className="grid gap-3 border-b border-slate-300 py-6 sm:grid-cols-[3rem_minmax(190px,0.7fr)_minmax(0,1.3fr)] sm:gap-6"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-teal-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold text-slate-950">{entry.stage}</h3>
                <p className="text-sm leading-6 text-slate-600">
                  {entry.contribution}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="subtle">
        <div className="grid gap-10 lg:grid-cols-[minmax(230px,0.55fr)_minmax(0,1.45fr)]">
          <div>
            <Compass className="h-6 w-6 text-teal-700" />
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              How I work
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Clear ownership starts with clear communication.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              I work best where people listen carefully, explain tradeoffs,
              follow through, and make technical work understandable to the
              people relying on it.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {leadershipPillars.map((pillar) => (
              <article
                key={pillar.title}
                className="border-t border-slate-300 px-1 py-5"
              >
                <h3 className="text-lg font-semibold text-slate-950">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="contact"
        tabIndex={-1}
        tone="accent"
        className="scroll-mt-32 focus:outline-none"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-200">
              Contact
            </p>
            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Let’s build something useful.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              I'm particularly interested in system design, data integrity,
              automation, business intelligence, and the relationship between
              technology and business strategy—alongside full-stack software,
              mobile, and desktop engineering.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {profile.targetAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/15">
            {contactActions.map((action) => {
              const Icon = action.icon;

              return (
                <a
                  key={action.label}
                  href={action.href}
                  download={action.download || undefined}
                  target={
                    action.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    action.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center gap-4 border-b border-white/15 py-5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-200 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950"
                >
                  <Icon className="h-5 w-5 shrink-0 text-teal-200" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{action.label}</span>
                    <span className="mt-1 block truncate text-sm text-slate-400">
                      {action.value}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
              );
            })}
          </div>
        </div>
      </Section>
    </>
  );
}
