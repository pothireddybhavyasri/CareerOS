import type { CareerRole } from "@/types/career";

export const CAREER_ROLES_CATALOG: CareerRole[] = [
  {
    id: "role-swe",
    title: "Software Engineer",
    slug: "software-engineer",
    category: "Software Engineering",
    summary:
      "Design, build, test, and scale reliable software products across backend services, web interfaces, and data stores.",
    dayInLife:
      "Write modular code, review pull requests, debug production issues, collaborate on API contracts, and optimize performance.",
    typicalStage: "SDE Intern / Entry SDE-1",
    estimatedPrepWeeks: 10,
    requiredSkills: [
      { skillId: "skill-java", skillName: "Java", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-js", skillName: "JavaScript", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-react", skillName: "React", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-sql", skillName: "SQL", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-git", skillName: "Git", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-dsa", skillName: "DSA", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-rest", skillName: "REST APIs", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-sysdesign", skillName: "System Design", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-testing", skillName: "Automated Testing", requiredLevel: "Intermediate", weight: 6 },
    ],
    recommendedProjects: [
      "CloudCost Guardian with Redis rate-limiting and automated API tests",
      "Distributed URL Shortener or Task Queue Service",
    ],
    interviewFocus: ["Trees, Graphs & DP", "REST API design", "Database indexing", "Project architecture deep-dive"],
  },
  {
    id: "role-ai",
    title: "AI Engineer",
    slug: "ai-engineer",
    category: "AI/ML",
    summary:
      "Build production AI applications combining LLMs, RAG pipelines, agentic tool calling, evaluation harnesses, and scalable APIs.",
    dayInLife:
      "Design structured-output prompts, tune retrieval quality, implement evaluation suites, and ship reliable AI features.",
    typicalStage: "Applied AI Intern / Junior AI Engineer",
    estimatedPrepWeeks: 12,
    requiredSkills: [
      { skillId: "skill-python", skillName: "Python", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-llm", skillName: "LLM Engineering", requiredLevel: "Intermediate", weight: 10 },
      { skillId: "skill-rag", skillName: "RAG Systems", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-vectordb", skillName: "Vector Databases", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-evals", skillName: "AI Evaluation", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-fastapi", skillName: "FastAPI", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-agents", skillName: "AI Agents", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-sql", skillName: "SQL", requiredLevel: "Intermediate", weight: 6 },
      { skillId: "skill-git", skillName: "Git", requiredLevel: "Intermediate", weight: 6 },
    ],
    recommendedProjects: [
      "Evaluation-driven RAG assistant with citation grounding",
      "Multi-tool AI cost & anomaly analyzer for CloudCost Guardian",
    ],
    interviewFocus: ["RAG chunking & retrieval", "LLM latency vs accuracy", "Eval metrics", "Python API design"],
  },
  {
    id: "role-fullstack",
    title: "Full Stack Developer",
    slug: "full-stack-developer",
    category: "Software Engineering",
    summary:
      "Own features end-to-end from accessible React/Next.js interfaces to authenticated APIs and PostgreSQL schemas.",
    dayInLife:
      "Build responsive UI flows, wire server actions/REST endpoints, enforce database constraints, and deploy to cloud platforms.",
    typicalStage: "Full Stack Intern / Junior Engineer",
    estimatedPrepWeeks: 9,
    requiredSkills: [
      { skillId: "skill-ts", skillName: "TypeScript", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-react", skillName: "React", requiredLevel: "Advanced", weight: 9 },
      { skillId: "skill-nextjs", skillName: "Next.js", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-nodejs", skillName: "Node.js", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-postgres", skillName: "PostgreSQL", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-rest", skillName: "REST APIs", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-auth", skillName: "Auth & JWT / OAuth", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-git", skillName: "Git", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "Procurement Pilot with role-based auth and Postgres audit logs",
      "Real-time collaborative Student Task Manager",
    ],
    interviewFocus: ["React state & rendering", "Auth flows", "SQL joins & indexes", "End-to-end debugging"],
  },
  {
    id: "role-backend",
    title: "Backend Engineer",
    slug: "backend-engineer",
    category: "Software Engineering",
    summary:
      "Architect resilient APIs, distributed workers, caching layers, and high-throughput database schemas.",
    dayInLife:
      "Profile slow queries, implement idempotent endpoints, design message queues, and harden service reliability.",
    typicalStage: "Backend Intern / SDE-1",
    estimatedPrepWeeks: 11,
    requiredSkills: [
      { skillId: "skill-java", skillName: "Java", requiredLevel: "Advanced", weight: 9 },
      { skillId: "skill-spring", skillName: "Spring Boot", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-sql", skillName: "SQL", requiredLevel: "Advanced", weight: 9 },
      { skillId: "skill-postgres", skillName: "PostgreSQL", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-redis", skillName: "Redis", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-rest", skillName: "REST APIs", requiredLevel: "Advanced", weight: 9 },
      { skillId: "skill-sysdesign", skillName: "System Design", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-docker", skillName: "Docker", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "Idempotent Webhook & Billing Engine in Java/Spring or Node",
      "Rate-limited API Gateway with Redis",
    ],
    interviewFocus: ["Concurrency & locking", "SQL optimization", "Caching strategies", "System design"],
  },
  {
    id: "role-frontend",
    title: "Frontend Engineer",
    slug: "frontend-engineer",
    category: "Software Engineering",
    summary:
      "Craft fast, accessible, resilient web experiences with strong design-system engineering and browser performance mastery.",
    dayInLife:
      "Implement accessible interactive components, optimize Core Web Vitals, manage client cache, and collaborate with designers.",
    typicalStage: "Frontend Intern / Junior UI Engineer",
    estimatedPrepWeeks: 8,
    requiredSkills: [
      { skillId: "skill-html", skillName: "HTML", requiredLevel: "Advanced", weight: 8 },
      { skillId: "skill-css", skillName: "CSS", requiredLevel: "Advanced", weight: 8 },
      { skillId: "skill-js", skillName: "JavaScript", requiredLevel: "Advanced", weight: 9 },
      { skillId: "skill-ts", skillName: "TypeScript", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-react", skillName: "React", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-a11y", skillName: "Web Accessibility", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-state", skillName: "State & Performance", requiredLevel: "Intermediate", weight: 8 },
    ],
    recommendedProjects: [
      "Accessible Design System & Data Grid Library",
      "Performance-audited Next.js Dashboard",
    ],
    interviewFocus: ["Event loop & closures", "React reconciliation", "Accessibility", "CSS layout"],
  },
  {
    id: "role-data-analyst",
    title: "Data Analyst",
    slug: "data-analyst",
    category: "Data",
    summary:
      "Transform raw product and business datasets into clear metrics, cohort analyses, and executive visualizations.",
    dayInLife:
      "Write complex SQL queries, clean datasets in Python, design KPI dashboards, and run A/B experiment readouts.",
    typicalStage: "Data Analyst Intern / Junior Analyst",
    estimatedPrepWeeks: 8,
    requiredSkills: [
      { skillId: "skill-sql", skillName: "SQL", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-python", skillName: "Python", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-pandas", skillName: "Pandas & NumPy", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-dataviz", skillName: "Data Visualization", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-stats", skillName: "Statistics & A/B Testing", requiredLevel: "Intermediate", weight: 8 },
    ],
    recommendedProjects: [
      "Cloud Spend Anomaly & Cohort Analytics Notebook for CloudCost Guardian",
      "E-Commerce Funnel & Retention SQL Case Study",
    ],
    interviewFocus: ["Window functions in SQL", "Metric definition", "A/B test pitfalls", "Data cleaning"],
  },
  {
    id: "role-ml",
    title: "Machine Learning Engineer",
    slug: "ml-engineer",
    category: "AI/ML",
    summary:
      "Train, evaluate, and deploy predictive ML and deep learning models with reproducible feature and serving pipelines.",
    dayInLife:
      "Curate training sets, run feature engineering, benchmark PyTorch/scikit-learn models, and monitor inference drift.",
    typicalStage: "ML Intern / Junior ML Engineer",
    estimatedPrepWeeks: 14,
    requiredSkills: [
      { skillId: "skill-python", skillName: "Python", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-ml", skillName: "Machine Learning", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-pytorch", skillName: "PyTorch", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-pandas", skillName: "Pandas & NumPy", requiredLevel: "Advanced", weight: 8 },
      { skillId: "skill-stats", skillName: "Statistics & A/B Testing", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-docker", skillName: "Docker", requiredLevel: "Intermediate", weight: 6 },
    ],
    recommendedProjects: [
      "Time-series cloud cost forecasting service with FastAPI & Docker",
      "End-to-end NLP classification benchmark with error analysis",
    ],
    interviewFocus: ["Bias-variance tradeoff", "Loss functions & regularization", "Feature leakage", "Model serving"],
  },
  {
    id: "role-data-eng",
    title: "Data Engineer",
    slug: "data-engineer",
    category: "Data",
    summary:
      "Build reliable batch and streaming ETL pipelines, warehouse schemas, and data quality checks.",
    dayInLife:
      "Model star schemas, orchestrate Python/SQL jobs, optimize partitioned tables, and prevent pipeline failures.",
    typicalStage: "Data Engineering Intern",
    estimatedPrepWeeks: 11,
    requiredSkills: [
      { skillId: "skill-sql", skillName: "SQL", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-python", skillName: "Python", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-etl", skillName: "Data Pipelines / ETL", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-postgres", skillName: "PostgreSQL", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-cloud", skillName: "Cloud Architecture (AWS/GCP)", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-docker", skillName: "Docker", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "Automated Telemetry Ingestion & Warehouse Pipeline",
      "Idempotent CSV-to-Postgres Data Quality Orchestrator",
    ],
    interviewFocus: ["Data modeling", "Idempotency & backfills", "SQL query plans", "Distributed storage"],
  },
  {
    id: "role-cloud",
    title: "Cloud / DevOps Engineer",
    slug: "cloud-devops-engineer",
    category: "Cloud/DevOps",
    summary:
      "Automate deployments, container orchestration, observability, and cloud cost/security governance.",
    dayInLife:
      "Write CI/CD workflows, containerize microservices, manage cloud IAM, and cut wasted compute spend.",
    typicalStage: "Cloud / DevOps Intern",
    estimatedPrepWeeks: 10,
    requiredSkills: [
      { skillId: "skill-cloud", skillName: "Cloud Architecture (AWS/GCP)", requiredLevel: "Intermediate", weight: 10 },
      { skillId: "skill-docker", skillName: "Docker", requiredLevel: "Advanced", weight: 9 },
      { skillId: "skill-k8s", skillName: "Kubernetes", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-cicd", skillName: "CI/CD Pipelines", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-bash", skillName: "Shell / Bash", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-git", skillName: "Git", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-networks", skillName: "Computer Networks", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "CloudCost Guardian automated FinOps alert & rightsizing engine",
      "Zero-downtime Docker + GitHub Actions CI/CD deployment pipeline",
    ],
    interviewFocus: ["Docker layers & networking", "CI/CD rollback strategies", "IAM least privilege", "Linux debugging"],
  },
  {
    id: "role-security",
    title: "Cybersecurity Analyst",
    slug: "cybersecurity-analyst",
    category: "Cybersecurity",
    summary:
      "Protect web apps, APIs, and cloud infrastructure through threat modeling, vulnerability triage, and secure coding.",
    dayInLife:
      "Audit auth flows and RLS policies, review dependency advisories, model attack paths, and guide fixes.",
    typicalStage: "AppSec / Security Intern",
    estimatedPrepWeeks: 11,
    requiredSkills: [
      { skillId: "skill-appsec", skillName: "Application Security", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-threat", skillName: "Threat Modeling", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-networks", skillName: "Computer Networks", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-auth", skillName: "Auth & JWT / OAuth", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-python", skillName: "Python", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-bash", skillName: "Shell / Bash", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "Automated OWASP header & JWT misconfiguration scanner",
      "Supabase RLS & API authorization audit suite",
    ],
    interviewFocus: ["OWASP Top 10", "Auth & CSRF/XSS defenses", "TLS handshake", "Incident triage"],
  },
  {
    id: "role-product-eng",
    title: "Product Engineer",
    slug: "product-engineer",
    category: "Product",
    summary:
      "Blend full-stack velocity with strong product judgment to ship high-leverage user-facing features rapidly.",
    dayInLife:
      "Talk to users, scope lean MVPs, instrument product funnels, and iterate across UI, API, and AI layers.",
    typicalStage: "Product Engineering Intern",
    estimatedPrepWeeks: 9,
    requiredSkills: [
      { skillId: "skill-react", skillName: "React", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-ts", skillName: "TypeScript", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-nextjs", skillName: "Next.js", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-product", skillName: "Product Thinking", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-sql", skillName: "SQL", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-llm", skillName: "LLM Engineering", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "Procurement Pilot end-to-end workflow with usage analytics",
      "Interactive student onboarding funnel with A/B telemetry",
    ],
    interviewFocus: ["Product tradeoffs", "Rapid full-stack execution", "User empathy", "Metrics instrumentation"],
  },
  {
    id: "role-apm",
    title: "Associate Product Manager",
    slug: "associate-product-manager",
    category: "Product",
    summary:
      "Define product strategy, prioritize roadmaps from user evidence, and align engineering and design teams.",
    dayInLife:
      "Conduct user interviews, write crisp PRDs, analyze retention cohorts, and guide sprint prioritization.",
    typicalStage: "APM Intern / Rotational APM",
    estimatedPrepWeeks: 8,
    requiredSkills: [
      { skillId: "skill-product", skillName: "Product Thinking", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-sql", skillName: "SQL", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-stats", skillName: "Statistics & A/B Testing", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-dataviz", skillName: "Data Visualization", requiredLevel: "Intermediate", weight: 7 },
      { skillId: "skill-techwriting", skillName: "Technical Writing", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-figma", skillName: "UI/UX & Figma", requiredLevel: "Beginner", weight: 6 },
    ],
    recommendedProjects: [
      "CareerOS product teardown & activation funnel case study",
      "Procurement Pilot PRD + metrics dashboard",
    ],
    interviewFocus: ["Product sense", "Root-cause analysis", "Prioritization frameworks", "Estimation"],
  },
  {
    id: "role-uiux",
    title: "Product Designer (UI/UX)",
    slug: "product-designer",
    category: "Design",
    summary:
      "Design intuitive workflows, accessible component libraries, and clear information hierarchies for web and mobile products.",
    dayInLife:
      "Map user flows, build interactive Figma prototypes, run usability tests, and partner with frontend engineers.",
    typicalStage: "Product Design Intern",
    estimatedPrepWeeks: 8,
    requiredSkills: [
      { skillId: "skill-figma", skillName: "UI/UX & Figma", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-product", skillName: "Product Thinking", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-a11y", skillName: "Web Accessibility", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-html", skillName: "HTML", requiredLevel: "Intermediate", weight: 6 },
      { skillId: "skill-css", skillName: "CSS", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "Design System & Interactive Prototype for Student Task Manager",
      "Accessibility-first Career Command Center Redesign",
    ],
    interviewFocus: ["Portfolio walkthrough", "App critique", "Design systems", "Accessibility edge cases"],
  },
  {
    id: "role-ai-research",
    title: "AI Research Engineer",
    slug: "ai-research-engineer",
    category: "Research",
    summary:
      "Prototype novel model architectures, reasoning benchmarks, and agent evaluation methodologies from papers to code.",
    dayInLife:
      "Reproduce research baselines in PyTorch, design ablation experiments, analyze failure modes, and publish findings.",
    typicalStage: "Research Intern",
    estimatedPrepWeeks: 14,
    requiredSkills: [
      { skillId: "skill-python", skillName: "Python", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-pytorch", skillName: "PyTorch", requiredLevel: "Advanced", weight: 10 },
      { skillId: "skill-nlp", skillName: "NLP & Transformers", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-evals", skillName: "AI Evaluation", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-stats", skillName: "Statistics & A/B Testing", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-techwriting", skillName: "Technical Writing", requiredLevel: "Intermediate", weight: 7 },
    ],
    recommendedProjects: [
      "Ablation study on hybrid retrieval vs reranking for technical QA",
      "Transformer fine-tuning & calibration notebook",
    ],
    interviewFocus: ["Attention mechanics", "Optimization math", "Experimental rigor", "Paper critique"],
  },
  {
    id: "role-platform",
    title: "Platform / SRE Engineer",
    slug: "platform-sre-engineer",
    category: "Cloud/DevOps",
    summary:
      "Engineer developer platforms, SLO monitoring, incident resilience, and high-availability cloud infrastructure.",
    dayInLife:
      "Build internal CLI/automation tools, define SLIs/SLOs, automate incident runbooks, and optimize cluster reliability.",
    typicalStage: "SRE Intern",
    estimatedPrepWeeks: 12,
    requiredSkills: [
      { skillId: "skill-go", skillName: "Go", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-python", skillName: "Python", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-docker", skillName: "Docker", requiredLevel: "Advanced", weight: 9 },
      { skillId: "skill-k8s", skillName: "Kubernetes", requiredLevel: "Intermediate", weight: 9 },
      { skillId: "skill-os", skillName: "Operating Systems", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-networks", skillName: "Computer Networks", requiredLevel: "Intermediate", weight: 8 },
      { skillId: "skill-sysdesign", skillName: "System Design", requiredLevel: "Intermediate", weight: 8 },
    ],
    recommendedProjects: [
      "Service health & latency SLO monitor with automated alerts",
      "Containerized fault-injection lab",
    ],
    interviewFocus: ["Linux troubleshooting", "SLI/SLO math", "Distributed failure modes", "Networking"],
  },
];
