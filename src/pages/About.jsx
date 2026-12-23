import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import Section from "../components/layout/Section";
import { leadershipImages } from "../data/leadership";
import { profile } from "../data/profile";

const workflow = [
  ["Problem", "Find the task creating friction and decide what a better outcome looks like."],
  ["Architecture", "Map the data, service boundaries, and failure modes before choosing the implementation."],
  ["Interface", "Put the next action and the context a person needs on the same screen."],
  ["Verification", "Test real workflows, including permissions, retries, and recovery."],
];

const careerPath = [
  ["Electrical & construction", "Diagnosed electrical faults and worked in union construction, where safety, precision, and documentation were daily requirements."],
  ["i.c.stars", "Led engineering on the team that won a competitive United Airlines RFP and delivered a customer analytics project."],
  ["Independent products", "Built full-stack SaaS, mobile and desktop apps, applied AI tools, and automation for media and legacy hardware."],
  ["Aon Data & Analytics", "Contribute to Power BI reporting and Power Platform automation for Construction & Infrastructure."],
];

const contactActions = [
  { label: "Email", detail: profile.email, href: "mailto:" + profile.email, icon: Mail },
  { label: "LinkedIn", href: profile.links.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", href: profile.links.github, icon: Github, external: true },
  { label: "Download résumé", href: profile.resumeHref, icon: FileText, download: true },
];

export default function About() {
  return (
    <>
      <Section className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,390px)] lg:items-center">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-800">About</p>
            <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">
              From electrical systems to full-stack products
            </h1>
            <div className="mt-5 max-w-[54ch] space-y-3 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              <p>I started in electrical troubleshooting and industrial construction.</p>
              <p>Tracing faults in physical systems taught me to build software that’s easy to diagnose and interfaces that make problems visible.</p>
              <p>Today I build full-stack products and work in data and analytics at Aon.</p>
            </div>
          </div>
          <figure className="max-w-[24rem] overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.75)] lg:max-w-none">
            <img
              src={leadershipImages.headshot}
              alt="Portrait of Bonny Makaniankhondo"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </figure>
        </div>
      </Section>

      <Section tone="subtle" aria-labelledby="build-heading">
        <h2 id="build-heading" className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          How I build
        </h2>
        <ol className="mt-6 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map(([stage, description], index) => (
            <li key={stage} className="min-w-0 border-t border-slate-300 py-4">
              <span className="text-xs font-semibold tracking-wider text-teal-800" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-slate-950">{stage}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="background-heading">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(200px,0.45fr)_minmax(0,1fr)]">
          <h2 id="background-heading" className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Background
          </h2>
          <ol className="min-w-0 divide-y divide-slate-300 border-y border-slate-300">
            {careerPath.map(([stage, description]) => (
              <li key={stage} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] sm:gap-4">
                <h3 className="font-semibold text-slate-950">{stage}</h3>
                <p className="max-w-prose text-sm leading-6 text-slate-700">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="contact" tabIndex={-1} tone="accent" className="scroll-mt-32 focus:outline-none" aria-labelledby="contact-heading">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,1fr)]">
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Contact
          </h2>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {contactActions.map(({ detail, download, external, href, icon, label }) => {
              const Icon = icon;

              return (
                <li key={label}>
                  <a
                    href={href}
                    download={download}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex min-h-12 items-center gap-3 py-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-200"
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-teal-200" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{label}</span>
                      {detail ? <span className="mt-1 block text-sm wrap-anywhere text-slate-300">{detail}</span> : null}
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    </>
  );
}
