import type { StudentProject } from "@/types/career";

export interface ProjectBlueprint {
  id: string;
  title: string;
  targetRoleTags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  skillsPracticed: string[];
  summary: string;
  keyFeatures: string[];
}

export const DEMO_STUDENT_PROJECTS: StudentProject[] = [
  {
    id: "proj-task-manager",
    name: "Student Task Manager",
    description:
      "Full-stack academic productivity workspace with course deadline tracking, priority queues, focus timers, and collaborative task boards.",
    technologies: ["React", "JavaScript", "HTML", "CSS", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/pothireddybhavyasri/student_task_manager",
    liveUrl: "https://student-task-manager.careeros.demo",
    role: "Lead Full-Stack Developer",
    features: [
      "Priority-weighted task scheduling and deadline alerts",
      "Subject-based filtering and weekly workload summary",
      "Responsive dark/light dashboard layout",
    ],
    challenges:
      "Managing nested state updates cleanly across filters and keeping MongoDB queries fast when sorting overdue tasks.",
    outcomes:
      "Used across student study sprints; cut manual assignment tracking overhead and improved sprint completion clarity.",
    status: "Polishing",
    updatedAt: "2026-11-28T14:00:00.000Z",
    analysis: {
      technicalDepth: 76,
      resumeValue: 78,
      portfolioValue: 81,
      interviewValue: 80,
      strengths: [
        "Clear user problem with practical CRUD + filtering workflows",
        "Clean React component separation and responsive layout",
      ],
      improvements: [
        {
          area: "APIs",
          recommendation: "Add versioned REST API validation with Zod and rate limiting.",
          priority: "High",
        },
        {
          area: "testing",
          recommendation: "Add integration tests for task priority sorting and overdue edge cases.",
          priority: "High",
        },
        {
          area: "authentication",
          recommendation: "Implement JWT/session-based role auth with per-user ownership checks.",
          priority: "Medium",
        },
      ],
      resumeBullets: [
        "Built Student Task Manager using React, Node.js, and MongoDB to organize academic deadlines and priority study queues.",
        "Implemented filterable task pipelines and deadline tracking, cutting missed assignment handoffs during exam sprints.",
      ],
      githubReadmeDraft:
        "# Student Task Manager\n\nFull-stack academic task and deadline command board built with React, Node.js, and MongoDB.\n\n## Key Features\n- Priority-weighted task scheduling\n- Course tagging & overdue alerts\n- Responsive dashboard UI",
      portfolioDescription:
        "A full-stack academic planning workspace designed to turn scattered coursework deadlines into prioritized daily execution.",
      interviewQuestions: [
        "How did you structure your MongoDB schema and indexes for filtering overdue tasks?",
        "How would you scale real-time task notifications for 10,000 concurrent students?",
      ],
      projectExplanation:
        "Student Task Manager centralizes coursework, deadlines, and priority queues in a React + MongoDB web application.",
      technologyExplanation:
        "React drives fast client state transitions while MongoDB stores flexible task documents indexed by due date and priority.",
      source: "deterministic",
    },
  },
  {
    id: "proj-cloudcost-guardian",
    name: "CloudCost Guardian",
    description:
      "Cloud FinOps monitoring and anomaly detection dashboard that tracks idle compute resources, budget thresholds, and optimization recommendations.",
    technologies: ["Python", "React", "SQL", "REST APIs", "Cloud Architecture (AWS/GCP)", "Git"],
    githubUrl: "https://github.com/pothireddybhavyasri/CLOUDCOST-GUARDIAN",
    liveUrl: "https://cloudcost-guardian.careeros.demo",
    role: "Creator & Systems Architect",
    features: [
      "Automated idle instance & unattached volume detection rules",
      "Service-level spend breakdown and budget breach alerts",
      "Actionable rightsizing recommendations with estimated savings",
    ],
    challenges:
      "Normalizing heterogeneous cloud billing line items into a clean relational SQL model without slow aggregation queries.",
    outcomes:
      "Flagged simulated idle staging resources representing 28% wasted spend in benchmark datasets.",
    status: "Polishing",
    updatedAt: "2026-11-30T16:30:00.000Z",
    analysis: {
      technicalDepth: 84,
      resumeValue: 86,
      portfolioValue: 82,
      interviewValue: 88,
      strengths: [
        "Strong real-world FinOps engineering problem with measurable business impact",
        "Great talking point for SQL aggregation, API design, and cloud architecture interviews",
      ],
      improvements: [
        {
          area: "documentation",
          recommendation: "Add architecture diagram, sample dataset setup, and API benchmarks in README.",
          priority: "High",
        },
        {
          area: "performance",
          recommendation: "Cache daily spend rollups in Redis or materialized SQL views.",
          priority: "Medium",
        },
        {
          area: "deployment",
          recommendation: "Containerize with Docker and add GitHub Actions CI checks.",
          priority: "Medium",
        },
      ],
      resumeBullets: [
        "Architected CloudCost Guardian using Python, React, and SQL to detect idle cloud compute and forecast budget overruns.",
        "Modeled normalized cloud billing tables and anomaly rules, identifying 28% simulated waste across staging environments.",
      ],
      githubReadmeDraft:
        "# CloudCost Guardian\n\nFinOps observability and cloud waste detection platform built with Python, React, and SQL.\n\n## Architecture\n- Ingestion & normalization layer\n- Rule-based anomaly & idle-resource detector\n- Interactive cost analytics UI",
      portfolioDescription:
        "An intelligent cloud cost observability tool that turns raw billing telemetry into actionable rightsizing decisions.",
      interviewQuestions: [
        "How did you design the SQL schema to aggregate multi-service billing metrics efficiently?",
        "How would you prevent false-positive anomaly alerts during planned traffic spikes?",
      ],
      projectExplanation:
        "CloudCost Guardian ingests cloud usage telemetry, detects idle resources or spend spikes, and surfaces concrete savings actions.",
      technologyExplanation:
        "Python handles telemetry parsing and anomaly rules while SQL powers fast historical spend rollups rendered in React.",
      source: "deterministic",
    },
  },
  {
    id: "proj-procurement-pilot",
    name: "Procurement Pilot",
    description:
      "Vendor comparison, purchase requisition approval, and spend-control workflow application for streamlined institutional procurement.",
    technologies: ["Java", "SQL", "React", "HTML", "CSS", "Git"],
    githubUrl: "https://github.com/pothireddybhavyasri/procurement-pilot",
    liveUrl: "https://procurement-pilot.careeros.demo",
    role: "Backend & Workflow Engineer",
    features: [
      "Multi-stage requisition approval state machine",
      "Vendor quote comparison matrix with audit trail",
      "Role-aware requester and approver views",
    ],
    challenges:
      "Enforcing clean state transitions so requisitions cannot bypass budget approval checks under concurrent edits.",
    outcomes:
      "Reduced simulated approval cycle steps and created a transparent vendor evaluation record.",
    status: "Completed",
    updatedAt: "2026-11-22T11:00:00.000Z",
    analysis: {
      technicalDepth: 80,
      resumeValue: 81,
      portfolioValue: 77,
      interviewValue: 83,
      strengths: [
        "Demonstrates transactional state-machine thinking and relational data integrity",
        "Strong Java + SQL enterprise engineering fit",
      ],
      improvements: [
        {
          area: "testing",
          recommendation: "Add unit tests covering invalid state transitions and concurrent approvals.",
          priority: "High",
        },
        {
          area: "analytics",
          recommendation: "Add vendor cycle-time and savings summary charts.",
          priority: "Low",
        },
      ],
      resumeBullets: [
        "Developed Procurement Pilot in Java, SQL, and React to automate purchase requisitions, vendor quote comparisons, and audit trails.",
        "Enforced transactional approval state transitions to eliminate out-of-order budget sign-offs.",
      ],
      githubReadmeDraft:
        "# Procurement Pilot\n\nEnd-to-end requisition, vendor comparison, and approval workflow system.",
      portfolioDescription:
        "A structured procurement workflow platform ensuring transparent vendor scoring and auditable multi-stage approvals.",
      interviewQuestions: [
        "How do you guarantee atomic approval state transitions in SQL under concurrent requests?",
        "How would you extend Procurement Pilot with automated invoice anomaly checks?",
      ],
      projectExplanation:
        "Procurement Pilot streamlines vendor selection and multi-level purchase approvals with full auditability.",
      technologyExplanation:
        "Java manages approval business rules and SQL maintains ACID-compliant audit histories alongside a React UI.",
      source: "deterministic",
    },
  },
];

export const PROJECT_BLUEPRINTS_CATALOG: ProjectBlueprint[] = [
  {
    id: "bp-1",
    title: "Distributed Rate-Limited API Gateway",
    targetRoleTags: ["Software Engineer", "Backend Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["Java", "Redis", "REST APIs", "System Design", "Docker"],
    summary: "Build a token-bucket & sliding-window rate limiter with per-tenant quotas and latency metrics.",
    keyFeatures: ["Sliding window in Redis", "Burst handling", "Load test benchmark report"],
  },
  {
    id: "bp-2",
    title: "Evaluation-Driven RAG Knowledge Copilot",
    targetRoleTags: ["AI Engineer", "Machine Learning Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["Python", "LLM Engineering", "RAG Systems", "Vector Databases", "AI Evaluation"],
    summary: "Create a citation-grounded Q&A system over technical docs with automated faithfulness and recall evals.",
    keyFeatures: ["Hybrid BM25 + vector search", "Citation verification", "Automated eval scorecard"],
  },
  {
    id: "bp-3",
    title: "Real-Time Collaborative Code Review Board",
    targetRoleTags: ["Full Stack Developer", "Frontend Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["TypeScript", "React", "Next.js", "WebSockets & Realtime", "PostgreSQL"],
    summary: "Live annotated code snippets with threaded comments and optimistic state updates.",
    keyFeatures: ["WebSocket presence", "Inline diff comments", "Role-based permissions"],
  },
  {
    id: "bp-4",
    title: "FinOps Kubernetes Pod Rightsizer",
    targetRoleTags: ["Cloud / DevOps Engineer", "Platform / SRE Engineer"],
    difficulty: "Advanced",
    skillsPracticed: ["Docker", "Kubernetes", "Cloud Architecture (AWS/GCP)", "Go", "CI/CD Pipelines"],
    summary: "Analyze CPU/memory utilization spikes and recommend safe Kubernetes request/limit updates.",
    keyFeatures: ["Prometheus metric parser", "OOM safety margin calculator", "YAML PR generator"],
  },
  {
    id: "bp-5",
    title: "SaaS Funnel & Cohort Retention Explorer",
    targetRoleTags: ["Data Analyst", "Associate Product Manager"],
    difficulty: "Beginner",
    skillsPracticed: ["SQL", "Python", "Pandas & NumPy", "Data Visualization", "Statistics & A/B Testing"],
    summary: "Interactive cohort retention matrix and A/B test significance calculator over product event logs.",
    keyFeatures: ["Window-function SQL queries", "Statistical significance check", "Executive summary export"],
  },
  {
    id: "bp-6",
    title: "Automated OWASP & RLS Security Auditor",
    targetRoleTags: ["Cybersecurity Analyst", "Backend Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["Application Security", "Auth & JWT / OAuth", "PostgreSQL", "Python"],
    summary: "Static and live endpoint scanner that flags missing RLS policies, weak JWT configs, and injection risks.",
    keyFeatures: ["JWT claim analyzer", "SQL RLS policy verifier", "Severity-ranked remediation report"],
  },
  {
    id: "bp-7",
    title: "Idempotent Webhook & Event Replay Engine",
    targetRoleTags: ["Backend Engineer", "Software Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Automated Testing"],
    summary: "Reliable webhook dispatcher with exponential backoff, dead-letter queue, and replay UI.",
    keyFeatures: ["Idempotency keys", "Dead-letter inspection", "Signature verification"],
  },
  {
    id: "bp-8",
    title: "Accessible Design System & Component Kit",
    targetRoleTags: ["Frontend Engineer", "Product Designer (UI/UX)"],
    difficulty: "Intermediate",
    skillsPracticed: ["React", "TypeScript", "Tailwind CSS", "Web Accessibility", "UI/UX & Figma"],
    summary: "WCAG AA compliant component primitives with keyboard traps, focus management, and automated a11y tests.",
    keyFeatures: ["Full keyboard navigation", "Contrast verified tokens", "Storybook/preview docs"],
  },
  {
    id: "bp-9",
    title: "Log Ingestion & Anomaly ETL Pipeline",
    targetRoleTags: ["Data Engineer", "Cloud / DevOps Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["Python", "SQL", "Data Pipelines / ETL", "Docker", "PostgreSQL"],
    summary: "Idempotent batch + micro-batch log ingestion pipeline with schema validation and quarantine tables.",
    keyFeatures: ["Schema drift detection", "Dead-record quarantine", "Partitioned warehouse tables"],
  },
  {
    id: "bp-10",
    title: "Multi-Agent Research & Briefing Assistant",
    targetRoleTags: ["AI Engineer", "Product Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["LLM Engineering", "AI Agents", "TypeScript", "Next.js", "AI Evaluation"],
    summary: "Tool-calling agent that structures messy inputs into verified action plans with human-in-the-loop approval.",
    keyFeatures: ["Typed tool declarations", "Action approval cards", "Latency & token tracking"],
  },
  {
    id: "bp-11",
    title: "Smart Campus Transit & Crowd Predictor",
    targetRoleTags: ["Machine Learning Engineer", "Data Analyst"],
    difficulty: "Intermediate",
    skillsPracticed: ["Python", "Machine Learning", "Pandas & NumPy", "FastAPI", "Data Visualization"],
    summary: "Time-series regression model predicting peak bus/shuttle wait times with confidence intervals.",
    keyFeatures: ["Feature engineering calendar", "Cross-validation comparison", "FastAPI prediction endpoint"],
  },
  {
    id: "bp-12",
    title: "SQL Query Plan Visualizer & Index Advisor",
    targetRoleTags: ["Software Engineer", "Data Engineer", "Backend Engineer"],
    difficulty: "Advanced",
    skillsPracticed: ["SQL", "PostgreSQL", "DBMS Internals", "React", "TypeScript"],
    summary: "Parses PostgreSQL EXPLAIN ANALYZE JSON to highlight sequential scans and suggest composite indexes.",
    keyFeatures: ["Execution tree graph", "Hotspot cost breakdown", "Index DDL suggestions"],
  },
  {
    id: "bp-13",
    title: "Zero-Downtime CI/CD Canary Deployer",
    targetRoleTags: ["Cloud / DevOps Engineer", "Platform / SRE Engineer"],
    difficulty: "Advanced",
    skillsPracticed: ["Docker", "CI/CD Pipelines", "Shell / Bash", "Kubernetes", "Computer Networks"],
    summary: "Automates progressive traffic shifting and instant rollback when error-rate SLOs breach.",
    keyFeatures: ["Health check probes", "Automated rollback trigger", "Deployment audit log"],
  },
  {
    id: "bp-14",
    title: "Interactive DSA Algorithm & Tree Visualizer",
    targetRoleTags: ["Software Engineer", "Frontend Engineer"],
    difficulty: "Beginner",
    skillsPracticed: ["DSA", "React", "TypeScript", "State & Performance"],
    summary: "Step-by-step interactive canvas for Binary Trees, Dijkstra, and Dynamic Programming tables.",
    keyFeatures: ["Step forward/backward", "Complexity callout", "Custom input builder"],
  },
  {
    id: "bp-15",
    title: "Product Experimentation & Feature Flag Console",
    targetRoleTags: ["Product Engineer", "Full Stack Developer", "Associate Product Manager"],
    difficulty: "Intermediate",
    skillsPracticed: ["Next.js", "TypeScript", "PostgreSQL", "Product Thinking", "Statistics & A/B Testing"],
    summary: "Percentage rollout flags coupled with conversion metric tracking and guardrail alerts.",
    keyFeatures: ["Deterministic user bucketing", "Funnel lift chart", "Kill-switch audit trail"],
  },
  {
    id: "bp-16",
    title: "Hybrid Reranking Benchmark Harness",
    targetRoleTags: ["AI Research Engineer", "AI Engineer"],
    difficulty: "Advanced",
    skillsPracticed: ["Python", "PyTorch", "NLP & Transformers", "AI Evaluation", "Technical Writing"],
    summary: "Reproducible ablation benchmark comparing dense embeddings, BM25, and cross-encoder reranking.",
    keyFeatures: ["MRR & NDCG metrics", "Latency vs recall curve", "Markdown ablation report"],
  },
  {
    id: "bp-17",
    title: "Encrypted Passwordless Auth Microservice",
    targetRoleTags: ["Cybersecurity Analyst", "Backend Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["Auth & JWT / OAuth", "Application Security", "Node.js", "PostgreSQL", "Automated Testing"],
    summary: "Short-lived token exchange with rotating refresh tokens, device tracking, and replay protection.",
    keyFeatures: ["Token rotation & revocation", "Brute-force throttling", "Security test suite"],
  },
  {
    id: "bp-18",
    title: "SLI/SLO Incident Timeline & Runbook Hub",
    targetRoleTags: ["Platform / SRE Engineer", "Cloud / DevOps Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["Go", "Docker", "Operating Systems", "Technical Writing", "System Design"],
    summary: "Tracks error-budget burn rates and links alerts directly to runnable diagnostic checklists.",
    keyFeatures: ["Error budget burn math", "Postmortem template", "Alert deduplication"],
  },
  {
    id: "bp-19",
    title: "Mobile-First Student Budget & Split Ledger",
    targetRoleTags: ["Product Designer (UI/UX)", "Full Stack Developer"],
    difficulty: "Beginner",
    skillsPracticed: ["UI/UX & Figma", "React", "Tailwind CSS", "SQL", "Web Accessibility"],
    summary: "Clean expense splitting and recurring subscription tracker built from user usability interviews.",
    keyFeatures: ["Minimal-tap expense entry", "Debt simplification graph", "Accessible high-contrast UI"],
  },
  {
    id: "bp-20",
    title: "GraphQL Federation & Caching Playground",
    targetRoleTags: ["Full Stack Developer", "Backend Engineer"],
    difficulty: "Intermediate",
    skillsPracticed: ["GraphQL", "TypeScript", "Node.js", "Redis", "REST APIs"],
    summary: "Unifies Users, Orders, and Reviews subgraphs behind a typed gateway with dataloader batching.",
    keyFeatures: ["N+1 query prevention", "Response cache directives", "Schema contract checks"],
  },
];
