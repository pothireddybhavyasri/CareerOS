import type { SkillDefinition } from "@/types/career";

export const SKILLS_CATALOG: SkillDefinition[] = [
  // Programming (10)
  { id: "skill-java", name: "Java", category: "Programming", description: "Object-oriented backend & DSA programming", tags: ["oop", "backend", "dsa"] },
  { id: "skill-js", name: "JavaScript", category: "Programming", description: "Core web and async runtime language", tags: ["web", "frontend", "node"] },
  { id: "skill-ts", name: "TypeScript", category: "Programming", description: "Statically typed JavaScript for scalable apps", tags: ["web", "frontend", "backend"] },
  { id: "skill-python", name: "Python", category: "Programming", description: "Scripting, backend APIs, data & AI engineering", tags: ["ai", "data", "backend"] },
  { id: "skill-cpp", name: "C++", category: "Programming", description: "Systems programming and competitive DSA", tags: ["systems", "dsa"] },
  { id: "skill-go", name: "Go", category: "Programming", description: "Concurrent cloud services and CLI tooling", tags: ["cloud", "backend"] },
  { id: "skill-rust", name: "Rust", category: "Programming", description: "Memory-safe high-performance systems", tags: ["systems", "security"] },
  { id: "skill-bash", name: "Shell / Bash", category: "Programming", description: "Linux automation and developer workflows", tags: ["devops", "linux"] },
  { id: "skill-oop", name: "OOP & Design Patterns", category: "Programming", description: "Clean modular architecture and SOLID principles", tags: ["architecture", "java"] },
  { id: "skill-testing", name: "Automated Testing", category: "Programming", description: "Unit, integration, and end-to-end test suites", tags: ["qa", "ci"] },

  // Frontend (7)
  { id: "skill-html", name: "HTML", category: "Frontend", description: "Semantic accessible document structure", tags: ["web", "a11y"] },
  { id: "skill-css", name: "CSS", category: "Frontend", description: "Responsive layout, grid, flexbox & styling", tags: ["web", "ui"] },
  { id: "skill-react", name: "React", category: "Frontend", description: "Component architecture, hooks & state management", tags: ["web", "frontend"] },
  { id: "skill-nextjs", name: "Next.js", category: "Frontend", description: "Full-stack React framework with App Router & SSR", tags: ["react", "fullstack"] },
  { id: "skill-tailwind", name: "Tailwind CSS", category: "Frontend", description: "Utility-first design system implementation", tags: ["css", "ui"] },
  { id: "skill-a11y", name: "Web Accessibility", category: "Frontend", description: "WCAG contrast, ARIA & keyboard navigation", tags: ["ux", "frontend"] },
  { id: "skill-state", name: "State & Performance", category: "Frontend", description: "Caching, optimistic UI & bundle optimization", tags: ["react", "perf"] },

  // Backend (7)
  { id: "skill-nodejs", name: "Node.js", category: "Backend", description: "Event-driven server runtime for APIs", tags: ["js", "backend"] },
  { id: "skill-rest", name: "REST APIs", category: "Backend", description: "Resource modeling, status codes & validation", tags: ["api", "backend"] },
  { id: "skill-graphql", name: "GraphQL", category: "Backend", description: "Typed schema queries and resolvers", tags: ["api", "backend"] },
  { id: "skill-spring", name: "Spring Boot", category: "Backend", description: "Enterprise Java microservices & REST APIs", tags: ["java", "backend"] },
  { id: "skill-fastapi", name: "FastAPI", category: "Backend", description: "Typed high-speed Python API services", tags: ["python", "ai"] },
  { id: "skill-auth", name: "Auth & JWT / OAuth", category: "Backend", description: "Session security, RBAC & OAuth2 flows", tags: ["security", "api"] },
  { id: "skill-websockets", name: "WebSockets & Realtime", category: "Backend", description: "Bidirectional streaming and live updates", tags: ["realtime", "api"] },

  // Database (5)
  { id: "skill-sql", name: "SQL", category: "Database", description: "Joins, indexing, transactions & query tuning", tags: ["db", "data"] },
  { id: "skill-postgres", name: "PostgreSQL", category: "Database", description: "Relational schema design, RLS & JSONB", tags: ["sql", "supabase"] },
  { id: "skill-mongodb", name: "MongoDB", category: "Database", description: "Document modeling and aggregation pipelines", tags: ["nosql", "backend"] },
  { id: "skill-redis", name: "Redis", category: "Database", description: "In-memory caching, rate limiting & queues", tags: ["cache", "system-design"] },
  { id: "skill-vectordb", name: "Vector Databases", category: "Database", description: "Semantic indexing with pgvector/Pinecone", tags: ["ai", "rag"] },

  // CS Fundamentals (6)
  { id: "skill-dsa", name: "DSA", category: "CS Fundamentals", description: "Arrays, trees, graphs, DP & complexity analysis", tags: ["algorithms", "interviews"] },
  { id: "skill-sysdesign", name: "System Design", category: "CS Fundamentals", description: "Scalability, load balancing, caching & queues", tags: ["architecture", "interviews"] },
  { id: "skill-os", name: "Operating Systems", category: "CS Fundamentals", description: "Processes, threads, memory & concurrency", tags: ["cs", "systems"] },
  { id: "skill-networks", name: "Computer Networks", category: "CS Fundamentals", description: "HTTP, TLS, DNS, TCP/IP & CDNs", tags: ["cs", "web"] },
  { id: "skill-dbms", name: "DBMS Internals", category: "CS Fundamentals", description: "Normalization, ACID, B-trees & locking", tags: ["cs", "sql"] },
  { id: "skill-concurrency", name: "Concurrency", category: "CS Fundamentals", description: "Async patterns, locks & worker pools", tags: ["backend", "systems"] },

  // AI/ML (7)
  { id: "skill-ml", name: "Machine Learning", category: "AI/ML", description: "Supervised/unsupervised models & evaluation", tags: ["ai", "python"] },
  { id: "skill-pytorch", name: "PyTorch", category: "AI/ML", description: "Deep learning tensors, training & fine-tuning", tags: ["dl", "ai"] },
  { id: "skill-llm", name: "LLM Engineering", category: "AI/ML", description: "Prompting, tool calling & structured outputs", tags: ["gemini", "ai"] },
  { id: "skill-rag", name: "RAG Systems", category: "AI/ML", description: "Chunking, embeddings, hybrid retrieval & evals", tags: ["ai", "search"] },
  { id: "skill-nlp", name: "NLP & Transformers", category: "AI/ML", description: "Tokenization, attention & sequence modeling", tags: ["ai", "ml"] },
  { id: "skill-evals", name: "AI Evaluation", category: "AI/ML", description: "Benchmarking accuracy, latency & hallucination rates", tags: ["ai", "qa"] },
  { id: "skill-agents", name: "AI Agents", category: "AI/ML", description: "Planning, function calling & state grounding", tags: ["ai", "automation"] },

  // Data (4)
  { id: "skill-pandas", name: "Pandas & NumPy", category: "Data", description: "Tabular data cleaning and vectorized analysis", tags: ["python", "data"] },
  { id: "skill-dataviz", name: "Data Visualization", category: "Data", description: "Decision-ready charts and storytelling", tags: ["analytics", "bi"] },
  { id: "skill-stats", name: "Statistics & A/B Testing", category: "Data", description: "Hypothesis testing, confidence & distributions", tags: ["data", "ml"] },
  { id: "skill-etl", name: "Data Pipelines / ETL", category: "Data", description: "Ingestion, transformation & warehouse modeling", tags: ["data", "sql"] },

  // Cloud/DevOps (5)
  { id: "skill-git", name: "Git", category: "Cloud/DevOps", description: "Branching, rebasing, PR reviews & workflows", tags: ["vcs", "collab"] },
  { id: "skill-docker", name: "Docker", category: "Cloud/DevOps", description: "Containerized builds and multi-stage images", tags: ["devops", "cloud"] },
  { id: "skill-k8s", name: "Kubernetes", category: "Cloud/DevOps", description: "Container orchestration, pods & deployments", tags: ["cloud", "devops"] },
  { id: "skill-cicd", name: "CI/CD Pipelines", category: "Cloud/DevOps", description: "Automated lint, test & deployment workflows", tags: ["devops", "github"] },
  { id: "skill-cloud", name: "Cloud Architecture (AWS/GCP)", category: "Cloud/DevOps", description: "Compute, IAM, storage & cost governance", tags: ["cloud", "infra"] },

  // Security (2)
  { id: "skill-appsec", name: "Application Security", category: "Security", description: "OWASP Top 10, input sanitization & RLS", tags: ["security", "web"] },
  { id: "skill-threat", name: "Threat Modeling", category: "Security", description: "Attack surface analysis & secure defaults", tags: ["security", "architecture"] },

  // Product & Design (3)
  { id: "skill-product", name: "Product Thinking", category: "Product & Design", description: "Problem framing, user journeys & metrics", tags: ["product", "ux"] },
  { id: "skill-figma", name: "UI/UX & Figma", category: "Product & Design", description: "Wireframing, design tokens & prototyping", tags: ["design", "ui"] },
  { id: "skill-techwriting", name: "Technical Writing", category: "Product & Design", description: "Clear READMEs, RFCs & architecture docs", tags: ["docs", "communication"] },
];
