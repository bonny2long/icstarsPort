import chefBonBonCookBuilderImage from "../assets/projects/chefbonbon/chefbonbon-cook-builder.jpg";
import chefBonBonCookModeImage from "../assets/projects/chefbonbon/chefbonbon-cook-mode.jpg";
import chefBonBonCookTimerImage from "../assets/projects/chefbonbon/chefbonbon-cook-timer.jpg";
import chefBonBonGeneratingImage from "../assets/projects/chefbonbon/chefbonbon-generating.jpg";
import chefBonBonProfileImage from "../assets/projects/chefbonbon/chefbonbon-profile.jpg";
import chefBonBonRecipeDetailImage from "../assets/projects/chefbonbon/chefbonbon-recipe-detail.jpg";
import chefBonBonSavedRecipesImage from "../assets/projects/chefbonbon/chefbonbon-saved-recipes.jpg";
import syncUpDashboardImage from "../assets/photos/syncupV30.png";
import syncUpDirectoryImage from "../assets/photos/syncupV31.png";
import syncUpProjectImage from "../assets/photos/syncupV32.png";
import syncUpAdminImage from "../assets/photos/syncupV33.png";
import timeLedgerBillingImage from "../assets/projects/time-ledger/time-ledger-billing.png";
import timeLedgerClientsImage from "../assets/projects/time-ledger/time-ledger-clients.png";
import timeLedgerInsightsImage from "../assets/projects/time-ledger/time-ledger-insights.png";
import timeLedgerProjectsImage from "../assets/projects/time-ledger/time-ledger-projects.png";
import timeLedgerSignInImage from "../assets/projects/time-ledger/time-ledger-sign-in.png";
import timeLedgerTimesheetsImage from "../assets/projects/time-ledger/time-ledger-timesheets.png";
import unitedImage from "../assets/photos/dasha.png";
import bmRadioAudiobookImage from "../assets/projects/bm-radio/bm-radio-audiobook.jpg";
import bmRadioLibraryImage from "../assets/projects/bm-radio/bm-radio-library.jpg";
import bmRadioNowPlayingImage from "../assets/projects/bm-radio/bm-radio-now-playing.jpg";
import nanoDashDesktopImage from "../assets/projects/nanodash/nanodash-desktop.png";
import { leadershipImages } from "./leadership";

export const flagshipSlugs = [
  "time-ledger",
  "chefbonbon",
  "nas-media-platform",
  "united-airlines-customer-insights",
  "nanodash",
];

export const additionalSlugs = ["boogie", "syncup", "resume-agent"];

export const projects = [
  {
    slug: "time-ledger",
    title: "Time Ledger",
    status: "Live V2",
    role: "Product design & full-stack engineering",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    summary:
      "Track time, review client billing, and send invoices from one workspace.",
    problem:
      "Small teams piece together billable hours, projects, and client invoices across spreadsheets and messages.",
    visualCaption:
      "Log weekly hours and review totals by client and project.",
    decisions: [
      {
        title: "Server-owned invoice review",
        body: [
          "The server calculates totals, line items, and recipients from saved records.",
          "Teams check the amount before sending a short or detailed client email.",
        ],
      },
      {
        title: "Retry-safe delivery",
        body: [
          "Idempotency records prevent duplicate sends on retry.",
          "Delivery history gives teams a record to check before sending again.",
        ],
      },
      {
        title: "Workspace boundaries",
        body: [
          "Organization-scoped memberships isolate clients, projects, time entries, and billing.",
          "Weekly reporting preserves historical rates.",
        ],
      },
      {
        title: "Shared-team billing",
        body: [
          "Shared rates support team invoices.",
          "Warnings identify missing teammates, and a one-time reminder helps close the week.",
        ],
      },
    ],
    specs: [
      {
        label: "Product",
        value: [
          "Responsive V2 shell.",
          "Client and project records, weekly timesheets, required work descriptions, reporting, and invoice delivery.",
        ],
      },
      {
        label: "Frontend",
        value: [
          "React 19, TypeScript, Vite, TanStack Query, Recharts, Tailwind CSS.",
        ],
      },
      {
        label: "Backend",
        value: [
          "FastAPI, SQLAlchemy 2.x relational models, PostgreSQL, Alembic migrations, Pydantic settings.",
        ],
      },
      {
        label: "Account lifecycle",
        value: [
          "Supabase Auth supports Google and password sign-in, password setup and recovery, invites, onboarding, archiving, and account safeguards.",
        ],
      },
      {
        label: "Validation",
        value: [
          "Phased V2 rollout with contract tests for permissions, billing, and account lifecycle.",
        ],
      },
      {
        label: "Relational model",
        value: [
          "Organizations own memberships and invitations. Clients, projects, and time entries are scoped to the workspace.",
          "Billing workflows persist invoice deliveries and reminders independently of the raw timesheet entries.",
        ],
      },
      {
        label: "Deployment",
        value: [
          "Netlify serves the frontend. Railway runs the API.",
        ],
      },
    ],
    image: timeLedgerTimesheetsImage,
    imageAlt: "Time Ledger weekly timesheet workspace",
    media: {
      kind: "dashboard",
      tone: "ink",
      indexAspect: "aspect-[16/9]",
      objectPosition: "object-top",
    },
    liveHref: "https://timeledger.me/",
    gallery: [
      {
        image: timeLedgerBillingImage,
        alt: "Time Ledger client billing and invoice delivery workflow",
        title: "Billing delivery",
        caption:
          "Review line items for a client and billing period before sending an invoice.",
      },
      {
        image: timeLedgerInsightsImage,
        alt: "Time Ledger workspace reporting and insights dashboard",
        title: "Workspace insights",
        caption:
          "Filter time and amounts by client and period without changing historical rates.",
      },
      {
        image: timeLedgerClientsImage,
        alt: "Time Ledger client records workspace",
        title: "Client records",
        caption:
          "Find active and archived clients before assigning project work.",
      },
      {
        image: timeLedgerProjectsImage,
        alt: "Time Ledger project management workspace",
        title: "Client-first projects",
        caption:
          "Choose an active client before creating a project.",
      },
      {
        image: timeLedgerSignInImage,
        alt: "Time Ledger secure workspace sign-in screen",
        title: "Workspace access",
        caption:
          "Sign in with Google or email, create an account, or recover access.",
      },
    ],
  },
  {
    slug: "nas-media-platform",
    title: "Personal Media & NAS Automation Platform",
    shortTitle: "Personal Media & NAS Platform",
    status: "Locally Validated",
    role: "Systems design & engineering",
    stack: ["Python", "PostgreSQL", "SQLite"],
    summary:
      "A self-hosted library for high-resolution music and audiobooks, from ingestion and organization to streaming.",
    problem:
      "A growing archive needs a safe path from incoming files to a playable library with an audit trail.",
    visualCaption:
      "Browse the BM Radio library, queue music, and pick up audiobooks where you left off.",
    decisions: [
      {
        title: "Promote stable uploads",
        body: [
          "Intake Watcher releases completed files into a ready state.",
          "Archive Assistant owns classification and final placement.",
        ],
      },
      {
        title: "Require approval for moves",
        body: [
          "Archive Assistant groups multi-disc releases and records approved moves and quarantine decisions for review and recovery.",
        ],
      },
      {
        title: "Isolate playback from cleanup",
        body: [
          "BM Radio has read-only access to the published library.",
          "Cleanup reviews run from move evidence, so they stay outside the playback path.",
        ],
      },
      {
        title: "Verify the media end to end",
        body: [
          "Local acceptance covered 21 real media files with zero SHA-256 mismatches.",
          "TrueNAS deployment is planned.",
        ],
      },
    ],
    specs: [
      {
        label: "Intake Watcher",
        value: [
          "Promotes stable completed uploads into the ready queue.",
          "Regression tests passed 14 of 14.",
        ],
      },
      {
        label: "Archive Assistant",
        value: [
          "Uses SQLite for non-photo metadata, grouped releases, and the human approval queue.",
        ],
      },
      {
        label: "BM Radio",
        value: [
          "PostgreSQL indexed 275 physical tracks as 261 logical recordings.",
          "Playback includes radio, playlists, history, progress, source preference, and multi-disc chapter order.",
          "Tests recorded 63 passed, 0 failed, and 4 skipped.",
        ],
      },
      {
        label: "Cleaner",
        value: [
          "Reads post-move evidence and produces review plans with a 30-day default age gate.",
          "Empty-folder removal requires fresh evidence and four explicit production gates.",
        ],
      },
      {
        label: "Validation",
        value: [
          "Regression baselines cover duplicate handling and recovery workflows across the Python services.",
        ],
      },
      {
        label: "Archive evidence",
        value: [
          "Approved moves from Archive Assistant write manifests for downstream review.",
          "The disposition log preserves which quarantine items were restored, discarded, or moved.",
        ],
      },
      {
        label: "Test baselines",
        value: [
          "Cleaner passed 9 of 9 tests in the recorded baseline.",
          "The accepted BM Radio library included one audiobook alongside the indexed music collection.",
        ],
      },
    ],
    imageAlt:
      "BM Radio listener interface representing the product layer of the personal media infrastructure platform",
    media: {
      kind: "mobile-stack",
      tone: "violet",
      images: {
        nowPlaying: bmRadioNowPlayingImage,
        library: bmRadioLibraryImage,
        audiobook: bmRadioAudiobookImage,
      },
    },
    repositories: [
      {
        name: "BM Radio",
        href: "https://github.com/bonny2long/BM_radio",
      },
      {
        name: "Archive Assistant",
        href: "https://github.com/bonny2long/archive_assistant",
      },
      {
        name: "Cleaner",
        href: "https://github.com/bonny2long/cleaner",
      },
      {
        name: "Intake Watcher",
        href: "https://github.com/bonny2long/intake-watcher",
      },
    ],
  },
  {
    slug: "syncup",
    title: "ICAA Headquarters / SyncUp",
    shortTitle: "SyncUp",
    status: "In Development",
    role: "Architecture & full-stack delivery",
    stack: ["React", "Node.js", "Express", "Supabase"],
    summary:
      "An ICAA hub for finding members, booking mentorship, and collaborating on projects.",
    problem:
      "Member information, projects, and mentorship bookings are hard to coordinate across disconnected tools.",
    visualCaption:
      "Use the headquarters dashboard to reach the workflows available to your role.",
    decisions: [
      {
        title: "Invite members by role",
        body: [
          "Supabase Auth and PostgreSQL-backed services scope access for interns, residents, alumni, mentors, and administrators.",
          "Ten product areas share identity and domain rules.",
        ],
      },
      {
        title: "Validate bookings on the server",
        body: [
          "Availability, requests, profiles, and rescheduling share date and time rules.",
          "The API rejects expired slots even if the client already filters them.",
        ],
      },
      {
        title: "Keep dashboards responsive",
        body: [
          "Consolidated admin and headquarters analytics queries, deferred noncritical requests, and trimmed the chart bundle.",
        ],
      },
      {
        title: "Recover lifecycle jobs",
        body: [
          "Retryable cohort cleanup and transaction savepoints protect the larger operation when secondary work fails.",
        ],
      },
      {
        title: "Automate release checks",
        body: [
          "GitHub Actions runs client lint and build, server tests, and a PostgreSQL SQL guard.",
        ],
      },
    ],
    specs: [
      {
        label: "Frontend",
        value: [
          "React 19.2, Vite 8, Tailwind CSS 4, React Router 7, AG Charts 14, and Lucide React.",
        ],
      },
      {
        label: "Backend",
        value: [
          "Node.js 20+, Express 5, Supabase bearer-token auth, PostgreSQL, rate limiting, and Swagger/OpenAPI.",
        ],
      },
      {
        label: "Maintenance",
        value: [
          "Client, charting, Express, rate-limit, upload, email, and PDF upgrades addressed security findings.",
          "Regression tests cover mentorship scheduling and best-effort lifecycle work.",
        ],
      },
      {
        label: "Member discovery",
        value: [
          "Members use role-aware directories, opportunities, newsletters, and public project portfolios to find people and work.",
        ],
      },
      {
        label: "Collaboration",
        value: [
          "Project coordination, mentorship bookings, and messaging share the same account.",
          "Skill tracking keeps evidence attached to member progress.",
        ],
      },
      {
        label: "Community administration",
        value: [
          "Invitation-based onboarding sits alongside intern lifecycle tracking, cohort cleanup, and role-specific governance.",
        ],
      },
    ],
    image: syncUpDashboardImage,
    imageAlt: "ICAA Headquarters dashboard interface",
    media: {
      kind: "workflow",
      tone: "sand",
      indexAspect: "aspect-[16/10]",
      objectPosition: "object-top",
    },
    gallery: [
      {
        image: syncUpDirectoryImage,
        alt: "ICAA Headquarters community directory interface",
        title: "Community directory",
        caption:
          "Find members through a directory scoped to your role.",
      },
      {
        image: syncUpProjectImage,
        alt: "ICAA Headquarters project and collaboration interface",
        title: "Project collaboration",
        caption:
          "See active projects and coordinate work with members.",
      },
      {
        image: syncUpAdminImage,
        alt: "ICAA Headquarters admin workflow interface",
        title: "Admin workflow",
        caption:
          "Review accounts and manage member lifecycle actions.",
      },
    ],
  },
  {
    slug: "united-airlines-customer-insights",
    title: "United Airlines D.A.S.H.",
    status: "Completed Client Project",
    role: "Technical lead · i.c.stars",
    stack: ["React", "Anthropic Claude", "Power BI"],
    summary:
      "Customer sentiment dashboards and AI-assisted recommendations for airline executives and analysts.",
    problem:
      "United’s executives and analysts needed to spot sentiment trends, hub issues, and operational patterns across scattered reports.",
    visualCaption:
      "Review KPI, hub, and sentiment trends from executive and analyst views.",
    decisions: [
      {
        title: "Design for two audiences",
        body: [
          "Role-aware access gives executives a KPI overview and gives analysts filters and comparisons for investigating customer feedback.",
        ],
      },
      {
        title: "Structure the AI output",
        body: [
          "Anthropic Claude turns feedback into structured findings and recommendations that surface in the dashboard.",
        ],
      },
      {
        title: "Turn requirements into reporting",
        body: [
          "Translated stakeholder questions into responsive React dashboard layouts and reporting flows.",
          "Power BI supported visual reporting.",
        ],
      },
    ],
    specs: [
      {
        label: "Delivery",
        value: [
          "Led engineering coordination and architecture on the i.c.stars team that won a competitive United Airlines RFP.",
        ],
      },
      {
        label: "Client collaboration",
        value: [
          "Supported debugging, documentation, client presentations, and demonstrations.",
        ],
      },
      {
        label: "Executive and analyst views",
        value: [
          "Executive KPI modules surface summaries and trends at a glance.",
          "Analysts use role-aware filters and hub-level comparisons to explore the customer feedback behind those summaries.",
        ],
      },
      {
        label: "Delivery constraints",
        value: [
          "The cross-functional i.c.stars team built to a client deadline, using stakeholder requirements to shape the reporting flows.",
        ],
      },
    ],
    image: unitedImage,
    imageAlt: "United Airlines customer analytics dashboard interface",
    media: {
      kind: "data",
      tone: "blue",
      indexAspect: "aspect-[4/3]",
      objectPosition: "object-top",
    },
    liveHref: "https://dash-by-metis.netlify.app/",
    liveLabel: "View demo",
    gallery: [
      {
        image: leadershipImages.unitedTeam,
        alt: "Bonny and his team after the United Airlines client project",
        title: "Client project team",
        caption: "The i.c.stars team after the client presentation.",
      },
    ],
  },
  {
    slug: "resume-agent",
    title: "Resume Agent",
    status: "In Development",
    role: "Workflow design & engineering",
    stack: ["Semantic search", "LLM APIs"],
    summary:
      "Tailors résumés and cover letters to job requirements using structured experience and semantic matching.",
    problem:
      "Each new job posting means comparing experience and rewriting the same application documents.",
    decisions: [
      {
        title: "Extract requirements first",
        body: [
          "Parse responsibilities and keywords so every draft follows the source role.",
        ],
      },
      {
        title: "Separate matching from writing",
        body: [
          "Rank experience before editing the document so applicants can review alignment before drafting.",
        ],
      },
      {
        title: "Make generation repeatable",
        body: [
          "Provider fallback supports document generation when a model request fails.",
        ],
      },
    ],
    specs: [
      {
        label: "Pipeline",
        value: [
          "Job intake, requirement parsing, keyword classification, scoring, document generation, and tracking.",
        ],
      },
      {
        label: "Matching",
        value: [
          "PostgreSQL and pgvector concepts support semantic search over structured experience.",
        ],
      },
      {
        label: "Result",
        value: [
          "The workflow reduced manual résumé tailoring time by roughly 80%.",
        ],
      },
      {
        label: "Experience matching",
        value: [
          "Similarity ranking and keyword classification weigh how structured experience maps to the requirements parsed from a job description.",
          "An ATS-style score provides a separate alignment signal before the generation stage.",
        ],
      },
      {
        label: "Document outputs",
        value: [
          "The résumé and cover letter use the same structured experience and source role.",
          "Application tracking keeps the tailored material associated with the job.",
        ],
      },
    ],
    imageAlt:
      "Resume Agent workflow from job requirements through application tracking",
    visualTitle: "Application workflow",
    visualLabels: [
      "Parse requirements",
      "Rank experience",
      "Draft documents",
      "Track applications",
    ],
    media: {
      kind: "system",
      tone: "ink",
    },
    githubHref: "https://github.com/bonny2long/resume-agent",
  },
  {
    slug: "chefbonbon",
    title: "Chef BonBon",
    status: "Live V2",
    role: "Product design & full-stack engineering",
    stack: ["React", "Express", "OpenAI", "Supabase"],
    summary:
      "Starts with ingredients already in your kitchen and turns them into food or drink recipes.",
    problem:
      "Most recipe apps start with a dish and send people shopping. Cooks need usable steps for what they already have.",
    visualCaption:
      "Enter ingredients, review the recipe, and follow the timed steps on your phone.",
    decisions: [
      {
        title: "Generate to a strict schema",
        body: [
          "The OpenAI Responses API returns quantities, servings, tips, timed steps, and drink-specific fields.",
          "Structured data powers scaling, checklists, timers, and feed cards.",
        ],
      },
      {
        title: "Design for cooking on a phone",
        body: [
          "An installable PWA pairs full-screen cook mode with Wake Lock, per-step timers, chimes, and vibration.",
        ],
      },
      {
        title: "Keep one recipe model",
        body: [
          "A relational model uses visibility rules for saved and public recipes.",
          "Supabase Row Level Security protects reads, including guest sessions.",
        ],
      },
      {
        title: "Put guardrails on the server",
        body: [
          "The Express API verifies callers and enforces food-only screening, moderation, refusal, quotas, rate limits, and recovery.",
        ],
      },
    ],
    specs: [
      {
        label: "Client",
        value: [
          "React 19, Vite, Tailwind CSS, React Router, dark/light themes, safe-area navigation, and a PWA manifest on Netlify.",
        ],
      },
      {
        label: "API",
        value: [
          "Node.js and Express on Railway.",
          "Handles generation, remixes, health checks, and prompt-injection screening.",
        ],
      },
      {
        label: "Data",
        value: [
          "Supabase Auth, anonymous sessions, PostgreSQL, Storage, real-time updates, and Row Level Security.",
        ],
      },
      {
        label: "Community",
        value: [
          "Saved recipes, feeds, profiles, follows, reactions, comments, remixes, cook-photo posts, and Mystery Basket challenges.",
        ],
      },
      {
        label: "Delivery",
        value: [
          "Rebuilt the MVP for V2 with shareable recipe and profile routes, link previews, recoverable loading states, and stale-deploy recovery.",
        ],
      },
      {
        label: "Recipe structure",
        value: [
          "Food and drink use one ingredient-to-recipe flow. Drinks include their own fields in the output schema.",
          "The same recipe data feeds detail pages, scaled quantities, saved recipes, and shared cards.",
        ],
      },
      {
        label: "Cooking session",
        value: [
          "The checklist and serving count stay in the active cooking session while individual step timers run.",
          "Wake Lock keeps the screen available during hands-on prep.",
        ],
      },
      {
        label: "Publishing",
        value: [
          "Shareable recipe and profile routes include link previews. Visibility policies distinguish saved recipes from public content.",
        ],
      },
    ],
    imageAlt: "Chef BonBon mobile recipe generation and guided cooking interface",
    media: {
      kind: "mobile-showcase",
      tone: "terracotta",
      screens: [
        {
          image: chefBonBonCookBuilderImage,
          label: "Build from ingredients",
          alt: "Chef BonBon ingredient and cooking-method builder",
        },
        {
          image: chefBonBonRecipeDetailImage,
          label: "Structured recipe",
          alt: "Chef BonBon structured recipe with servings and cooking actions",
          primary: true,
        },
        {
          image: chefBonBonCookModeImage,
          label: "Guided cook mode",
          alt: "Chef BonBon step-by-step cook mode with an integrated timer action",
        },
      ],
    },
    gallery: [
      {
        image: chefBonBonGeneratingImage,
        alt: "Chef BonBon staged recipe-generation progress screen",
        title: "Recipe generation",
        caption:
          "Follow the stages of recipe generation after submitting your ingredients.",
        frameClassName: "aspect-[45/64]",
        imageClassName:
          "absolute left-0 top-0 h-auto w-full max-w-none -translate-y-[9.8%]",
      },
      {
        image: chefBonBonSavedRecipesImage,
        alt: "Chef BonBon saved recipe library with search and filters",
        title: "Searchable saved library",
        caption:
          "Filter saved food and drink recipes by category or cooking method.",
        frameClassName: "aspect-[45/64]",
        imageClassName:
          "absolute left-0 top-0 h-auto w-full max-w-none -translate-y-[9.8%]",
      },
      {
        image: chefBonBonProfileImage,
        alt: "Chef BonBon public profile and shared recipe area",
        title: "Profiles and sharing",
        caption:
          "Browse shared recipes, reactions, comments, and cook-photo posts from a profile.",
        frameClassName: "aspect-[45/64]",
        imageClassName:
          "absolute left-0 top-0 h-auto w-full max-w-none -translate-y-[9.8%]",
      },
      {
        image: chefBonBonCookTimerImage,
        alt: "Chef BonBon cook mode with an active step timer",
        title: "Step timers",
        caption:
          "Run a step timer while keeping the checklist and serving size in view.",
        frameClassName: "aspect-[45/64]",
        imageClassName:
          "absolute left-0 top-0 h-auto w-full max-w-none -translate-y-[9.8%]",
      },
    ],
    liveHref: "https://chefbonbon.com/",
  },
  {
    slug: "nanodash",
    title: "NanoDash",
    status: "Hardware Validated",
    role: "Desktop & systems engineering",
    stack: ["Python", "WebView2", "FFmpeg"],
    summary:
      "Manage music, playlists, and artwork on a second-generation iPod nano from Windows without iTunes.",
    problem:
      "The iPod nano uses a proprietary database where a small format error can break track indexes or playback.",
    visualCaption:
      "Browse the connected library and check device status before staging changes.",
    decisions: [
      {
        title: "Preserve unknown binary fields",
        body: [
          "The Python parser round-trips undocumented fields byte for byte and verifies serialization before writing to the device.",
        ],
      },
      {
        title: "Stage changes before writing",
        body: [
          "Stage media and playlist changes so the device database stays untouched during preparation.",
          "Atomic replacement makes verification and rollback possible after each write.",
        ],
      },
      {
        title: "Test on original hardware",
        body: [
          "Validated the core workflows on a physical second-generation iPod nano.",
        ],
      },
    ],
    specs: [
      {
        label: "Desktop",
        value: [
          "Packaged Windows app with WebView2 and FFmpeg for local media import, playlist management, and artwork.",
        ],
      },
      {
        label: "Engine",
        value: [
          "Python parser and serializer for the proprietary iPod database, with deterministic byte-exact verification.",
        ],
      },
      {
        label: "Device writes",
        value: [
          "Track imports, playlist edits, and artwork sync accumulate in a staging layer before the device database is replaced.",
          "Atomic replacement protects the original file until a new database is prepared.",
        ],
      },
      {
        label: "Recovery sequence",
        value: [
          "Back up the database before replacement. Verify the result after writing, with the backup available for rollback.",
        ],
      },
    ],
    image: nanoDashDesktopImage,
    imageAlt:
      "NanoDash Windows desktop interface showing an iPod nano library, device status, and recovery guidance",
    media: {
      kind: "desktop",
      tone: "ink",
      indexAspect: "aspect-[16/9]",
      objectPosition: "object-top",
    },
  },
  {
    slug: "boogie",
    title: "Boogie",
    status: "In Development",
    role: "Product architecture",
    stack: ["React Native", "Fastify", "Prisma", "PostGIS"],
    summary:
      "Helps people find nightlife nearby and gives venues a dashboard for attendance and pricing.",
    problem:
      "Nightlife discovery is scattered across social feeds. Venues need a way to connect attendance, dwell time, bookings, and pricing.",
    visualCaption:
      "A shared API connects mobile venue discovery with a venue analytics dashboard.",
    decisions: [
      {
        title: "Query locations in the database",
        body: [
          "PostgreSQL and PostGIS keep location-based discovery and geospatial data in the relational layer.",
        ],
      },
      {
        title: "Share contracts across clients",
        body: [
          "Shared TypeScript packages define the data contracts for the mobile app, dashboard, and API.",
        ],
      },
      {
        title: "Give venues operational signals",
        body: [
          "Modeled attendance, dwell time, DJ impact, and pricing for the venue analytics dashboard.",
        ],
      },
    ],
    specs: [
      {
        label: "Mobile and web",
        value: [
          "React Native and Expo for discovery.",
          "React and TypeScript for venue analytics.",
        ],
      },
      {
        label: "API and storage",
        value: [
          "Fastify and Prisma use PostgreSQL with PostGIS for the geospatial data layer.",
        ],
      },
      {
        label: "Audience workflows",
        value: [
          "The mobile client is the discovery surface for guests. The React dashboard is the analytics surface for venues.",
          "Both use the same API and TypeScript domain models.",
        ],
      },
      {
        label: "Development environment",
        value: [
          "Docker provides a reproducible API and geospatial database setup. Prisma connects the Fastify service to persisted venue data.",
        ],
      },
    ],
    imageAlt:
      "Boogie architecture connecting a mobile app, Fastify API, PostGIS database, and venue analytics dashboard",
    visualTitle: "Product & BI architecture",
    visualLabels: [
      "Mobile App (Expo)",
      "Fastify + Prisma API",
      "PostGIS Geo DB",
      "Venue Analytics BI",
    ],
    media: {
      kind: "system",
      tone: "blue",
    },
  },
];
