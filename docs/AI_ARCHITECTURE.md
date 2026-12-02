# CareerOS AI Architecture

## Separation of Deterministic Logic vs. Generative AI

CareerOS strictly avoids pretending deterministic math is AI, and avoids hardcoding fake AI text.

### Deterministic Computation (`lib/engine/*`)
- **Skill Overlap & Role Fit** (`lib/engine/skill-matching.ts`): Weighted comparison of `user_skills` proficiency (`Beginner=1`, `Intermediate=2`, `Advanced=3`) against `CareerRoleSkillRequirement`.
- **CareerOS Readiness Score** (`lib/engine/readiness.ts`):
  - `Skills`: 25%
  - `Projects`: 20%
  - `Learning`: 15%
  - `Applications`: 15%
  - `Interview Preparation`: 15%
  - `Professional Identity`: 10%
  - Always labeled **"AI-assisted progress indicator"**.
- **Identity Strength** (`lib/engine/identity-score.ts`): Auditable 100-point rubric across 7 profile dimensions.
- **Opportunity Matching** (`lib/engine/opportunity-matcher.ts`): Deterministic skill overlap + target role alignment + target company match.
- **Contextual Notifications & Next Best Actions** (`lib/engine/notifications.ts`, `lib/engine/next-actions.ts`): Derived from live gaps, deadlines, and interview stages.

### Generative AI (`lib/ai/gemini-client.ts`, `lib/ai/career-agent.ts`)
- Uses official `@google/genai` SDK (`>= 3.6.1`) via the **Interactions API** (`client.interactions.create`) with model `gemini-4-hydrogen` (configurable via `GEMINI_MODEL`).
- Uses structured JSON schemas (`response_format: { type: "text", mime_type: "application/json", schema }`) so outputs map reliably to typed UI components and Action Cards.
- Endpoints:
  - `/api/ai/discover` — Career strategy & 30-day pivot plan
  - `/api/ai/learning` — Gap-linked weekly study sequence
  - `/api/ai/projects` — Project depth scoring, upgrade plan, README & resume bullets
  - `/api/ai/opportunities` — Role/company prep checklist & project pitch angle
  - `/api/ai/identity` — Headline, About, Resume Summary, LinkedIn bio & achievement bullets
  - `/api/ai/interview` — Multi-metric rubric evaluation (correctness, clarity, structure, technical depth, communication)
  - `/api/agent` — Full-context AI Career Agent returning grounded advice + executable `AgentActionCard[]`

### Graceful Demo Fallback
When `GEMINI_API_KEY` is unset or an upstream request fails, every endpoint seamlessly executes a context-aware deterministic fallback and marks `source: "deterministic"` in the response so the UI communicates transparently.
