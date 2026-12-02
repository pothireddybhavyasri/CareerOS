# CareerOS Development Guide

## Prerequisites

- Node.js `>= 20` (tested on Node `v24.18.0`)
- npm `>= 10`
- Optional: Supabase project + Google AI Studio (`GEMINI_API_KEY`)

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

CareerOS runs in full-featured **Demo Mode** out of the box even when `.env.local` keys are empty.

## Verification Commands

```bash
npm run lint       # ESLint + Next.js React Compiler rules
npm run typecheck  # Strict TypeScript (tsc --noEmit)
npm test           # Unit & integration tests via tsx
npm run build      # Full Next.js 16 Turbopack production build
```

## Deploying to Vercel + Supabase

1. Run [`supabase/schema.sql`](../supabase/schema.sql) followed by [`supabase/rls.sql`](../supabase/rls.sql) in the Supabase SQL Editor.
2. Add `GEMINI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_APP_URL` to Vercel Environment Variables.
3. Deploy via `vercel` or GitHub integration.
