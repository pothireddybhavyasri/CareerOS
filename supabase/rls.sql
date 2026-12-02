-- CareerOS Row Level Security (RLS) Policies
-- Ensures strict per-user data isolation on all private tables while keeping reference catalogs readable.

alter table public.users enable row level security;
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.user_skills enable row level security;
alter table public.career_roles enable row level security;
alter table public.career_role_skills enable row level security;
alter table public.roadmaps enable row level security;
alter table public.roadmap_nodes enable row level security;
alter table public.learning_resources enable row level security;
alter table public.learning_progress enable row level security;
alter table public.projects enable row level security;
alter table public.project_skills enable row level security;
alter table public.opportunities enable row level security;
alter table public.applications enable row level security;
alter table public.resumes enable row level security;
alter table public.resume_versions enable row level security;
alter table public.interviews enable row level security;
alter table public.interview_questions enable row level security;
alter table public.interview_attempts enable row level security;
alter table public.career_agent_sessions enable row level security;
alter table public.career_agent_messages enable row level security;
alter table public.notifications enable row level security;
alter table public.achievements enable row level security;

-- Catalog read access
create policy "Catalog skills readable by authenticated users"
  on public.skills for select to authenticated using (true);
create policy "Catalog career_roles readable by authenticated users"
  on public.career_roles for select to authenticated using (true);
create policy "Catalog career_role_skills readable by authenticated users"
  on public.career_role_skills for select to authenticated using (true);
create policy "Catalog learning_resources readable by authenticated users"
  on public.learning_resources for select to authenticated using (true);
create policy "Catalog opportunities readable by authenticated users"
  on public.opportunities for select to authenticated using (true);
create policy "Catalog interview_questions readable by authenticated users"
  on public.interview_questions for select to authenticated using (true);

-- Private per-user isolation
create policy "Users select own row" on public.users for select using (auth.uid() = id);
create policy "Users insert own row" on public.users for insert with check (auth.uid() = id);
create policy "Users update own row" on public.users for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Profiles owner access" on public.profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "User skills owner access" on public.user_skills
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Roadmaps owner access" on public.roadmaps
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Roadmap nodes owner access" on public.roadmap_nodes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Learning progress owner access" on public.learning_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Projects owner access" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Project skills owner access" on public.project_skills
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Applications owner access" on public.applications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Resumes owner access" on public.resumes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Resume versions owner access" on public.resume_versions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Interviews owner access" on public.interviews
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Interview attempts owner access" on public.interview_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Career agent sessions owner access" on public.career_agent_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Career agent messages owner access" on public.career_agent_messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Notifications owner access" on public.notifications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Achievements owner access" on public.achievements
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
