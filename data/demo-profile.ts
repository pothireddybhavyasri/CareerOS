import type { StudentProfile, UserSkill } from "@/types/career";

export const DEMO_STUDENT_PROFILE: StudentProfile = {
  id: "demo-profile-bhavya",
  name: "Bhavya Sri",
  email: "bhavya.sri@careeros.demo",
  college: "ACE Engineering College, Hyderabad",
  degree: "B.Tech Computer Science Engineering",
  year: "3rd Year",
  location: "Hyderabad, India",
  preferredIndustry: "Cloud & AI SaaS",
  preferredLocation: "Hyderabad / Bengaluru / Remote",
  preferredWorkStyle: "Builder",
  targetRoleId: "role-swe",
  targetRoleTitle: "Software Engineer",
  targetCompanies: ["Google", "Atlassian", "Razorpay", "Microsoft"],
  interests: ["AI", "Full Stack Development", "DSA", "Product Engineering"],
  strengths: [
    "Full-stack React & API prototyping",
    "Translating ambiguous user needs into working products",
    "Java & Python problem solving",
  ],
  weaknesses: [
    "Advanced trees, graphs & dynamic programming speed",
    "Distributed system design depth",
    "Automated integration testing coverage",
  ],
  preferredSubjects: ["Data Structures", "Web Systems", "Database Management", "Applied AI"],
  goals:
    "Secure a high-impact Software Engineering internship and build production-grade full-stack & AI systems.",
  headline:
    "3rd-Year CSE Student | Full-Stack & Applied AI Builder (React, Java, Python, SQL)",
  about:
    "Computer Science undergraduate at ACE Engineering College building practical engineering systems including CloudCost Guardian, Procurement Pilot, and Student Task Manager. Passionate about clean backend APIs, developer productivity, and applied AI workflows.",
  githubUrl: "https://github.com/pothireddybhavyasri",
  linkedinUrl: "https://linkedin.com/in/bhavya-sri-demo",
  portfolioUrl: "https://bhavyasri-portfolio.demo",
  experienceSummary:
    "Led technical architecture for 3 full-stack student and hackathon engineering builds; built REST APIs, database schemas, and cloud cost monitoring workflows.",
  certifications: [
    "AWS Cloud Practitioner Essentials (Demo)",
    "Problem Solving & Data Structures Track",
  ],
  achievements: [
    "Built CloudCost Guardian cloud telemetry prototype",
    "Shipped Procurement Pilot & Student Task Manager",
    "Hackathon Finalist — ACE Engineering College",
  ],
  onboardingCompleted: true,
  isDemo: true,
  updatedAt: "2026-12-01T10:00:00.000Z",
};

export const DEMO_USER_SKILLS: UserSkill[] = [
  { skillId: "skill-java", name: "Java", category: "Programming", level: "Intermediate" },
  { skillId: "skill-js", name: "JavaScript", category: "Programming", level: "Intermediate" },
  { skillId: "skill-html", name: "HTML", category: "Frontend", level: "Advanced" },
  { skillId: "skill-css", name: "CSS", category: "Frontend", level: "Intermediate" },
  { skillId: "skill-react", name: "React", category: "Frontend", level: "Intermediate" },
  { skillId: "skill-sql", name: "SQL", category: "Database", level: "Intermediate" },
  { skillId: "skill-python", name: "Python", category: "Programming", level: "Intermediate" },
  { skillId: "skill-git", name: "Git", category: "Cloud/DevOps", level: "Intermediate" },
  { skillId: "skill-mongodb", name: "MongoDB", category: "Database", level: "Beginner" },
];
