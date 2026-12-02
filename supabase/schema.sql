-- CareerOS Normalized PostgreSQL Schema (Supabase)
-- Covers all 23 core domain tables with UUID PKs, FKs, constraints, indexes, and timestamps.

create extension if not exists "pgcrypto";

-- 1. users (mirrors Supabase auth.users for relational integrity)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. skills (catalog)
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique,
  category text not null,
  description text not null default '',
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 3. career_roles (catalog)
create table if not exists public.career_roles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null unique,
  category text not null,
  summary text not null,
  day_in_life text not null default '',
  typical_stage text not null default 'Entry / Intern',
  estimated_prep_weeks integer not null default 12 check (estimated_prep_weeks > 0),
  created_at timestamptz not null default now()
);

-- 4. career_role_skills
create table if not exists public.career_role_skills (
  id uuid primary key default gen_random_uuid(),
  career_role_id uuid not null references public.career_roles(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  required_level text not null check (required_level in ('Beginner', 'Intermediate', 'Advanced')),
  weight integer not null default 5 check (weight between 1 and 10),
  unique (career_role_id, skill_id)
);

-- 5. profiles (single central source of truth for each student)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  name text not null,
  college text not null default '',
  degree text not null default '',
  academic_year text not null default '',
  location text not null default '',
  preferred_industry text not null default '',
  preferred_location text not null default '',
  preferred_work_style text not null default 'Builder',
  target_role_id uuid references public.career_roles(id) on delete set null,
  target_role_title text not null default 'Software Engineer',
  target_companies text[] not null default '{}',
  interests text[] not null default '{}',
  strengths text[] not null default '{}',
  weaknesses text[] not null default '{}',
  preferred_subjects text[] not null default '{}',
  goals text not null default '',
  headline text not null default '',
  about text not null default '',
  github_url text not null default '',
  linkedin_url text not null default '',
  portfolio_url text not null default '',
  experience_summary text not null default '',
  onboarding_completed boolean not null default false,
  readiness_score integer not null default 0 check (readiness_score between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. user_skills
create table if not exists public.user_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  proficiency text not null check (proficiency in ('Beginner', 'Intermediate', 'Advanced')),
  last_practiced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, skill_id)
);

-- 7. roadmaps
create table if not exists public.roadmaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  career_role_id uuid references public.career_roles(id) on delete set null,
  role_title text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. roadmap_nodes
create table if not exists public.roadmap_nodes (
  id uuid primary key default gen_random_uuid(),
  roadmap_id uuid not null references public.roadmaps(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  skill_id uuid references public.skills(id) on delete set null,
  title text not null,
  category text not null,
  node_order integer not null,
  current_level text not null,
  target_level text not null,
  gap_summary text not null default '',
  why_it_matters text not null default '',
  estimated_hours integer not null default 8,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. learning_resources (catalog)
create table if not exists public.learning_resources (
  id uuid primary key default gen_random_uuid(),
  skill_id uuid not null references public.skills(id) on delete cascade,
  title text not null,
  source text not null,
  resource_type text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  duration_minutes integer not null default 45 check (duration_minutes > 0),
  url text not null default '',
  reason_template text not null default '',
  created_at timestamptz not null default now()
);

-- 10. learning_progress
create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  resource_id uuid not null references public.learning_resources(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  bookmarked boolean not null default false,
  minutes_logged integer not null default 0 check (minutes_logged >= 0),
  updated_at timestamptz not null default now(),
  unique (user_id, resource_id)
);

-- 11. projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text not null,
  technologies text[] not null default '{}',
  github_url text not null default '',
  live_url text not null default '',
  role_in_project text not null default '',
  features text[] not null default '{}',
  challenges text not null default '',
  outcomes text not null default '',
  status text not null default 'In Progress' check (status in ('In Progress', 'Completed', 'Polishing')),
  ai_analysis jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 12. project_skills
create table if not exists public.project_skills (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  unique (project_id, skill_id)
);

-- 13. opportunities (catalog / demo listings)
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text not null,
  category text not null check (category in ('Internships', 'Jobs', 'Hackathons', 'Competitions', 'Scholarships', 'Events')),
  location text not null,
  work_mode text not null default 'Hybrid',
  deadline date,
  required_skills text[] not null default '{}',
  target_role_tags text[] not null default '{}',
  description text not null,
  apply_url text not null default '',
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

-- 14. applications
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  opportunity_id uuid references public.opportunities(id) on delete set null,
  company text not null,
  role text not null,
  applied_date date not null default current_date,
  deadline date,
  resume_version text not null default 'v1.0',
  ats_score integer not null default 70 check (ats_score between 0 and 100),
  notes text not null default '',
  status text not null default 'Saved' check (status in ('Saved', 'Applied', 'Assessment', 'Interview', 'Final Round', 'Offer', 'Rejected')),
  next_action text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 15. resumes
create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  active_version_id uuid,
  identity_strength integer not null default 0 check (identity_strength between 0 and 100),
  updated_at timestamptz not null default now()
);

-- 16. resume_versions
create table if not exists public.resume_versions (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  target_role text not null,
  headline text not null default '',
  summary text not null default '',
  linkedin_summary text not null default '',
  bullets text[] not null default '{}',
  identity_score integer not null default 0 check (identity_score between 0 and 100),
  created_at timestamptz not null default now()
);

-- 17. interviews
create table if not exists public.interviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  role_title text not null,
  company text not null default 'General',
  interview_type text not null default 'Technical',
  difficulty text not null default 'Intermediate',
  scheduled_for timestamptz,
  created_at timestamptz not null default now()
);

-- 18. interview_questions (catalog)
create table if not exists public.interview_questions (
  id uuid primary key default gen_random_uuid(),
  role_slug text not null,
  company text not null default 'General',
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  kind text not null check (kind in ('Technical', 'Behavioral', 'System Design', 'Project Deep-Dive')),
  question text not null,
  key_concepts text[] not null default '{}',
  sample_strong_points text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 19. interview_attempts
create table if not exists public.interview_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  interview_id uuid references public.interviews(id) on delete set null,
  question_id uuid references public.interview_questions(id) on delete set null,
  question_text text not null,
  user_answer text not null,
  score integer not null check (score between 0 and 100),
  evaluation jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 20. career_agent_sessions
create table if not exists public.career_agent_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null default 'CareerOS Agent Session',
  target_role_snapshot text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 21. career_agent_messages
create table if not exists public.career_agent_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.career_agent_sessions(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  action_cards jsonb not null default '[]'::jsonb,
  source text not null default 'gemini',
  created_at timestamptz not null default now()
);

-- 22. notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  description text not null,
  priority text not null default 'medium' check (priority in ('high', 'medium', 'low')),
  category text not null default 'agent',
  action_label text not null default 'View',
  action_route text not null default '/dashboard',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 23. achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  issuer text not null default '',
  achieved_at date,
  category text not null default 'Certification',
  created_at timestamptz not null default now()
);

-- Performance indexes
create index if not exists idx_user_skills_user_id on public.user_skills(user_id);
create index if not exists idx_roadmaps_user_id on public.roadmaps(user_id);
create index if not exists idx_roadmap_nodes_roadmap_id on public.roadmap_nodes(roadmap_id);
create index if not exists idx_learning_progress_user_id on public.learning_progress(user_id);
create index if not exists idx_projects_user_id on public.projects(user_id);
create index if not exists idx_applications_user_id on public.applications(user_id);
create index if not exists idx_applications_status on public.applications(status);
create index if not exists idx_interview_attempts_user_id on public.interview_attempts(user_id);
create index if not exists idx_agent_messages_session_id on public.career_agent_messages(session_id);
create index if not exists idx_notifications_user_id_read on public.notifications(user_id, is_read);
create index if not exists idx_achievements_user_id on public.achievements(user_id);
