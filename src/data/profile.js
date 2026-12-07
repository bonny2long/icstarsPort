import resumePdf from "./Bonny_Makaniankhondo_Resume_2026.pdf";

export const profile = {
  name: "Bonny Makaniankhondo",
  headline: "Software Engineer | Data & Analytics | Business Intelligence | Automation",
  shortHeadline: "Software · Data · BI · Automation",
  philosophy: "I build systems that solve real problems.",
  currentRole: "Data & Analytics Apprentice",
  currentCompany: "Aon",
  currentPractice: "Construction & Infrastructure",
  location: "Chicago, IL",
  shortBio:
    "I build systems that solve real problems—spanning full-stack software engineering, systems architecture, data analytics, business intelligence, automation, and applied AI.",
  longBio:
    "Currently working within Aon's Construction & Infrastructure Data & Analytics team while independently building SaaS products, mobile and desktop applications, multi-service automation platforms, and AI-enabled systems.",
  targetAreas: [
    "Full-stack software engineering",
    "Systems architecture",
    "Data analytics & business intelligence",
    "Enterprise workflow automation",
    "Applied artificial intelligence",
    "Backend & database engineering",
  ],
  email: "bonnymak@icloud.com",
  website: "https://bonnymak.tech",
  links: {
    github: "https://github.com/bonny2long",
    linkedin: "https://www.linkedin.com/in/bonnymak/",
  },
  resumeHref: resumePdf,
};

export const contactLinks = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    value: profile.email,
  },
  {
    label: "Website",
    href: profile.website,
    value: "bonnymak.tech",
  },
  {
    label: "GitHub",
    href: profile.links.github,
    value: "github.com/bonny2long",
  },
  {
    label: "LinkedIn",
    href: profile.links.linkedin,
    value: "linkedin.com/in/bonnymak",
  },
];

export const contactStrengths = [
  "Full-stack software engineering across product UI, APIs, authentication, relational databases, and mobile/desktop apps.",
  "Enterprise data, Power BI reporting, and SharePoint/Power Platform workflow automation through Aon and Harold Washington College.",
  "Applied AI engineering grounded in structured outputs, semantic search, and real operational workflows.",
  "Systems thinking, data integrity, and practical problem-solving rooted in construction and electrical work.",
];
