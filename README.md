# Bonny Makaniankhondo — Portfolio

A React portfolio presenting my work across full-stack software engineering, systems architecture, data and analytics, business intelligence, enterprise automation, and applied AI.

## Current Profile

I am a Software Engineer and Data & Analytics Apprentice at Aon within its Construction & Infrastructure team in Chicago. The portfolio connects current Power BI, SharePoint/Power Platform automation, and enterprise analytics development with full-stack products, hardware-integrated software, mobile apps, and applied AI workflows.

## Featured Work

- **Time Ledger** — a live multi-workspace SaaS product (`timeledger.me`) for time tracking, teams, clients, projects, reporting, and billing workflows
- **Chef BonBon** — a live mobile-first AI recipe PWA (`chefbonbon.com`) built with React, Express, OpenAI API, and Supabase PostgreSQL
- **Personal Media & NAS Automation Platform** — a locally validated four-service automation ecosystem (`Intake Watcher`, `Archive Assistant`, `Cleaner`, `BM Radio`) with planned TrueNAS deployment
- **United Airlines D.A.S.H.** — a completed AI-enabled customer analytics platform delivered as technical lead in a competitive i.c.stars RFP
- **NanoDash** — a Windows desktop systems & binary hardware integration app for second-generation iPod nano devices
- **Boogie**, **SyncUp / ICAA**, and **Resume Agent** — mobile analytics, community operations, and AI workflow systems

## Stack

- React 19 and React Router 7
- Vite 7
- Tailwind CSS 4 and custom application styles
- Lucide React
- `@chenglou/pretext` for selected editorial headings

No component framework or new runtime dependency was added for the V2 redesign.

## Routes

- `/` — Home
- `/work` — flagship and additional work
- `/work/:slug` — reusable project case studies
- `/experience` — experience, education, and professional development
- `/about` — systems approach, technical background, working style, and the `#contact` action section
- `/contact` — legacy redirect to `/about#contact`

Legacy paths (`/projects`, `/leadership`, `/career`, `/client`, `/geekweek`, `/wellness`, and `/contact`) redirect to the appropriate current route.

## Project Structure

```text
docs/
  resume/       Canonical 2026 resume source, print template, and drafts
src/
  assets/       Portfolio imagery, including original BM Radio evidence
  components/   Shared layout, UI, and editorial project-media components
  data/         Profile, projects, experience, education, skills, and leadership data
  pages/        Home, Work, WorkDetail, Experience, and About
```

## Local Development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
npm run preview
```

There is currently no automated unit-test script in `package.json`.

## Links

- Portfolio: [bonnymak.tech](https://bonnymak.tech)
- Time Ledger: [timeledger.me](https://timeledger.me)
- LinkedIn: [Bonny Makaniankhondo](https://www.linkedin.com/in/bonnymak/)
- GitHub: [bonny2long](https://github.com/bonny2long)
