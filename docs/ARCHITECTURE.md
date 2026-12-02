# CareerOS System Architecture

## Architectural Style

CareerOS is built as a **modular monolithic Next.js App Router application** designed for clarity, zero-microservice overhead, strict TypeScript type safety, and instant hackathon demo reliability.

```mermaid
flowchart TD
  UI["App Router UI (Landing, Onboarding, 12 Workspace Modules)"] --> Context["CareerOSContext (Central Student State)"]
  Context --> Engine["Deterministic Engines (Readiness, Skill Matching, Roadmap, Next Actions, Opportunities)"]
  UI --> Actions["Next.js Server Actions (Auth & Profile)"]
  UI --> API["Next.js Route Handlers (/api/agent, /api/ai/*)"]
  API --> Gemini["Google Gemini (@google/genai Interactions API)"]
  API --> Fallback["Deterministic Fallback Engines"]
  Actions --> Supabase["Supabase Auth & PostgreSQL (23 RLS Tables)"]
```

## Core Design Principles

1. **Single Central Source of Truth**: Every module reads from and mutates the unified `CareerOSState` (`profile`, `skills`, `roadmapNodes`, `learningProgress`, `projects`, `applications`, `resumeVersions`, `interviewAttempts`, `agentMessages`, `notifications`).
2. **Role-Switch Reactivity**: Calling `switchTargetRole()` regenerates `roadmapNodes`, recalculates `computeAllCareerMatches`, updates `deriveNextBestActions`, re-scores `matchAllOpportunities`, shifts `InterviewWorkspace` question filters, and updates `CareerOS Readiness`.
3. **Server/Client Security Boundary**:
   - All Gemini API calls run exclusively inside `app/api/` using server-side `GEMINI_API_KEY`.
   - `proxy.ts` enforces Supabase session verification or explicit `careeros_demo_mode` cookie on protected routes when Supabase is configured.
4. **Performance**: Heavy chart visualizations (`recharts` in `AnalyticsDashboard`) and SVG graph views (`CareerGraph`) are dynamically imported with `next/dynamic` (`ssr: false`) and skeleton loading fallbacks.
