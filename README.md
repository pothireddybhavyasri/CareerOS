<p align="center">
  <img src="./public/careeros-logo.svg" alt="CareerOS Logo" width="64" height="64" />
</p>

# CareerOS

## AI-Powered Career Operating System

**From career confusion to career clarity.**  
*One profile. One roadmap. One intelligent career system.*

![Next.js](https://img.shields.io/badge/Next.js-16-050505?style=flat-square&logo=nextdotjs&logoColor=00A6D6)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-050505?style=flat-square&logo=typescript&logoColor=00A6D6)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20RLS-050505?style=flat-square&logo=supabase&logoColor=00A6D6)
![Gemini](https://img.shields.io/badge/Google%20Gemini-%40google%2Fgenai-050505?style=flat-square&logo=googlegemini&logoColor=FF2D75)

CareerOS is an AI-powered career operating system that connects a student's skills, learning, projects, opportunities, professional identity, applications, and interview preparation around one central Career Profile.

---

## 🚀 Live Demo

> **Deployment Status:** Repository is configured for Vercel (`vercel.json` and `.env.example` included). Complete `vercel login` (or import `pothireddybhavyasri/CareerOS` in the Vercel dashboard) and replace this notice with your verified production URL.

Local preview runs immediately in **Demo Mode** with the sample Career Profile for **Bhavya Sri** (`B.Tech Computer Science Engineering`, `3rd Year`, targeting `Software Engineer`).

---

## 🎯 Problem

Students have skills, courses, projects, resumes, applications, and opportunities scattered across different platforms.

Because those tools do not share context, students face constant career confusion: they read generic advice, collect disconnected certificates, and apply blindly without knowing what actually closes their gap.

CareerOS connects every stage into one intelligent system.

---

## 💡 Solution

CareerOS revolves around **one central Career Profile**. Every module reads from and updates the same live student state so the system continuously answers:

1. **Where am I?** — Audits skills, project depth, identity strength, and `AI-assisted readiness indicator`.
2. **Where am I going?** — Maps target roles, companies, and interactive milestone dependencies.
3. **What should I do next?** — Converts your current state into prioritized, time-boxed Next Best Actions.

Switch your Target Role from **Software Engineer** to **AI Engineer** and CareerOS automatically updates career matches, skill gaps, roadmap nodes, learning recommendations, project intelligence, opportunity matches, interview focus, readiness score, and AI Career Agent context.

---

## 🧠 What Makes CareerOS Different

CareerOS is **not**:
- a generic chatbot
- a job portal
- only a resume builder
- a static roadmap

CareerOS is:

**a connected AI career operating system.**

---

## Eight Building Blocks

| Building Block | Purpose |
|---|---|
| **Discover** | Find suitable career directions and inspect matching vs. missing skills |
| **Roadmap** | Build a personalized strategic career path that adapts to your target role |
| **Learn & Upskill** | Identify and close skill gaps with resources explaining *why* you are learning each topic |
| **Build & Showcase** | Turn learning into proof through projects, depth scoring, READMEs, and resume bullets |
| **Opportunities** | Match with relevant demo internships, jobs, hackathons, competitions, scholarships, and events |
| **Professional Identity** | Build a strong headline, summary, LinkedIn narrative, and transparent Identity Strength score |
| **Internships & Jobs** | Track applications across a 7-stage Kanban pipeline and run interactive interview prep |
| **AI Career Agent** | Connect everything and convert your live state into executable action cards |

---

## Core Workflow

```text
Career Profile
      ↓
Career Discovery
      ↓
Skill Gap Analysis
      ↓
Personalized Roadmap
      ↓
Learning
      ↓
Projects
      ↓
Professional Identity
      ↓
Opportunities
      ↓
Applications
      ↓
Interview Preparation
      ↓
Career Readiness

      ↑
      |
AI Career Agent
```

The **AI Career Agent** continuously connects these layers by inspecting live profile state, roadmap progress, project weaknesses, and application deadlines.

---

## AI Career Agent

The AI Career Agent acts as the intelligence layer of CareerOS (`/career-agent`).

It understands:
- profile & education
- skills & skill gaps
- goals & target companies
- roadmap milestones
- learning progress
- projects & improvement opportunities
- opportunities & deadlines
- applications
- interview preparation
- professional identity

It answers:

**"What is the highest-impact next step for this student?"**

Responses return structured **Action Cards** (`Start Task`, `Mark Complete`, `Improve Project`, `Prepare & Apply`, `Open Resource`) wired directly to platform state.

---

## Features

- Personalized career discovery across 15 career roles
- Deterministic skill-gap analysis across 56 cataloged skills
- Strategic interactive career roadmap (`/roadmap`)
- Interactive live Career Graph (`/roadmap` & `/dashboard`)
- Personalized learning recommendations with `"Why am I learning this?"`
- Project intelligence with Technical Depth, Resume, Portfolio & Interview scoring
- Opportunities marketplace (22 clearly labeled `Demo Opportunity` listings)
- Professional identity optimization & printable resume preview (`/identity`)
- 7-stage Kanban internship & job tracker (`/applications`)
- AI interview preparation simulator & rubric evaluator (`/interview`)
- Transparent CareerOS Readiness score (`AI-assisted readiness indicator — not a job probability.`)
- Context-grounded AI Career Agent (`/career-agent`)
- Career analytics charts (`/analytics`)
- Contextual smart notifications
- Responsive Jet Black, Cerulean Blue & Neon Rose UI across desktop, tablet, and mobile

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, custom shadcn-style UI primitives (`class-variance-authority`, `clsx`, `tailwind-merge`), Lucide React, Framer Motion, Recharts, React Hook Form, Zod
- **Backend:** Next.js Server Actions (`actions/`) and Route Handlers (`app/api/`)
- **Database:** Supabase PostgreSQL (`supabase/schema.sql`, `supabase/rls.sql`)
- **Authentication:** Supabase Auth (`@supabase/ssr`) + controlled Demo Mode cookie
- **AI:** Google Gemini via official `@google/genai` SDK (server-side only)
- **Deployment Target:** Vercel + Supabase

---

## Architecture

```mermaid
flowchart TD
  Profile["Central Career Profile & State"] --> Discover["Discover"]
  Profile --> Roadmap["Roadmap"]
  Profile --> Learn["Learn & Upskill"]
  Discover --> Projects["Projects"]
  Roadmap --> Projects
  Learn --> Projects
  Projects --> Identity["Professional Identity"]
  Identity --> Opportunities["Opportunities"]
  Opportunities --> Applications["Applications"]
  Applications --> Interviews["Interview Preparation"]
  Interviews --> Readiness["Career Readiness"]
  Agent["AI Career Agent (Gemini + Context)"] <--> Profile
  Agent <--> Roadmap
  Agent <--> Projects
  Agent <--> Applications
```

---

## AI Architecture

CareerOS separates deterministic engineering calculations from generative AI:

### Deterministic Logic (`lib/engine/*`)
Used for:
- progress & completion percentages
- skill overlap & proficiency gap deltas
- opportunity match scoring
- CareerOS Readiness weighted formula (`Skills 25%`, `Projects 20%`, `Learning 15%`, `Applications 15%`, `Interview Prep 15%`, `Identity 10%`)
- Identity Strength 100-point rubric
- application funnel counts & analytics aggregations

### Google Gemini AI (`lib/ai/*`, `app/api/*`)
Used for:
- career reasoning & 30-day pivot plans (`/api/ai/discover`)
- gap-linked study sequencing (`/api/ai/learning`)
- project depth evaluation, READMEs & resume bullets (`/api/ai/projects`)
- tailored opportunity preparation checklists (`/api/ai/opportunities`)
- headline, summary & LinkedIn bio optimization (`/api/ai/identity`)
- interactive interview rubric evaluation (`/api/ai/interview`)
- next-best-action agent reasoning (`/api/agent`)

When `GEMINI_API_KEY` is not set, every AI endpoint falls back gracefully to deterministic synthesis and labels the response source transparently.

---

## Database

Schema DDL: [`supabase/schema.sql`](./supabase/schema.sql) | RLS Policies: [`supabase/rls.sql`](./supabase/rls.sql)

Implemented tables (23):
`users`, `profiles`, `skills`, `user_skills`, `career_roles`, `career_role_skills`, `roadmaps`, `roadmap_nodes`, `learning_resources`, `learning_progress`, `projects`, `project_skills`, `opportunities`, `applications`, `resumes`, `resume_versions`, `interviews`, `interview_questions`, `interview_attempts`, `career_agent_sessions`, `career_agent_messages`, `notifications`, `achievements`.

---

## Setup

```bash
git clone https://github.com/pothireddybhavyasri/CareerOS.git
cd CareerOS
npm install
cp .env.example .env.local
```

Configure `.env.local` (leave empty to run in full Demo Mode):
- `GEMINI_API_KEY` — Google Gemini API key (server-side only)
- `GEMINI_MODEL` — Defaults to `gemini-4-hydrogen`
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key (server-side only)
- `NEXT_PUBLIC_APP_URL` — Application URL (`http://localhost:3000` locally)

---

## Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Run verification checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

---

## Deployment

1. Import `pothireddybhavyasri/CareerOS` into **Vercel**.
2. Configure environment variables (`GEMINI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_APP_URL`).
3. Run [`supabase/schema.sql`](./supabase/schema.sql) and [`supabase/rls.sql`](./supabase/rls.sql) in your Supabase project.
4. Deploy on Vercel.
5. Verify `/`, `/onboarding`, `/dashboard`, `/career-agent`, `/roadmap`, `/build`, `/opportunities`, `/applications`, and `/interview` in production.

---

## Demo Flow

### 3-Minute Demo

1. Open CareerOS (`/`)
2. Click **Build My CareerOS** (`/onboarding`)
3. Build or load the sample CareerOS profile (`Bhavya Sri`)
4. View Dashboard (`/dashboard`)
5. Check **CareerOS Readiness** (`AI-assisted readiness indicator — not a job probability.`)
6. Review **Next Best Actions**
7. Open **Discover** (`/discover`)
8. Inspect **Software Engineer** match and gaps
9. Open personalized **Roadmap** (`/roadmap`)
10. Explore the interactive **Career Graph**
11. Click a skill gap node
12. View personalized learning (`/learn`)
13. Open a project (`/build` — e.g. *CloudCost Guardian*)
14. Review **AI Project Intelligence**
15. Open **Opportunities** (`/opportunities`)
16. View opportunity match & preparation checklist
17. Open **Application Tracker** (`/applications`)
18. Open **AI Career Agent** (`/career-agent`)
19. Ask: `"What should I do this week to become more job-ready?"`
20. Inspect the generated Action Cards
21. Click **Mark Complete** or **Start Task** on an action
22. Return to Dashboard (`/dashboard`) and observe the updated readiness & roadmap progress

---

## Screenshots

Screenshot placeholders and capture guidelines live in [`docs/screenshots/`](./docs/screenshots/README.md):
- `landing.png` — Landing page
- `dashboard.png` — Command Center dashboard
- `roadmap.png` — Strategic career roadmap
- `career-graph.png` — Interactive career graph
- `career-agent.png` — AI Career Agent
- `project-intelligence.png` — Project intelligence
- `opportunities.png` — Opportunities marketplace
- `applications.png` — Application tracker

---

## Security

- Secrets and API keys are stored strictly in environment variables (`.env.local` is ignored by `.gitignore`)
- All Google Gemini API calls execute exclusively on the server (`app/api/`)
- Supabase Row Level Security (`supabase/rls.sql`) restricts private user rows via `auth.uid() = user_id`
- Input payloads are validated with Zod schemas (`lib/validation/`)
- `proxy.ts` enforces session or explicit demo-mode checks on protected routes when Supabase is configured

---

## Future Scope

- Live external opportunity & hackathon API integrations
- Automated GitHub repository telemetry and commit verification
- LinkedIn profile import & sync
- Calendar integration for interview and deadline reminders
- Automated portfolio deployment checks
- Multi-turn voice/audio interview simulations
- Recruiter feedback loop analytics
- Stronger cross-module career graph weighting

---

## Contributing

1. Fork the repository and create a feature branch from `main`.
2. Install dependencies (`npm install`) and follow strict TypeScript conventions (avoid `any`).
3. Ensure `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` pass before opening a Pull Request.

---

## Developer

**Pothireddy Bhavya Sri**  
Computer Science Engineering • ACE Engineering College, Hyderabad

---

## License

No `LICENSE` file is currently committed in this repository; add an explicit license file before public redistribution.
