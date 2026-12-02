# CareerOS

**AI-Powered Career Operating System**

> *From career confusion to career clarity.*  
> *One profile. One roadmap. One intelligent career system.*

Built for the hackathon on **4 December 2026** at **ACE Engineering College, Hyderabad**.  
Repository: https://github.com/pothireddybhavyasri/CareerOS.git

---

## Problem

Students rarely struggle from a lack of effort — they struggle with fragmented tools:
- **Job portals** show listings without explaining skill fit, gaps, or preparation steps.
- **Resume builders** format text without connecting to real projects, learning progress, or target roles.
- **Generic chatbots** give context-blind advice because they cannot inspect a student's skills, roadmap, projects, or application deadlines.

## Solution

**CareerOS** unifies the student's entire career journey around **one central Career Profile** and continuously answers three questions:
1. **Where am I?** (Verified skills, projects, identity strength, and `AI-assisted progress indicator` readiness)
2. **Where am I going?** (Target role, target companies, interactive career graph, and milestone roadmap)
3. **What should I do next?** (Prioritized, time-boxed Next Best Actions and executable AI Career Agent cards)

### Why CareerOS Is Different
CareerOS connects the entire career journey and continuously converts the student's live state into the next best action. Changing your Target Role from **Software Engineer** to **AI Engineer** immediately recalculates your career match scores, skill gaps, roadmap nodes, learning recommendations, project upgrades, opportunity scores, interview focus, and AI Career Agent context.

---

## Core Features & Eight Building Blocks

| # | Building Block | Core Question | Route |
|---|---|---|---|
| 1 | **Discover** | Where should I start? | `/discover` |
| 2 | **Roadmap** | What's next? | `/roadmap` |
| 3 | **Learn & Upskill** | What should I learn? | `/learn` |
| 4 | **Build & Showcase** | What can I create? | `/build` |
| 5 | **Opportunities** | Where can I participate? | `/opportunities` |
| 6 | **Professional Identity** | How do I present myself? | `/identity` |
| 7 | **Internships & Jobs** | How do I get selected? | `/applications`, `/interview` |
| 8 | **AI Career Agent** | Make everything connected. | `/career-agent` |

Additional system views: Landing (`/`), 5-Step Onboarding (`/onboarding`), Command Center Dashboard (`/dashboard`), Career Analytics (`/analytics`), Auth (`/login`), and Profile & Settings (`/settings`).

---

## AI Career Agent

The AI Career Agent (`/career-agent`) reads your live CareerOS context (profile, skills, gaps, roadmap nodes, learning progress, projects, opportunities, applications, and interview attempts) via `/api/agent`.

Instead of returning plain chat text alone, it produces **structured Action Cards** (`NEXT BEST ACTION`, `PROJECT ACTION`, `ROADMAP ACTION`, `LEARNING ACTION`, `OPPORTUNITY ACTION`, `INTERVIEW ACTION`, `IDENTITY ACTION`) with working execution buttons (`Start Task`, `Mark Complete`, `Improve Project`, `Prepare & Apply`, `Open Resource`) that directly update your CareerOS state.

---

## Architecture

CareerOS uses a **modular monolithic Next.js App Router architecture** with strict TypeScript:
- **Deterministic Computation Layer** (`lib/engine/*`): skill overlap, gap computation, roadmap dependency generation, CareerOS Readiness heuristic (`Skills 25%`, `Projects 20%`, `Learning 15%`, `Applications 15%`, `Interview Prep 15%`, `Identity 10%`), Identity Strength score, opportunity matching, and contextual notifications.
- **Server-Side AI Layer** (`lib/ai/*`, `app/api/ai/*`, `app/api/agent/route.ts`): Google Gemini (`@google/genai` Interactions API with `gemini-4-hydrogen`) for career reasoning, study plans, project intelligence, resume optimization, interview evaluation, and agentic action synthesis — with deterministic fallbacks when `GEMINI_API_KEY` is absent.
- **State & Persistence** (`lib/context/CareerOSContext.tsx`, `lib/db/profile-repository.ts`, `supabase/schema.sql`, `supabase/rls.sql`): reactive client context synced with `localStorage` for instant Demo Mode, plus normalized Supabase PostgreSQL + Auth + Row Level Security when configured.

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) and [docs/AI_ARCHITECTURE.md](./docs/AI_ARCHITECTURE.md).

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, Lucide Icons, Framer Motion, Recharts, React Hook Form, Zod
- **Backend:** Next.js Server Actions (`actions/`) & Route Handlers (`app/api/`)
- **Database & Auth:** Supabase PostgreSQL, Supabase Auth (`@supabase/ssr`), Row Level Security (`supabase/rls.sql`)
- **AI:** Google Gemini via official `@google/genai` SDK (server-side only)
- **Deployment Target:** Vercel + Supabase

---

## Database

Normalized 23-table Supabase schema in [`supabase/schema.sql`](./supabase/schema.sql) and Row Level Security policies in [`supabase/rls.sql`](./supabase/rls.sql). See [docs/DATABASE.md](./docs/DATABASE.md) for the full table map.

---

## Project Structure

```text
app/
  (app)/                 # Workspace routes wrapped in AppShell + CareerOSProvider
    analytics/           # Recharts career analytics dashboard
    applications/        # 7-column Kanban internship & job tracker
    build/               # Project showcase & AI project intelligence
    career-agent/        # Context-aware AI Career Agent + Action Cards
    dashboard/           # Command center, Readiness Score & Next Best Actions
    discover/            # Career discovery & AI strategy brief
    identity/            # Professional identity, resume preview & AI optimizer
    interview/           # Interactive interview simulator & rubric evaluator
    learn/               # Skill gap analyzer & personalized learning paths
    opportunities/       # Filterable demo opportunities marketplace & prep
    roadmap/             # Interactive milestone tree & live Career Graph
    settings/            # Editable profile & demo reset
  api/                   # Server-side Gemini API endpoints + agent route
  auth/callback/         # Supabase OAuth callback handler
  login/                 # Auth & Demo Mode entry
  onboarding/            # 5-step guided onboarding wizard
  page.tsx               # 12-section CareerOS landing page
components/              # Feature-oriented UI & workspace components
data/                    # Modular seed catalogs (56 skills, 15 roles, 32 resources, 20+ blueprints, 22 companies, 22 demo opps, 54 interview Qs)
lib/
  ai/                    # Server-side @google/genai client & Career Agent engine
  context/               # Unified CareerOSContext reactive state
  db/                    # Supabase profile repository
  engine/                # Deterministic readiness, matching, roadmap, notifications
  supabase/              # Client, server & Next.js 16 proxy helpers
  validation/            # Shared Zod schemas
actions/                 # Next.js Server Actions (auth & profile)
supabase/                # Normalized PostgreSQL DDL & RLS policies
tests/                   # Automated unit & integration tests
docs/                    # Architecture, AI, Database, Demo Flow & Dev guides
```

---

## Getting Started

```bash
git clone https://github.com/pothireddybhavyasri/CareerOS.git
cd CareerOS
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Environment Variables

See [`.env.example`](./.env.example):
- `GEMINI_API_KEY` — Optional for Demo Mode; enables live server-side Google Gemini responses.
- `GEMINI_MODEL` — Defaults to `gemini-4-hydrogen`.
- `NEXT_PUBLIC_SUPABASE_URL` — Optional for Demo Mode; enables Supabase Auth & PostgreSQL persistence.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase public anon key.
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only service role key (never exposed to client).
- `NEXT_PUBLIC_APP_URL` — Application base URL (e.g., `http://localhost:3000`).

---

## Demo

CareerOS ships with a controlled, editable demo profile for **Bhavya Sri** (`B.Tech Computer Science Engineering`, `3rd Year`, targeting `Software Engineer`) including her three projects (**Student Task Manager**, **CloudCost Guardian**, **Procurement Pilot**) and clearly labeled `Demo Opportunity` / `Demo Data` indicators where mock data is displayed.

Follow the 3-minute walkthrough in [docs/DEMO_FLOW.md](./docs/DEMO_FLOW.md).

---

## Testing

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

---

## Future Scope

- Live GitHub repository metric ingestion (commit cadence, test coverage badges)
- Calendar sync for interview and hackathon deadlines
- Peer mock-interview matching and mentor feedback loops
- Multi-resume PDF template export presets

## Contributing

See [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) for local setup, coding conventions, and verification steps.

## License

MIT License — built for educational and hackathon demonstration purposes.
