# CareerOS Database Architecture

Schema DDL: [`supabase/schema.sql`](../supabase/schema.sql)  
Row Level Security: [`supabase/rls.sql`](../supabase/rls.sql)

## Normalized Tables (23 Tables)

| Domain | Tables |
|---|---|
| Identity & Auth | `users`, `profiles`, `achievements` |
| Skills & Roles | `skills`, `user_skills`, `career_roles`, `career_role_skills` |
| Roadmap | `roadmaps`, `roadmap_nodes` |
| Learning | `learning_resources`, `learning_progress` |
| Projects | `projects`, `project_skills` |
| Opportunities & Pipeline | `opportunities`, `applications` |
| Resume & Identity | `resumes`, `resume_versions` |
| Interview Prep | `interviews`, `interview_questions`, `interview_attempts` |
| AI Agent & Alerts | `career_agent_sessions`, `career_agent_messages`, `notifications` |

## Security & Constraints

- Every table uses `uuid` primary keys (`gen_random_uuid()`), explicit foreign keys with `on delete cascade` or `set null`, `check` constraints on enums/score bounds (`0–100`), and `timestamptz` audit fields.
- **Row Level Security (RLS)** is enabled on all 23 tables:
  - Reference catalogs (`skills`, `career_roles`, `career_role_skills`, `learning_resources`, `opportunities`, `interview_questions`) permit `select` for authenticated users.
  - Private student tables enforce `auth.uid() = user_id` for all operations (`select`, `insert`, `update`, `delete`).
- Secondary indexes cover hot query paths (`user_skills(user_id)`, `roadmap_nodes(roadmap_id)`, `applications(user_id, status)`, `notifications(user_id, is_read)`, etc.).
