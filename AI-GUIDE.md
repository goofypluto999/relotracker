# AI-GUIDE.md -- ReloTracker Master Prompt

This file is the single source of truth for any AI agent working on ReloTracker.
Read this instead of reading 51 source files. Everything you need is here.

---

## 1. Project Identity

**ReloTracker** is a personal international relocation dashboard built as a
static-data Next.js app. Users complete a 4-step wizard describing their move
(destination, visa route, budget, priorities), and the app generates a full
relocation plan -- tasks, costs, documents, timeline, risks, savings targets --
stored entirely in the browser via localStorage. There is no database, no API
calls to external services, and no server-side state.

51 source files, ~6,200 lines TypeScript, zero databases.

### Tech Stack (exact versions from package.json)

| Layer          | Package / Version                                |
|----------------|--------------------------------------------------|
| Framework      | Next.js 16.2.6 (App Router)                      |
| React          | 19.2.4                                           |
| UI primitives  | @base-ui/react 1.5.0 (NOT Radix -- see Gotchas) |
| UI scaffolding | shadcn 4.8.1 (v4 -- render prop pattern)         |
| Styling        | Tailwind CSS 4, tw-animate-css 1.4.0             |
| Class utils    | clsx 2.1.1, tailwind-merge 3.6.0, cva 0.7.1     |
| Icons          | lucide-react 1.16.0                              |
| Charts         | recharts 3.8.1                                   |
| Date utils     | date-fns 4.3.0                                   |
| TypeScript     | 5.x                                              |
| Build          | @tailwindcss/postcss 4                           |

---

## 2. Architecture Overview

```
[Browser] --> [Next.js Middleware] --> [Auth Check] --> [App Router]
                                                          |
                                            [Route Group: (dashboard)]
                                                          |
                                      [DashboardLayout: StoreProvider > SetupGuard > AppShell]
                                                          |
                                                [13 Page Components]
                                                          |
                                                [useStore() hook]
                                                          |
                                                [localStorage]
```

### Request lifecycle

1. Every request hits `src/middleware.ts`. It checks the `rt-auth` cookie.
   - Not authenticated and not on `/login` --> redirect to `/login`.
   - Authenticated and on `/login` --> redirect to `/`.
   - Otherwise --> pass through.
2. The root layout (`src/app/layout.tsx`) applies the Inter font and base HTML.
3. For dashboard routes, `src/app/(dashboard)/layout.tsx` wraps children in
   `StoreProvider > SetupGuard > AppShell`.
4. `SetupGuard` checks `hasCompletedSetup()` (both `rt-wizard` and `rt-seed`
   keys exist in localStorage). If not, redirects to `/setup`.
5. `AppShell` renders the sidebar + header + main content area.
6. Each page calls `useStore()` to read seed data and mutable state.

---

## 3. Data Model (Full Type Reference)

All types live in `src/types/database.ts`.

### Enum / Union Types

| Type             | Values                                                                                     |
|------------------|--------------------------------------------------------------------------------------------|
| TaskStatus       | `not_started`, `in_progress`, `completed`, `blocked`, `deferred`                           |
| CostConfidence   | `verified`, `estimate`, `needs_live_quote`, `needs_official_confirmation`, `user_input_required` |
| CostType         | `per_person`, `household_total`, `household_monthly`, `one_off`, `annual`                  |
| Priority         | `critical`, `high`, `medium`, `low`                                                        |
| RiskLevel        | `high`, `medium`, `low`                                                                    |
| ProviderStatus   | `recommended`, `considering`, `rejected`, `active`, `not_started`                          |
| DocumentStatus   | `not_started`, `in_progress`, `submitted`, `received`, `expired`                           |
| HousingStatus    | `shortlisted`, `contacted`, `viewing_booked`, `viewed`, `applied`, `rejected`, `secured`   |
| MovingWith       | `solo`, `partner`, `family`                                                                |
| EmploymentType   | `employed_remote`, `freelancer`, `job_seeker`, `retired`, `student`                        |
| AssignedTo       | `string` (person's name)                                                                   |

### Core Interfaces

**Task** -- A discrete action item in the relocation plan.
Fields: `id`, `title`, `description`, `category` (e.g. "visa", "housing"),
`section` (e.g. "preparation", "post_arrival"), `status: TaskStatus`,
`assignedTo`, `priority: Priority`, `dueDate: string | null`, `completed: boolean`,
`notes`, `sourceUrl`, `createdAt`, `updatedAt`.

**Cost** -- An estimated expense line item.
Fields: `id`, `title`, `description`, `category`, `section`, `costType: CostType`,
`currency`, `lowEstimate`, `realisticEstimate`, `highEstimate`,
`confidence: CostConfidence`, `sourceUrl`, `lastChecked`, `assignedTo`, `notes`.

**Provider** -- A recommended service provider.
Fields: `id`, `name`, `category` (e.g. "banking", "insurance", "tax"),
`whatTheyDo`, `price`, `bestUse`, `weakness`, `link`, `status: ProviderStatus`,
`recommended: boolean`, `notes`, `lastChecked`.

**Document** -- A required document for the visa/move.
Fields: `id`, `title`, `description`, `category`, `assignedTo`,
`status: DocumentStatus`, `cost`, `currency`, `sourceUrl`, `dueDate: string | null`,
`notes`, `provider`.

**Neighbourhood** -- A potential living area.
Fields: `id`, `name`, `estimatedRent`, `safetyRating`, `transport`,
`fibreAvailable`, `gymAccess`, `cafeScene`, `supermarkets`, `nightSafety`,
`pros: string[]`, `cons: string[]`, `recommended`, `notes`.

**TimelineMilestone** -- A phase in the relocation timeline.
Fields: `id`, `title`, `phase` (e.g. "Phase 1"), `monthsBefore: number`,
`tasks: string[]`, `costs: string[]`, `owner`, `status: TaskStatus`,
`riskLevel: RiskLevel`, `notes`, `links: string[]`.

**Risk** -- A potential problem that could derail the move.
Fields: `id`, `title`, `description`, `category`, `likelihood: RiskLevel`,
`impact: RiskLevel`, `mitigation`, `status` ("open" | "mitigated" | "accepted" | "closed"),
`owner`, `notes`.

**Decision** -- A recorded decision with rationale.
Fields: `id`, `title`, `date`, `reason`, `source`, `confidence: CostConfidence`,
`impact`, `revisitDate: string | null`, `notes`.

**ResearchItem** -- A data point that may need verification.
Fields: `id`, `title`, `section`, `figureValue`, `confidence: CostConfidence`,
`source`, `sourceUrl`, `lastChecked`, `needsLiveQuote`, `needsUserInput`, `notes`.

**SavingsTarget** -- A savings goal with progress tracking.
Fields: `id`, `title`, `targetAmount`, `currentAmount`, `currency`, `deadline`, `notes`.

**SearchZone** -- A housing search area.
Fields: `id`, `name`, `searchPlatformName`, `priority` ("primary" | "secondary"),
`transport`, `whyIncluded`.

**HousingListing** -- A specific rental property being tracked.
Fields: `id`, `title`, `neighbourhood`, `address`, `url`, `rent`, `sqMetres`,
`typology`, `floor`, `furnished`, `hasLift`, `hasAC`, `hasBalcony`,
`equippedKitchen`, `builtYear: number | null`, `ownerType` ("private" | "agency"),
`ownerName`, `listingRef`, `pros: string[]`, `cons: string[]`,
`status: HousingStatus`, `notes`, `addedDate`.

**ExcludedZone** -- An area explicitly excluded from search.
Fields: `name`, `reason`.

### Wizard Types

**WizardAnswers** -- All user inputs from the 4-step setup wizard.
Fields: `people: string[]`, `movingWith: MovingWith`, `currentCountry`,
`currentCity`, `destinationCountry`, `destinationCity`, `visaType`,
`nationalities: string[]`, `employmentType: EmploymentType`,
`estimatedMonthlyIncome`, `incomeCurrency`, `targetRentBudget`,
`budgetCurrency`, `savingsAvailable`, `targetMoveDate`, `priorities: string[]`.

### Seed Data Bundle

**SeedData** -- The complete generated relocation plan (immutable after creation).
Fields: `tasks: Task[]`, `costs: Cost[]`, `providers: Provider[]`,
`documents: Document[]`, `neighbourhoods: Neighbourhood[]`,
`timeline: TimelineMilestone[]`, `risks: Risk[]`, `decisions: Decision[]`,
`research: ResearchItem[]`, `savingsTargets: SavingsTarget[]`,
`searchZones: SearchZone[]`, `excludedZones: ExcludedZone[]`,
`housingListings: HousingListing[]`.

---

## 4. State Management

### Three localStorage keys

| Key          | Contains         | Mutability                                    |
|--------------|------------------|-----------------------------------------------|
| `rt-state`   | TrackerState     | Mutable -- user progress, updated on every interaction |
| `rt-wizard`  | WizardAnswers    | Immutable after wizard completion              |
| `rt-seed`    | SeedData         | Immutable after generation                     |

### TrackerState shape (src/lib/store.ts)

```ts
interface TrackerState {
  taskStatus: Record<string, { completed: boolean; status: string }>
  savingsAmounts: Record<string, number>
  docStatus: Record<string, string>
  notes: Record<string, string>
  lastUpdated: string
}
```

This is the ONLY mutable data. Keys in each record are entity IDs from SeedData.

### StoreProvider (src/components/providers/store-provider.tsx)

- Wraps the entire dashboard route group.
- On mount, hydrates from localStorage via `loadFromStorage()`, `loadSeedData()`,
  `loadWizardAnswers()`.
- Uses a `hydrated` ref to prevent double-hydration.
- Persists `TrackerState` back to localStorage on every state change via useEffect.
- Provides the StoreContext with all state + action methods.

### useStore() hook

Returns `StoreContextValue`:

```ts
{
  state: TrackerState         // current mutable state
  seed: SeedData | null       // generated plan (null before setup)
  wizard: WizardAnswers | null // wizard inputs (null before setup)
  setTaskStatus(id, completed, status)  // update a task's status
  setSavingsAmount(id, amount)          // update a savings target's current amount
  setDocStatus(id, status)              // update a document's status
  setNote(id, note)                     // set a note on any entity
  clearAll()                            // reset TrackerState to defaults
}
```

Every setter is wrapped in `React.useCallback` for referential stability.
The context value is wrapped in `React.useMemo`.

---

## 5. Template System

### VisaTemplate interface (src/data/templates/index.ts)

```ts
interface VisaTemplate {
  id: string                // e.g. "portugal-d8"
  country: string           // e.g. "Portugal"
  visaName: string          // e.g. "D8 Digital Nomad Visa"
  visaCode: string          // e.g. "D8"
  description: string
  processingTime: string    // e.g. "4-8 weeks"
  validity: string          // e.g. "4 months initial, then convert"
  incomeRequirement: string // e.g. "4x Portuguese minimum wage (~EUR 3,680/month)"
  applicationRoute: string  // e.g. "VFS Global or Portuguese consulate"
  documents: Omit<Document, "id" | "assignedTo">[]
  tasks: Omit<Task, "id" | "assignedTo" | "createdAt" | "updatedAt">[]
  costs: Omit<Cost, "id" | "assignedTo">[]
  timeline: Omit<TimelineMilestone, "id" | "owner">[]
  risks: Omit<Risk, "id" | "owner">[]
  research: Omit<ResearchItem, "id">[]
}
```

Templates contain everything EXCEPT auto-generated fields (IDs, assignedTo,
timestamps). The generator fills those in.

### Available templates

| Template ID         | Country     | Visa Name                              |
|---------------------|-------------|----------------------------------------|
| `portugal-d8`       | Portugal    | D8 Digital Nomad Visa                  |
| `spain-dn`          | Spain       | Digital Nomad Visa                     |
| `netherlands-daft`  | Netherlands | DAFT (Dutch-American Friendship Treaty)|
| `germany-freelance` | Germany     | Freelance Visa (Freiberufler)          |
| `uae-remote`        | UAE         | Remote Work Visa                       |
| `thailand-ltr`      | Thailand    | Long-Term Resident Visa                |
| `generic`           | Unknown     | General Relocation (fallback)          |

### getTemplateForRoute(country, visaType)

Two-pass fuzzy matching:
1. First pass: match country + visa type keywords (e.g. "portugal" + "d8" or "nomad").
2. Second pass: match country only (e.g. any "portugal" input returns portugalD8).
3. Fallback: returns the `generic` template.

All matching is case-insensitive via `.toLowerCase().includes()`.

### POPULAR_ROUTES array

Used by the wizard to show clickable route badges:

```ts
[
  { label: "Portugal - D8 Digital Nomad", country: "Portugal", visa: "D8 Digital Nomad" },
  { label: "Spain - Digital Nomad Visa", country: "Spain", visa: "Digital Nomad" },
  { label: "Netherlands - DAFT", country: "Netherlands", visa: "DAFT" },
  { label: "Germany - Freelance Visa", country: "Germany", visa: "Freelance" },
  { label: "UAE - Remote Work Visa", country: "UAE", visa: "Remote Work" },
  { label: "Thailand - LTR Visa", country: "Thailand", visa: "LTR" },
  { label: "Other / I'll fill in details", country: "", visa: "" },
]
```

### generateSeedData(answers) -- src/data/generator.ts

1. Calls `getTemplateForRoute(answers.destinationCountry, answers.visaType)`.
2. Maps each template array (tasks, costs, documents, timeline, risks, research),
   injecting auto-generated `id` (via `uid()` counter), `assignedTo` (primary person),
   and timestamps.
3. Generates default providers (Wise, SafetyWing, Cigna, Revolut; plus Xolo if
   freelancer).
4. Generates 2 savings targets:
   - "Relocation Fund" = sum of one-off/per-person costs + 3 months of monthly costs.
   - "Emergency Fund" = 3 months of monthly costs.
5. Creates 2 default decisions ("Relocate to X" and "Visa route: Y").
6. Returns empty arrays for neighbourhoods, searchZones, excludedZones,
   housingListings (user adds these manually).

### How to add a new template

1. Define a `const myTemplate: VisaTemplate = { ... }` in
   `src/data/templates/index.ts` following the existing pattern.
2. Add it to the `VISA_TEMPLATES` record:
   `"my-key": myTemplate,`
3. Add matching rules in `getTemplateForRoute()` -- both the country+visa pass
   and the country-only fallback pass.
4. Add an entry to `POPULAR_ROUTES` if it should appear in the wizard.
5. Run `npx tsc --noEmit` to verify.

---

## 6. Auth Flow

### Components

| File                                   | Role                                       |
|----------------------------------------|--------------------------------------------|
| `src/middleware.ts`                     | Checks `rt-auth` cookie on every request   |
| `src/app/login/page.tsx`               | Password form UI                           |
| `src/app/api/auth/callback/route.ts`   | POST handler: validates password, sets cookie |
| `src/app/api/auth/logout/route.ts`     | POST handler: clears cookie                |

### Flow

1. User visits any page.
2. Middleware reads `req.cookies.get("rt-auth")`. If value is not `"authenticated"`,
   redirects to `/login` (except if already on `/login`).
3. Login page POSTs `{ password }` to `/api/auth/callback`.
4. API route compares against `process.env.RELO_PASSWORD` (default: `"changeme"`).
5. On match: sets `rt-auth` cookie -- httpOnly, secure in production, sameSite "lax",
   maxAge 90 days.
6. On mismatch: returns 401.
7. Logout: POST to `/api/auth/logout` sets the cookie with maxAge 0.

Middleware matcher excludes `_next/static`, `_next/image`, `favicon.ico`, and `api` routes.

---

## 7. Page Patterns

Every page under `src/app/(dashboard)/` follows the same pattern:

```tsx
"use client"

import { useMemo } from "react"
import { useStore } from "@/lib/store"
import { EmptyState } from "@/components/shared/empty-state"
// ... other imports

export default function SomePage() {
  const { state, seed, wizard, setTaskStatus, setDocStatus, setNote } = useStore()

  // Destructure seed arrays with fallback
  const tasks = seed?.tasks ?? []
  const costs = seed?.costs ?? []

  // Derive filtered/computed data with useMemo
  const relevantItems = useMemo(() => {
    return tasks.filter(t => t.category === "something")
  }, [tasks])

  // Early return if no seed data
  if (!seed) {
    return <EmptyState title="No data" description="Complete setup first." />
  }

  // Render with inline action handlers
  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <h1 className="text-xl font-bold">Page Title</h1>
      {/* ... cards, tables, expandable sections ... */}
    </div>
  )
}
```

Key patterns:
- ALL pages are `"use client"` (they use useStore which is a React context hook).
- Effective status: `const effStatus = state.docStatus[doc.id] ?? doc.status` --
  user overrides take precedence over seed defaults.
- Status buttons call `setTaskStatus(id, true, "completed")` or similar inline.
- Notes use textarea + `setNote(id, value)`.
- Pages use `useMemo` for any derived/filtered data.

### 13 Dashboard Pages

| Route            | File                                          | What it shows                              |
|------------------|-----------------------------------------------|--------------------------------------------|
| `/`              | `(dashboard)/page.tsx`                        | Readiness rings, next 5 actions, risks, savings, unverified research |
| `/visa`          | `(dashboard)/visa/page.tsx`                   | Visa overview, document checklist, visa costs, links |
| `/income-tax`    | `(dashboard)/income-tax/page.tsx`             | Tax-related tasks and research             |
| `/banking`       | `(dashboard)/banking/page.tsx`                | Banking providers and tasks                |
| `/housing`       | `(dashboard)/housing/page.tsx`                | Neighbourhoods, search zones, listings     |
| `/shipping`      | `(dashboard)/shipping/page.tsx`               | Shipping and travel tasks/costs            |
| `/health`        | `(dashboard)/health/page.tsx`                 | Health insurance providers and tasks       |
| `/utilities`     | `(dashboard)/utilities/page.tsx`              | Utilities setup tasks                      |
| `/timeline`      | `(dashboard)/timeline/page.tsx`               | Timeline milestones by phase               |
| `/costs`         | `(dashboard)/costs/page.tsx`                  | Full cost matrix with totals               |
| `/research`      | `(dashboard)/research/page.tsx`               | Research items and confidence levels       |
| `/providers`     | `(dashboard)/providers/page.tsx`              | All service providers                      |
| `/notes`         | `(dashboard)/notes/page.tsx`                  | Notes and decisions log                    |

---

## 8. Component Library

### Shared Components (src/components/shared/)

**ExpandableSection** -- `expandable-section.tsx`
Accordion-style collapsible section with chevron animation.
Props: `summary: ReactNode`, `children: ReactNode`, `defaultOpen?: boolean`,
`className?`, `summaryClassName?`, `contentClassName?`.
Uses CSS grid `grid-rows-[1fr]`/`grid-rows-[0fr]` for smooth animation.

**ProgressRing** -- `progress-ring.tsx`
SVG circular progress indicator.
Props: `value: number` (0-100), `size?: number` (default 80),
`strokeWidth?: number` (default 6), `label?: string`.
Used on the dashboard for readiness percentages.

**StatusBadge** -- `status-badge.tsx`
Renders a Badge with colour based on status string.
Props: `status: string`.
Maps all TaskStatus, DocumentStatus, HousingStatus, and Risk status values to
badge variants (default/secondary/destructive/outline).

**ConfidenceBadge** -- `confidence-badge.tsx`
Renders a Badge showing data confidence level.
Props: `confidence: CostConfidence`.
"verified" = secondary, "estimate" = outline, "needs_*" = destructive.

**CostDisplay** -- `cost-display.tsx`
Renders a formatted cost with optional range and cost type suffix.
Props: `low`, `realistic`, `high`, `currency`, `costType?: CostType`,
`showRange?: boolean`.
Shows either `EUR 1,200/month` (realistic) or `EUR 800 - EUR 1,800/month` (range).

**AssignedBadge** -- `assigned-badge.tsx`
Simple outline badge showing who is assigned.
Props: `assignedTo: string`.

**EmptyState** -- `empty-state.tsx`
Centered placeholder when a page has no data.
Props: `icon?: ComponentType` (default Inbox), `title: string`,
`description?: string`, `children?: ReactNode`, `className?`.

### Layout Components (src/components/layout/)

**Sidebar** -- `sidebar.tsx`
Desktop sidebar (hidden below `lg`). Fixed position, 60px wide (`lg:w-60`).
Contains `NavLinks` component that renders 13 nav items with active state detection.
Exports: `Sidebar`, `MobileSidebar`, `NavItem` type, `navItems` array.

**MobileSidebar** -- `sidebar.tsx`
Sheet-based slide-out nav for mobile. Uses `SheetTrigger` with render prop pattern.

**AppShell** -- `app-shell.tsx`
Top-level layout: Sidebar + header bar + main content area.
Header is sticky with backdrop blur. Content area has responsive padding.

### Providers (src/components/providers/)

**StoreProvider** -- `store-provider.tsx`
React context provider for all app state. See Section 4.

**SetupGuard** -- `setup-guard.tsx`
Client component that checks `hasCompletedSetup()` and redirects to `/setup` if
wizard/seed data is missing. Renders null until check completes to avoid flash.

### UI Primitives (src/components/ui/)

All from shadcn v4, built on @base-ui/react (NOT Radix):

| Component   | File           | Notes                                                    |
|-------------|----------------|----------------------------------------------------------|
| Button      | `button.tsx`   | Variants: default, secondary, destructive, outline, ghost, link. Sizes: default, sm, xs, lg, icon. |
| Card        | `card.tsx`     | Exports: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter. |
| Badge       | `badge.tsx`    | Variants: default, secondary, destructive, outline.      |
| Input       | `input.tsx`    | Standard text input with consistent styling.             |
| Label       | `label.tsx`    | Form label component.                                    |
| Textarea    | `textarea.tsx` | Multi-line text input.                                   |
| Select      | `select.tsx`   | Dropdown select with render prop pattern.                |
| Checkbox    | `checkbox.tsx` | Checkbox input.                                          |
| Tabs        | `tabs.tsx`     | Exports: Tabs, TabsList, TabsTrigger, TabsContent.       |
| Table       | `table.tsx`    | Exports: Table, TableBody, TableCell, TableHead, TableHeader, TableRow. |
| Separator   | `separator.tsx`| Horizontal or vertical divider.                          |
| Tooltip     | `tooltip.tsx`  | Hover tooltip.                                           |
| Dialog      | `dialog.tsx`   | Modal dialog.                                            |
| Sheet       | `sheet.tsx`    | Slide-in panel (used for mobile nav).                    |
| Progress    | `progress.tsx` | Progress bar. Exports: Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue. |

---

## 9. File-by-File Reference

### Types
- `src/types/database.ts` -- All interfaces and union types. No runtime code.

### State
- `src/lib/store.ts` -- TrackerState interface, localStorage helpers (load/save for state, wizard, seed), StoreContext, useStore hook.
- `src/lib/utils.ts` -- `cn()` utility (clsx + tailwind-merge).

### Data
- `src/data/templates/index.ts` -- VisaTemplate interface, 7 template objects, `getTemplateForRoute()`, `POPULAR_ROUTES`, `VISA_TEMPLATES` record.
- `src/data/generator.ts` -- `generateSeedData(answers)`, `generateDefaultProviders()`, `generateSavingsTargets()`, `uid()` helper.

### Auth
- `src/middleware.ts` -- Next.js middleware: cookie check, redirect logic. Exports `config.matcher`.
- `src/app/api/auth/callback/route.ts` -- POST: validate password, set cookie.
- `src/app/api/auth/logout/route.ts` -- POST: clear cookie.
- `src/app/login/page.tsx` -- Login form UI.

### App Shell
- `src/app/layout.tsx` -- Root layout: Inter font, metadata, html/body tags.
- `src/app/(dashboard)/layout.tsx` -- Dashboard layout: StoreProvider > SetupGuard > AppShell.
- `src/components/layout/app-shell.tsx` -- Sidebar + header + main wrapper.
- `src/components/layout/sidebar.tsx` -- Desktop and mobile navigation, navItems array.
- `src/components/providers/store-provider.tsx` -- StoreContext.Provider with hydration logic.
- `src/components/providers/setup-guard.tsx` -- Redirect to /setup if wizard incomplete.

### Setup
- `src/app/setup/page.tsx` -- 4-step wizard: Who's moving, Visa & Legal, Budget & Timeline, Priorities. Calls `generateSeedData()` on finish.

### Dashboard Pages (all under src/app/(dashboard)/)
- `page.tsx` -- Main dashboard with readiness rings, next actions, risks, savings, research review.
- `visa/page.tsx` -- Visa overview, document checklist (expandable with status buttons), cost breakdown, links tab.
- `income-tax/page.tsx` -- Tax tasks and research.
- `banking/page.tsx` -- Banking providers and tasks.
- `housing/page.tsx` -- Neighbourhoods, search zones, listings.
- `shipping/page.tsx` -- Shipping and travel logistics.
- `health/page.tsx` -- Health insurance.
- `utilities/page.tsx` -- Utilities setup.
- `timeline/page.tsx` -- Timeline milestones.
- `costs/page.tsx` -- Full cost matrix.
- `research/page.tsx` -- Research items.
- `providers/page.tsx` -- All providers.
- `notes/page.tsx` -- Notes and decisions.

### Shared Components (src/components/shared/)
- `expandable-section.tsx` -- Collapsible accordion.
- `progress-ring.tsx` -- SVG circular progress.
- `status-badge.tsx` -- Coloured status badge.
- `confidence-badge.tsx` -- Cost confidence badge.
- `cost-display.tsx` -- Formatted cost with range and type suffix.
- `assigned-badge.tsx` -- Person assignment badge.
- `empty-state.tsx` -- Empty placeholder UI.

### UI Primitives (src/components/ui/)
- `button.tsx`, `card.tsx`, `badge.tsx`, `input.tsx`, `label.tsx`, `textarea.tsx`, `select.tsx`, `checkbox.tsx`, `tabs.tsx`, `table.tsx`, `separator.tsx`, `tooltip.tsx`, `dialog.tsx`, `sheet.tsx`, `progress.tsx`.

---

## 10. Common Tasks (How-To Guide for AI)

### Add a new visa template for [Country]

1. Open `src/data/templates/index.ts`.
2. Create a new `const` following the `VisaTemplate` interface. Include all
   arrays: documents, tasks, costs, timeline, risks, research.
3. Add to `VISA_TEMPLATES` record.
4. Add matching rules in `getTemplateForRoute()`:
   - First pass (country + visa keywords).
   - Second pass (country-only fallback).
5. Add to `POPULAR_ROUTES` if desired.
6. Run `npx tsc --noEmit`.

### Add a new dashboard page

1. Create `src/app/(dashboard)/my-page/page.tsx`.
2. Use `"use client"` directive.
3. Import and call `useStore()`.
4. Follow the standard page pattern (Section 7).
5. Add a nav entry in `src/components/layout/sidebar.tsx`:
   ```ts
   { label: "My Page", href: "/my-page", icon: SomeIcon },
   ```
6. Run `npx tsc --noEmit`.

### Add a new shared component

1. Create `src/components/shared/my-component.tsx`.
2. Export a named function component (not default export).
3. Accept typed props. Use `cn()` from `@/lib/utils` for class merging.
4. Import in pages as needed.
5. Run `npx tsc --noEmit`.

### Add a new field to the wizard

1. Add the field to `WizardAnswers` in `src/types/database.ts`.
2. Add state + input UI in the appropriate step of `src/app/setup/page.tsx`.
3. Include the field in the `answers` object built in `handleFinish()`.
4. If the field affects seed generation, update `src/data/generator.ts`.
5. Run `npx tsc --noEmit`.

### Add a new data type to SeedData

1. Define the interface in `src/types/database.ts`.
2. Add the array to `SeedData` interface.
3. Add generation logic in `src/data/generator.ts` (populate the array).
4. If templates should provide initial data, add to `VisaTemplate` interface and
   each template object.
5. Pages that display the new data should destructure it from `seed`.
6. If users can modify status/progress, add a new record to `TrackerState` and a
   new setter to `StoreContextValue`, `StoreProvider`, and `useStore`.
7. Run `npx tsc --noEmit`.

### Change the auth mechanism

1. Modify `src/middleware.ts` for the new check logic.
2. Update `src/app/api/auth/callback/route.ts` for the new validation.
3. Update `src/app/login/page.tsx` for the new form fields.
4. Run `npx tsc --noEmit`.

### Add a new UI primitive from shadcn

1. Run `npx shadcn@latest add <component-name>`.
2. The component will be placed in `src/components/ui/`.
3. IMPORTANT: shadcn v4 uses @base-ui/react, NOT Radix. Components use the
   render prop pattern, NOT `asChild`. See Section 11 for details.
4. Run `npx tsc --noEmit`.

---

## 11. Critical Rules

1. **shadcn v4 uses render prop pattern, NOT asChild.** The UI layer is
   @base-ui/react, not Radix. Where Radix uses `asChild`, base-ui uses a
   `render` prop. Example from the codebase:
   ```tsx
   <SheetTrigger
     render={<Button variant="ghost" size="icon" className="lg:hidden" />}
   >
   ```

2. **ProgressValue requires render function children.** The `ProgressValue`
   component from @base-ui/react expects a render function as children, not a
   plain string:
   ```tsx
   <ProgressValue>
     {() => `${currency} ${amount.toLocaleString()}`}
   </ProgressValue>
   ```

3. **All pages must be `"use client"`.** Every page under `(dashboard)` uses
   `useStore()`, which is a React context hook. Context hooks require client
   components.

4. **State writes go through setXxx actions only.** Never mutate
   `state.taskStatus` or any other TrackerState field directly. Always use
   `setTaskStatus()`, `setDocStatus()`, `setSavingsAmount()`, or `setNote()`.

5. **SeedData is generated once and never mutated.** After the wizard calls
   `generateSeedData()` and saves it, that data is read-only. User progress is
   tracked in TrackerState overlays (effective status = override ?? seed default).

6. **Run `npx tsc --noEmit` after any change.** Zero errors required.

7. **Run `npm run build` before committing.** The build must succeed.

8. **Next.js 16 may differ from training data.** The project AGENTS.md warns:
   "This is NOT the Next.js you know." Read deprecation notices. Check
   `node_modules/next/dist/docs/` before writing unfamiliar Next.js patterns.

---

## 12. Gotchas and Known Issues

1. **Next.js 16 middleware deprecation warning.** There is a cosmetic warning
   about middleware proxy behaviour. Non-blocking, does not affect functionality.

2. **localStorage not available during SSR.** All localStorage helpers in
   `src/lib/store.ts` check `typeof window === "undefined"` and return defaults.
   `StoreProvider` handles hydration with a `hydrated` ref to prevent
   double-loading.

3. **Progress component modified to not double-render track.** When `children`
   are passed to `Progress`, it renders the children directly. When no children
   are passed, it renders the default `ProgressTrack > ProgressIndicator`. This
   prevents a duplicate track bar when using `ProgressLabel`/`ProgressValue`.

4. **uid() counter resets per generateSeedData call.** The counter in
   `generator.ts` is module-level but resets to 0 at the start of each
   `generateSeedData()` call. This means IDs are deterministic for the same
   inputs, which is fine since seed data is generated exactly once.

5. **Default password is "changeme".** The `RELO_PASSWORD` env var defaults to
   `"changeme"` if not set. Set this in `.env.local` for any real deployment.

6. **Cookie value is a plain string "authenticated".** There is no JWT or session
   token. The cookie is httpOnly so JavaScript cannot read it, but the auth is
   simple password-based.

---

## 13. Extension Points

The app is designed to be extended at these locations:

| What to extend              | Where                                      |
|-----------------------------|--------------------------------------------|
| Country visa templates      | `src/data/templates/index.ts`              |
| Data model interfaces       | `src/types/database.ts`                    |
| Seed generation logic       | `src/data/generator.ts`                    |
| New dashboard pages         | `src/app/(dashboard)/<name>/page.tsx`      |
| Navigation items            | `src/components/layout/sidebar.tsx` (navItems array) |
| Reusable display components | `src/components/shared/`                   |
| UI primitives (shadcn)      | `src/components/ui/` (via `npx shadcn@latest add`) |
| Wizard steps                | `src/app/setup/page.tsx`                   |
| State actions               | `src/lib/store.ts` (StoreContextValue) + `src/components/providers/store-provider.tsx` |
| Auth mechanism              | `src/middleware.ts` + `src/app/api/auth/`  |
