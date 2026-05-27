```
                                                                              
    ██████╗ ███████╗██╗      ██████╗ ████████╗██████╗  █████╗  ██████╗██╗  ██╗███████╗██████╗ 
    ██╔══██╗██╔════╝██║     ██╔═══██╗╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗
    ██████╔╝█████╗  ██║     ██║   ██║   ██║   ██████╔╝███████║██║     █████╔╝ █████╗  ██████╔╝
    ██╔══██╗██╔══╝  ██║     ██║   ██║   ██║   ██╔══██╗██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗
    ██║  ██║███████╗███████╗╚██████╔╝   ██║   ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║
    ╚═╝  ╚═╝╚══════╝╚══════╝ ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
                                                                              
    ┌─────────────────────────────────────────────────────────────────────────┐
    │  Your international relocation.  One dashboard.  Zero guesswork.       │
    └─────────────────────────────────────────────────────────────────────────┘
```

**An open-source, offline-first international relocation dashboard.**
Answer a few questions, get a full plan — visa tasks, document checklists, cost estimates, savings trackers, timelines, risks, and research — all in one place.

---

## Table of Contents

- [Why ReloTracker](#why-relotracker)
- [Features](#features)
- [Built-in Visa Templates](#built-in-visa-templates)
- [Dashboard Pages](#dashboard-pages)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Code Style](#code-style)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)
- [License](#license)

---

## Why ReloTracker

Moving to a new country means tracking hundreds of tasks across visa applications, tax registrations, housing searches, banking setup, insurance, shipping, and more. Most people use scattered spreadsheets, bookmarks, and notes. ReloTracker replaces all of that with a single dashboard generated from your specific situation.

- No account needed — runs locally
- No database — everything in localStorage
- No recurring cost — self-hosted on Vercel free tier or any Node.js host
- No vendor lock-in — MIT licensed, fork it, extend it, make it yours

---

## Features

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│   ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐           │
│   │  SETUP  │──│  SEED   │──│  TRACK  │──│  DONE   │           │
│   │ WIZARD  │  │  DATA   │  │ PROGRESS│  │  MOVE!  │           │
│   └─────────┘  └─────────┘  └─────────┘  └─────────┘           │
│                                                                  │
│   4-step        Auto-gen     13 pages      Readiness             │
│   wizard        tasks,       of tracking   rings hit             │
│   collects      docs,        with inline   100% and              │
│   your info     costs,       status        you're                │
│                 timeline     controls      ready                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

| Feature | Description |
|---------|-------------|
| **4-Step Setup Wizard** | Collects who's moving, visa route, budget, timeline, and priorities — then generates a full plan |
| **Seed Data Generator** | Produces tasks, documents, costs, risks, research items, savings targets, and timeline milestones from templates |
| **13 Interactive Pages** | Each page has inline status buttons, editable fields, and progress tracking |
| **6 Readiness Rings** | Overall, Visa, Documents, Housing, Savings, and Timeline progress at a glance |
| **Offline-First** | All data in `localStorage` — works fully offline after first load |
| **Password Protected** | Simple password gate via environment variable — no user database needed |
| **Mobile Responsive** | Sidebar collapses to a slide-out sheet on mobile viewports |
| **7 Visa Templates** | Pre-built templates for popular digital nomad and freelancer destinations |
| **Editable Savings Tracker** | Set targets, update current amounts, track progress toward relocation and emergency funds |
| **Risk Register** | Auto-generated risks with likelihood, impact, and mitigation strategies |
| **Research Figures** | Tracks estimates vs. verified figures — flags what needs live quotes or user input |
| **Notes & Decisions** | Freeform notes with decision log timestamps per topic |
| **Provider Directory** | Compare banks, insurance, tax services, shipping companies with pros/cons and links |

---

## Built-in Visa Templates

```
┌────────────────────┬───────────────────────┬──────────────────────────────────┐
│  Country           │  Visa Type            │  Target Audience                 │
├────────────────────┼───────────────────────┼──────────────────────────────────┤
│  Portugal          │  D8 Digital Nomad     │  Remote workers, freelancers     │
│  Spain             │  Digital Nomad Visa   │  Remote employees, freelancers   │
│  Netherlands       │  DAFT                 │  US/treaty entrepreneurs         │
│  Germany           │  Freelance Visa       │  Freelancers, self-employed      │
│  UAE               │  Remote Work Visa     │  Remote employees                │
│  Thailand          │  LTR Visa             │  High earners, remote workers    │
│  Generic           │  Custom               │  Any destination, any visa       │
└────────────────────┴───────────────────────┴──────────────────────────────────┘
```

Each template includes destination-specific:
- Document checklists (passports, proof of income, criminal records, etc.)
- Task lists with priorities and categories
- Cost estimates with confidence levels
- Timeline milestones with risk ratings
- Research items with sources and verification status
- Default provider recommendations

Templates are extensible — add your own in `src/data/templates/index.ts`.

---

## Dashboard Pages

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐       │
│  │Dashboard │ │Visa &    │ │Income &  │ │Banking       │       │
│  │Overview  │ │Legal     │ │Tax       │ │              │       │
│  ├──────────┤ ├──────────┤ ├──────────┤ ├──────────────┤       │
│  │Readiness │ │Visa info │ │Tax regime│ │Account setup │       │
│  │rings,    │ │documents,│ │research, │ │tasks,        │       │
│  │actions,  │ │costs,    │ │income    │ │providers,    │       │
│  │risks,    │ │links,    │ │tracking, │ │NIF/tax ID    │       │
│  │savings   │ │status    │ │notes     │ │info          │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘       │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐       │
│  │Housing   │ │Shipping &│ │Health    │ │Utilities     │       │
│  │          │ │Travel    │ │Insurance │ │              │       │
│  ├──────────┤ ├──────────┤ ├──────────┤ ├──────────────┤       │
│  │Zones,    │ │Packing   │ │Coverage  │ │Setup check-  │       │
│  │listings, │ │lists,    │ │reqs,     │ │list, costs,  │       │
│  │neighbour-│ │flight    │ │provider  │ │budgeting     │       │
│  │hoods,    │ │planning, │ │comparison│ │guide         │       │
│  │tasks     │ │costs     │ │costs     │ │              │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘       │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐       │
│  │Timeline  │ │Cost      │ │Research  │ │Providers     │       │
│  │          │ │Matrix    │ │          │ │              │       │
│  ├──────────┤ ├──────────┤ ├──────────┤ ├──────────────┤       │
│  │Vertical  │ │All costs │ │Figures   │ │All service   │       │
│  │milestone │ │by cate-  │ │needing   │ │providers     │       │
│  │timeline, │ │gory,     │ │verifica- │ │with status,  │       │
│  │phase     │ │totals,   │ │tion,     │ │links, notes  │       │
│  │tracking  │ │currency  │ │sources   │ │              │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘       │
│                                                                 │
│              ┌──────────────────────┐                           │
│              │  Notes & Decisions   │                           │
│              ├──────────────────────┤                           │
│              │  Freeform notes per  │                           │
│              │  topic, decision log │                           │
│              │  with timestamps     │                           │
│              └──────────────────────┘                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│   FRAMEWORK       Next.js 16      (App Router)      │
│   UI LIBRARY      React 19                          │
│   COMPONENTS      shadcn v4       (@base-ui/react)  │
│   STYLING         Tailwind CSS v4                   │
│   LANGUAGE        TypeScript      (strict mode)     │
│   ICONS           Lucide React                      │
│   CHARTS          Recharts v3                       │
│   DATES           date-fns v4                       │
│   PERSISTENCE     localStorage    (no database)     │
│   AUTH            Cookie-based    (httpOnly)         │
│   HOSTING         Any Node.js     (Vercel-ready)    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**51 source files. ~6,200 lines of TypeScript. Zero external databases.**

---

## Quick Start

```bash
# Clone
git clone https://github.com/your-username/relotracker.git
cd relotracker

# Install
npm install

# Configure
cp .env.example .env.local
# Edit .env.local — set RELO_PASSWORD to something secure

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), enter your password, and complete the 4-step setup wizard.

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel --prod
```

Set `RELO_PASSWORD` in your Vercel environment variables.

---

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/              # Route group — all 13 dashboard pages
│   │   ├── page.tsx              #   Dashboard overview
│   │   ├── visa/page.tsx         #   Visa & Legal
│   │   ├── income-tax/page.tsx   #   Income & Tax
│   │   ├── banking/page.tsx      #   Banking
│   │   ├── housing/page.tsx      #   Housing
│   │   ├── shipping/page.tsx     #   Shipping & Travel
│   │   ├── health/page.tsx       #   Health Insurance
│   │   ├── utilities/page.tsx    #   Utilities
│   │   ├── timeline/page.tsx     #   Timeline
│   │   ├── costs/page.tsx        #   Cost Matrix
│   │   ├── research/page.tsx     #   Research
│   │   ├── providers/page.tsx    #   Providers
│   │   ├── notes/page.tsx        #   Notes & Decisions
│   │   └── layout.tsx            #   StoreProvider + SetupGuard + AppShell
│   ├── api/auth/                 # Auth endpoints (login/logout)
│   ├── login/page.tsx            # Password login page
│   ├── setup/page.tsx            # 4-step setup wizard
│   └── layout.tsx                # Root layout
├── components/
│   ├── layout/                   # AppShell, Sidebar, MobileSidebar
│   ├── providers/                # StoreProvider, SetupGuard
│   ├── shared/                   # StatusBadge, ConfidenceBadge, ProgressRing, etc.
│   └── ui/                       # shadcn v4 primitives (Button, Card, Dialog, etc.)
├── data/
│   ├── generator.ts              # Seed data generator (wizard answers -> full plan)
│   └── templates/index.ts        # 7 visa route templates (~700 lines)
├── lib/
│   ├── store.ts                  # localStorage persistence layer
│   └── utils.ts                  # cn() utility
├── types/
│   └── database.ts               # All TypeScript interfaces
└── middleware.ts                  # Auth middleware (cookie check)
```

---

## Code Style

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   TYPESCRIPT       Strict mode, no `any`, explicit return types │
│   COMPONENTS       "use client" where needed, server by default │
│   STATE            Zustand-style context via useStore() hook    │
│   PERSISTENCE      localStorage with hydration guard            │
│   NAMING           kebab-case files, PascalCase components      │
│   IMPORTS          Absolute paths via @/ alias                  │
│   COMMENTS         None unless the "why" is non-obvious         │
│   CSS              Tailwind utility classes, no CSS modules      │
│   SHADCN           v4 pattern — render prop, NOT asChild        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Key Patterns

**State management** — A single `useStore()` hook provides all state and actions:

```tsx
const { state, seed, wizard, setTaskStatus, setSavingsAmount } = useStore()
```

**Template system** — Templates are plain objects in `src/data/templates/index.ts`. Add a new country by adding a new object to the array:

```ts
{
  country: "France",
  visaType: "Talent Passport",
  documents: [...],
  tasks: [...],
  costs: [...],
  timeline: [...],
  risks: [...],
  research: [...]
}
```

**Status controls** — Every trackable item has inline buttons that write to localStorage immediately:

```tsx
<Button onClick={() => setTaskStatus(task.id, true, "completed")}>
  Mark Complete
</Button>
```

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `RELO_PASSWORD` | `changeme` | Password to access the dashboard. Set this to something secure in production. |

The `.env.example` file is included in the repo. Copy it to `.env.local` and edit.

---

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feat/new-template`)
3. Make your changes
4. Run `npx tsc --noEmit` — zero errors required
5. Run `npm run build` — must pass clean
6. Commit with a descriptive message
7. Open a PR

### Ideas for Contributions

- New visa route templates (Japan, South Korea, Croatia, Mexico, etc.)
- Dark mode toggle
- Export/import data as JSON
- Print-friendly view
- Multi-language support
- Shared household mode (multiple users, one plan)
- AI-powered setup (`/setup/ai` route that uses an LLM to generate custom templates)

---

## License

[MIT](LICENSE) — use it, fork it, sell it, modify it. No warranty, no liability. See the [LICENSE](LICENSE) file for the full legal text.

---

```
    ┌──────────────────────────────────────────────────┐
    │                                                  │
    │   Built with Next.js 16 + React 19 + shadcn v4  │
    │                                                  │
    │   Star the repo if it helped your move.          │
    │                                                  │
    └──────────────────────────────────────────────────┘
```
