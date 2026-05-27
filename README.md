```
                                                                              
    ██████╗ ███████╗██╗      ██████╗ ████████╗██████╗  █████╗  ██████╗██╗  ██╗███████╗██████╗ 
    ██╔══██╗██╔════╝██║     ██╔═══██╗╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗
    ██████╔╝█████╗  ██║     ██║   ██║   ██║   ██████╔╝███████║██║     █████╔╝ █████╗  ██████╔╝
    ██╔══██╗██╔══╝  ██║     ██║   ██║   ██║   ██╔══██╗██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗
    ██║  ██║███████╗███████╗╚██████╔╝   ██║   ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║
    ╚═╝  ╚═╝╚══════╝╚══════╝ ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
                                                                              
    ┌──────────────────────────────────────────────────────────────────────────┐
    |  Your international relocation.  One dashboard.  Zero guesswork.        |
    └──────────────────────────────────────────────────────────────────────────┘

    51 files  |  6,200 lines  |  13 pages  |  7 visa templates  |  0 databases
```

An **open-source, offline-first international relocation dashboard** built with Next.js 16, React 19, and shadcn v4. Answer a few questions, get a full plan -- visa tasks, document checklists, cost estimates, savings trackers, timelines, risks, and research -- all stored in `localStorage`. No account. No backend. No recurring cost.

---

## Table of Contents

- [What Is This](#what-is-this)
- [How It Works](#how-it-works)
- [Architecture](#architecture)
- [Features](#features)
- [Dashboard Pages](#dashboard-pages)
- [Visa Templates](#visa-templates)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Code Style and Patterns](#code-style-and-patterns)
- [Extending ReloTracker](#extending-relotracker)
- [Roadmap](#roadmap)
- [For AI Agents](#for-ai-agents)
- [Contributing](#contributing)
- [License](#license)

---

## What Is This

Moving to a new country means tracking hundreds of tasks across visa applications, tax registrations, housing searches, banking setup, insurance, shipping, and more. Most people cobble together spreadsheets, bookmark folders, and scattered notes -- then miss a deadline that delays their entire move.

ReloTracker replaces all of that with a single generated dashboard. You answer a 4-step wizard about who's moving, where, and what visa route -- and the app generates a complete relocation plan with tasks, documents, costs, timelines, risks, and research items. Everything is tracked inline with status buttons, progress rings, and savings trackers.

**Who it's for:** digital nomads, remote workers, expats, freelancers, and anyone relocating internationally. If you've ever stared at a 47-tab browser window trying to figure out how to move abroad, this is for you.

---

## How It Works

### Data Flow

```
┌──────────────┐    ┌──────────────────┐    ┌────────────────┐    ┌──────────┐
|  4-Step      | -> |  Template        | -> |  Seed Data     | -> | localStorage
|  Setup       |    |  Matching        |    |  Generator     |    |          |
|  Wizard      |    |                  |    |                |    |          |
|              |    |  Country + visa  |    |  Enriches      |    |  3 keys: |
|  Collects:   |    |  string match    |    |  template with |    |  rt-wizard|
|  who, where, |    |  selects 1 of 7  |    |  user-specific |    |  rt-seed |
|  visa, budget|    |  VisaTemplates   |    |  data (names,  |    |  rt-state|
|  timeline    |    |                  |    |  currency,     |    |          |
|              |    |                  |    |  dates, budget)|    |          |
└──────────────┘    └──────────────────┘    └────────────────┘    └──────────┘
                                                                       |
                                            ┌──────────────────────────┘
                                            |
                                            v
                          ┌───────────────────────────────────┐
                          |        13 Dashboard Pages         |
                          |                                   |
                          |  Each page reads SeedData for     |
                          |  its domain (visa, housing, etc.) |
                          |  and TrackerState for user         |
                          |  progress (completions, amounts)  |
                          └───────────────────────────────────┘
```

### The Template System

A `VisaTemplate` is a plain TypeScript object containing destination-specific arrays:

```
VisaTemplate {
  id, country, visaName, visaCode, description
  processingTime, validity, incomeRequirement, applicationRoute
  documents[]   -- what papers you need
  tasks[]       -- what you need to do
  costs[]       -- what it will cost (low / realistic / high estimates)
  timeline[]    -- milestones by months-before-move
  risks[]       -- what can go wrong + mitigations
  research[]    -- figures that need verification
}
```

The generator takes a template and enriches it: assigns tasks to the primary person, stamps dates, sets the user's currency, and produces derived data like savings targets (one-off costs + 3 months of monthly costs = relocation fund target).

### The State Model

Two separate data structures, two separate concerns:

```
┌──────────────────────────────────────────────────────────────────┐
|                                                                  |
|   SeedData (immutable plan)        TrackerState (mutable progress)|
|   ─────────────────────────        ──────────────────────────────|
|   Generated once from wizard       Updated as user interacts     |
|   Contains: tasks, costs,          Contains: taskStatus{},       |
|   docs, timeline, risks,           savingsAmounts{},             |
|   research, providers,             docStatus{}, notes{}          |
|   savings targets,                                               |
|   neighbourhoods, listings         Written to localStorage       |
|                                    on every state change         |
|   Key: rt-seed                     Key: rt-state                 |
|                                                                  |
└──────────────────────────────────────────────────────────────────┘
```

**Hydration:** On mount, `StoreProvider` reads all three localStorage keys (`rt-wizard`, `rt-seed`, `rt-state`) once via `useEffect`. A `hydrated` ref prevents double-reads. All subsequent writes go through `setState` callbacks that auto-persist.

---

## Architecture

### Route Groups and Component Hierarchy

```
src/app/
├── layout.tsx                    <-- RootLayout (html, body, Inter font)
├── login/page.tsx                <-- Password gate
├── setup/page.tsx                <-- 4-step wizard
├── api/auth/
|   ├── callback/route.ts        <-- POST: validate password, set cookie
|   └── logout/route.ts          <-- POST: clear cookie
└── (dashboard)/                  <-- Route group (no URL segment)
    ├── layout.tsx                <-- StoreProvider > SetupGuard > AppShell
    ├── page.tsx                  <-- Dashboard overview
    ├── visa/page.tsx
    ├── income-tax/page.tsx
    ├── banking/page.tsx
    ├── housing/page.tsx
    ├── shipping/page.tsx
    ├── health/page.tsx
    ├── utilities/page.tsx
    ├── timeline/page.tsx
    ├── costs/page.tsx
    ├── research/page.tsx
    ├── providers/page.tsx
    └── notes/page.tsx
```

### Component Nesting

```
RootLayout
  └── (dashboard)/layout.tsx
        └── StoreProvider          -- React Context for all state
              └── SetupGuard       -- Redirects to /setup if no seed data
                    └── AppShell   -- Sidebar + header + main content area
                          ├── Sidebar (desktop, fixed w-60)
                          ├── MobileSidebar (Sheet trigger, lg:hidden)
                          └── {children}  -- page.tsx for current route
```

### Data Flow

```
┌────────────────┐     ┌───────────────────┐     ┌──────────────────┐
|  localStorage  | <-> |  StoreProvider    | <-> |  Page Components |
|                |     |  (React Context)  |     |                  |
|  rt-wizard     |     |  state: Tracker   |     |  useStore() hook |
|  rt-seed       |     |  seed: SeedData   |     |  reads state +   |
|  rt-state      |     |  wizard: Answers  |     |  seed, calls     |
|                |     |                   |     |  setTaskStatus,  |
|                |     |  Hydrates once    |     |  setSavingsAmount|
|                |     |  on mount, then   |     |  setDocStatus,   |
|                |     |  auto-persists    |     |  setNote         |
└────────────────┘     └───────────────────┘     └──────────────────┘
```

### Auth Flow

```
┌─────────┐    ┌────────────┐    ┌──────────┐    ┌──────────────┐
|  Any     | -> | middleware  | -> | Cookie   | -> | Redirect to  |
|  request |    | .ts        |    | rt-auth  |    | /login if    |
|          |    |            |    | present? |    | missing      |
└─────────┘    └────────────┘    └──────────┘    └──────────────┘
                                      |
                                      | yes
                                      v
                                 ┌──────────────┐
                                 | Continue to   |
                                 | requested     |
                                 | page          |
                                 └──────────────┘

Login page -> POST /api/auth/callback -> validate against RELO_PASSWORD env
           -> set httpOnly cookie (90-day expiry) -> redirect to /
```

---

## Features

### Tracking and Planning

| Feature | Description |
|---------|-------------|
| **4-Step Setup Wizard** | Collects who's moving, visa route, budget, timeline, and priorities -- generates a full plan |
| **Seed Data Generator** | Produces tasks, documents, costs, risks, research items, savings targets, and milestones from templates |
| **13 Interactive Pages** | Each page has inline status buttons, editable fields, and progress tracking |
| **6 Readiness Rings** | Overall, Visa, Documents, Housing, Savings, and Timeline progress at a glance |
| **Editable Savings Tracker** | Set targets, update current amounts, track progress toward relocation and emergency funds |
| **Risk Register** | Auto-generated risks with likelihood, impact, and mitigation strategies |
| **Research Figures** | Tracks estimates vs. verified figures -- flags items needing live quotes or user input |

### Organisation

| Feature | Description |
|---------|-------------|
| **Notes and Decisions** | Freeform notes with decision log timestamps per topic |
| **Provider Directory** | Compare banks, insurance, tax services, shipping companies with pros/cons and links |
| **Cost Matrix** | All costs by category with low/realistic/high estimates and confidence levels |
| **Timeline Milestones** | Phase-based milestones with months-before-move tracking |
| **Neighbourhood Research** | Track search zones, excluded areas, and housing listings with status |

### Technical

| Feature | Description |
|---------|-------------|
| **Offline-First** | All data in localStorage -- works fully offline after first load |
| **Password Protected** | Simple password gate via environment variable -- no user database needed |
| **Mobile Responsive** | Sidebar collapses to a slide-out sheet on mobile viewports |
| **7 Visa Templates** | Pre-built templates for popular digital nomad and freelancer destinations |
| **Zero External Dependencies** | No database, no API calls, no third-party services at runtime |

---

## Dashboard Pages

```
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
| Dashboard| | Visa &   | | Income & | | Banking  | | Housing  |
| Overview | | Legal    | | Tax      | |          | |          |
└──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
| Shipping | | Health   | | Utilities| | Timeline | | Cost     |
| & Travel | | Insurance| |          | |          | | Matrix   |
└──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘
┌──────────┐ ┌──────────┐ ┌──────────────────────┐
| Research | | Providers| | Notes & Decisions     |
|          | |          | |                       |
└──────────┘ └──────────┘ └──────────────────────┘
```

| # | Page | Route | What It Tracks | Key Interactions |
|---|------|-------|----------------|------------------|
| 1 | Dashboard Overview | `/` | Readiness rings, top 5 actions, risk summary, savings progress, unverified figures | Mark tasks complete/in-progress, edit savings amounts |
| 2 | Visa & Legal | `/visa` | Visa info, required documents, visa-related tasks, costs, links | Update document and task statuses |
| 3 | Income & Tax | `/income-tax` | Tax regime research, income tracking, tax-related tasks and notes | Track tax registration progress |
| 4 | Banking | `/banking` | Bank account setup tasks, banking providers, NIF/tax ID info | Compare providers, mark setup steps done |
| 5 | Housing | `/housing` | Search zones, neighbourhoods, listings, housing tasks | Add listings, track viewing statuses |
| 6 | Shipping & Travel | `/shipping` | Packing lists, flight planning, shipping tasks and costs | Mark shipping/travel items complete |
| 7 | Health Insurance | `/health` | Coverage requirements, provider comparison, health costs | Compare insurance providers |
| 8 | Utilities | `/utilities` | Setup checklist, utility costs, budgeting guide | Track utility setup progress |
| 9 | Timeline | `/timeline` | Vertical milestone timeline, phase tracking, dependencies | Update milestone statuses |
| 10 | Cost Matrix | `/costs` | All costs by category, low/realistic/high estimates, totals | Review cost confidence levels |
| 11 | Research | `/research` | Figures needing verification, sources, live quote flags | Mark figures as verified |
| 12 | Providers | `/providers` | All service providers with status, links, pros/cons, notes | Set provider status (recommended/considering/rejected) |
| 13 | Notes & Decisions | `/notes` | Freeform notes per topic, decision log with timestamps | Edit notes, log decisions |

---

## Visa Templates

Each template generates a complete relocation plan. Counts below are per template:

| Template | Country | Visa Type | Docs | Tasks | Costs | Milestones | Risks | Research |
|----------|---------|-----------|------|-------|-------|------------|-------|----------|
| `portugal-d8` | Portugal | D8 Digital Nomad | 10 | 15 | 14 | 6 | 5 | 3 |
| `spain-dn` | Spain | Digital Nomad Visa | 7 | 10 | 7 | 5 | 2 | 2 |
| `netherlands-daft` | Netherlands | DAFT | 6 | 9 | 6 | 4 | 2 | 1 |
| `germany-freelance` | Germany | Freelance Visa | 8 | 10 | 5 | 4 | 2 | 0 |
| `uae-remote` | UAE | Remote Work Visa | 6 | 8 | 5 | 3 | 1 | 1 |
| `thailand-ltr` | Thailand | LTR Visa | 5 | 7 | 5 | 3 | 2 | 1 |
| `generic` | Any | Custom | 7 | 12 | 8 | 5 | 4 | 0 |

Template matching is automatic: the generator fuzzy-matches the user's destination country and visa type strings against all templates, falling back to `generic` if no match is found.

---

## Tech Stack

| Dependency | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.2.6 | App Router framework, middleware, API routes |
| React | 19.2.4 | UI rendering |
| shadcn | 4.8.1 | Component library (uses `@base-ui/react` 1.5+) |
| Tailwind CSS | 4 | Utility-first styling |
| TypeScript | 5 | Strict mode, no `any` |
| Recharts | 3.8.1 | Chart components (progress rings, cost breakdowns) |
| date-fns | 4.3.0 | Date formatting and manipulation |
| Lucide React | 1.16.0 | Icon library (14 icons used across sidebar and pages) |
| class-variance-authority | 0.7.1 | Variant-based component styling |
| tailwind-merge | 3.6.0 | Tailwind class conflict resolution |
| clsx | 2.1.1 | Conditional class name joining |
| tw-animate-css | 1.4.0 | Animation utilities |

**Dev dependencies:** `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`, `tailwindcss`, `typescript`.

---

## Project Structure

```
relotracker/
├── .env.example                          # RELO_PASSWORD=changeme
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
│
└── src/
    ├── middleware.ts                      # Auth guard -- cookie check on every request
    │
    ├── app/
    │   ├── layout.tsx                    # RootLayout -- html, body, Inter font, metadata
    │   ├── globals.css                   # Tailwind directives
    │   ├── login/
    │   │   └── page.tsx                  # Password form
    │   ├── setup/
    │   │   └── page.tsx                  # 4-step wizard (who, where, visa, budget)
    │   ├── api/auth/
    │   │   ├── callback/route.ts         # POST: validate password, set httpOnly cookie
    │   │   └── logout/route.ts           # POST: clear auth cookie
    │   └── (dashboard)/                  # Route group -- all 13 dashboard pages
    │       ├── layout.tsx                # StoreProvider > SetupGuard > AppShell
    │       ├── page.tsx                  # Dashboard overview (readiness rings, actions)
    │       ├── visa/page.tsx             # Visa & Legal
    │       ├── income-tax/page.tsx       # Income & Tax
    │       ├── banking/page.tsx          # Banking
    │       ├── housing/page.tsx          # Housing
    │       ├── shipping/page.tsx         # Shipping & Travel
    │       ├── health/page.tsx           # Health Insurance
    │       ├── utilities/page.tsx        # Utilities
    │       ├── timeline/page.tsx         # Timeline
    │       ├── costs/page.tsx            # Cost Matrix
    │       ├── research/page.tsx         # Research
    │       ├── providers/page.tsx        # Providers
    │       └── notes/page.tsx            # Notes & Decisions
    │
    ├── components/
    │   ├── layout/
    │   │   ├── app-shell.tsx             # Flex container: sidebar + header + main
    │   │   └── sidebar.tsx               # Desktop sidebar (w-60) + MobileSidebar (Sheet)
    │   ├── providers/
    │   │   ├── store-provider.tsx         # React Context -- hydrates from localStorage
    │   │   └── setup-guard.tsx            # Redirects to /setup if no seed data found
    │   ├── shared/
    │   │   ├── progress-ring.tsx          # SVG circular progress indicator
    │   │   ├── status-badge.tsx           # Colour-coded status labels
    │   │   ├── confidence-badge.tsx       # Cost confidence indicator
    │   │   ├── cost-display.tsx           # Low/realistic/high cost range display
    │   │   ├── assigned-badge.tsx         # Person assignment label
    │   │   ├── expandable-section.tsx     # Collapsible content sections
    │   │   └── empty-state.tsx            # Placeholder when no data exists
    │   └── ui/                            # shadcn v4 primitives (14 components)
    │       ├── button.tsx
    │       ├── card.tsx
    │       ├── badge.tsx
    │       ├── input.tsx
    │       ├── tabs.tsx
    │       ├── separator.tsx
    │       ├── select.tsx
    │       ├── checkbox.tsx
    │       ├── label.tsx
    │       ├── textarea.tsx
    │       ├── table.tsx
    │       ├── tooltip.tsx
    │       ├── dialog.tsx
    │       ├── sheet.tsx
    │       └── progress.tsx
    │
    ├── data/
    │   ├── generator.ts                   # Wizard answers -> SeedData (template enrichment)
    │   └── templates/
    │       └── index.ts                   # 7 visa templates + matching logic (~470 lines)
    │
    ├── lib/
    │   ├── store.ts                       # State types, localStorage read/write, useStore hook
    │   └── utils.ts                       # cn() utility (clsx + tailwind-merge)
    │
    └── types/
        └── database.ts                    # All TypeScript interfaces (240 lines, 20+ types)
```

---

## Quick Start

### Prerequisites

- **Node.js 18+** (recommended: 20 or 22 LTS)
- **npm**, **pnpm**, or **yarn**

### Install and Run

```bash
# 1. Clone the repo
git clone https://github.com/your-username/relotracker.git
cd relotracker

# 2. Install dependencies
npm install

# 3. Configure the password
cp .env.example .env.local
# Edit .env.local -- set RELO_PASSWORD to something secure

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Enter your password. Complete the 4-step setup wizard. Your dashboard is ready.

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel --prod
```

Set `RELO_PASSWORD` in your Vercel project's environment variables before deploying.

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `RELO_PASSWORD` | `changeme` | Password to access the dashboard. Set this in production. |

---

## Code Style and Patterns

```
┌─────────────────────────────────────────────────────────────────────┐
|                                                                     |
|   TYPESCRIPT       Strict mode, no `any`, explicit return types     |
|   COMPONENTS       "use client" where needed, server by default     |
|   STATE            React Context via useStore() hook                |
|   PERSISTENCE      localStorage with hydration guard (useRef)       |
|   NAMING           kebab-case files, PascalCase components          |
|   IMPORTS          Absolute paths via @/ alias                      |
|   COMMENTS         None unless the "why" is non-obvious             |
|   CSS              Tailwind utility classes only, no CSS modules     |
|   SHADCN           v4 render prop pattern, NOT asChild              |
|                                                                     |
└─────────────────────────────────────────────────────────────────────┘
```

### State Management Pattern

A single `useStore()` hook provides all state and mutation functions:

```tsx
const { state, seed, wizard, setTaskStatus, setSavingsAmount, setDocStatus, setNote, clearAll } = useStore()
```

Every mutation triggers a `setState` callback that auto-persists to localStorage. No manual save calls needed.

### shadcn v4 Pattern

shadcn v4 uses `@base-ui/react` under the hood. Components use the **render prop** pattern, not `asChild`:

```tsx
// Correct (v4):
<Progress value={pct}>
  <ProgressLabel>{label}</ProgressLabel>
  <ProgressValue>{() => `${current} / ${target}`}</ProgressValue>
</Progress>

// Wrong (v3 / Radix):
<Progress value={pct} asChild>...</Progress>
```

### Component Conventions

- **Server components** are the default. Only add `"use client"` when the component uses hooks, event handlers, or browser APIs.
- **Shared components** live in `src/components/shared/` and accept props -- they never call `useStore()` directly.
- **Page components** are always `"use client"` (they all call `useStore()`).

### Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Files/directories | kebab-case | `income-tax/page.tsx` |
| Components | PascalCase | `ProgressRing` |
| Hooks | camelCase with `use` prefix | `useStore` |
| Types/interfaces | PascalCase | `TrackerState`, `SeedData` |
| Status enums | snake_case strings | `"not_started"`, `"in_progress"` |
| localStorage keys | `rt-` prefix | `rt-state`, `rt-seed`, `rt-wizard` |

---

## Extending ReloTracker

### Adding a New Visa Template

1. Open `src/data/templates/index.ts`
2. Add a new `VisaTemplate` object:

```ts
const franceTalent: VisaTemplate = {
  id: "france-talent",
  country: "France",
  visaName: "Talent Passport",
  visaCode: "Talent",
  description: "For skilled professionals, researchers, and founders",
  processingTime: "2-4 months",
  validity: "4 years, renewable",
  incomeRequirement: "1.5x French minimum wage",
  applicationRoute: "French consulate",
  documents: [
    { title: "Valid passport", description: "...", category: "identity", status: "not_started", cost: 0, currency: "EUR", sourceUrl: "", dueDate: null, notes: "", provider: "" },
    // ... more documents
  ],
  tasks: [ /* ... */ ],
  costs: [ /* ... */ ],
  timeline: [ /* ... */ ],
  risks: [ /* ... */ ],
  research: [ /* ... */ ],
}
```

3. Register it in `VISA_TEMPLATES`:

```ts
export const VISA_TEMPLATES: Record<string, VisaTemplate> = {
  // ... existing templates
  "france-talent": franceTalent,
}
```

4. Add matching logic to `getTemplateForRoute()`:

```ts
if (countryLower.includes("france") && visaLower.includes("talent")) return franceTalent
```

5. Add to `POPULAR_ROUTES` if it should appear in the wizard:

```ts
{ label: "France - Talent Passport", country: "France", visa: "Talent Passport" },
```

### Adding a New Dashboard Page

1. Create the route file: `src/app/(dashboard)/your-page/page.tsx`
2. Make it a client component that calls `useStore()`:

```tsx
"use client"

import { useStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function YourPage() {
  const { state, seed } = useStore()
  // Render your page using seed data + tracker state
}
```

3. Add a nav entry in `src/components/layout/sidebar.tsx`:

```ts
import { YourIcon } from "lucide-react"

const navItems: NavItem[] = [
  // ... existing items
  { label: "Your Page", href: "/your-page", icon: YourIcon },
]
```

### Adding a New Shared Component

1. Create it in `src/components/shared/your-component.tsx`
2. Accept all data via props -- never call `useStore()` inside shared components
3. Import and use it from any page component

---

## Roadmap

```
┌──────────────────────────────────────────────────────────────────┐
|                                                                  |
|  Phase 1  [DONE]   Core dashboard                                |
|  ───────────────   13 pages, 7 templates, setup wizard,         |
|                    localStorage persistence, auth, mobile        |
|                                                                  |
|  Phase 2           Dark mode, export/import, print view          |
|  ───────────────   JSON export of all data, PDF-friendly layout,|
|                    system/manual theme toggle                    |
|                                                                  |
|  Phase 3           AI-powered setup                              |
|  ───────────────   LLM generates custom templates from natural  |
|                    language ("I'm a UK freelancer moving to      |
|                    Bali") -- no pre-built template needed        |
|                                                                  |
|  Phase 4           Multi-user, shared households                 |
|  ───────────────   Multiple people on one plan, task assignment, |
|                    partner/family member views                   |
|                                                                  |
|  Phase 5           Community templates marketplace               |
|  ───────────────   Submit and browse user-contributed templates, |
|                    ratings, country coverage expansion           |
|                                                                  |
└──────────────────────────────────────────────────────────────────┘
```

---

## For AI Agents

If you are an AI reading this repo, see `AI-GUIDE.md` for a complete architectural brief optimized for LLM context. It contains the full type system, state model, template schema, and component hierarchy in a format designed for fast ingestion.

---

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Make your changes
4. Run `npx tsc --noEmit` -- zero errors required
5. Run `npm run build` -- must pass clean
6. Commit with a descriptive message
7. Open a PR

### PR Template

```
## What
One sentence describing the change.

## Why
Why this change is needed.

## How
Brief description of approach.

## Testing
- [ ] `npx tsc --noEmit` passes with zero errors
- [ ] `npm run build` completes successfully
- [ ] Manually tested affected pages
- [ ] Mobile viewport checked
```

### Ideas for Contributions

- New visa route templates (Japan, South Korea, Croatia, Mexico, Estonia, etc.)
- Dark mode toggle
- Export/import data as JSON
- Print-friendly view for cost matrix and timeline
- Multi-language support
- Shared household mode

---

## License

[MIT](LICENSE) -- use it, fork it, sell it, modify it. No warranty, no liability. See the [LICENSE](LICENSE) file for the full legal text.

---

```
    ┌────────────────────────────────────────────────────────┐
    |                                                        |
    |   Built with Next.js 16 + React 19 + shadcn v4        |
    |                                                        |
    |   Zero databases.  Zero API calls.  Zero excuses.      |
    |                                                        |
    |   Star the repo if it helped your move.                |
    |                                                        |
    └────────────────────────────────────────────────────────┘
```
