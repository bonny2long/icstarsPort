# Bonny Makaniankhondo — Portfolio

Bonny Makaniankhondo is a software engineer and product builder in Chicago and a Data & Analytics Apprentice with Aon’s Construction & Infrastructure team.

## Featured Work

- **Time Ledger** — a live multi-workspace SaaS product for time tracking, teams, clients, projects, reporting, and billing workflows
- **Chef BonBon** — a live mobile-first AI recipe PWA built with React, Express, the OpenAI API, and Supabase PostgreSQL
- **Personal Media & NAS Automation Platform** — a locally validated media ingestion, organization, and playback system
- **United Airlines D.A.S.H.** — an AI-enabled customer analytics platform delivered as technical lead through a competitive i.c.stars RFP
- **NanoDash** — a Windows desktop systems and hardware-integration application for second-generation iPod nano devices
- **Boogie**, **ICAA Headquarters / SyncUp**, and **Resume Agent** — mobile analytics, community operations, and AI document-workflow systems

## Stack

- React 19 and React Router 7
- Vite 7
- Tailwind CSS 4 and custom application styles
- Lucide React
- `@chenglou/pretext` for selected editorial headings

## Routes

- `/` — Home
- `/work` — flagship and additional work
- `/work/:slug` — reusable project case studies
- `/experience` — experience, education, and professional development
- `/about` — background, build workflow, and `#contact`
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
