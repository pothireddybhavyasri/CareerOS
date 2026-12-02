export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export type SkillCategory =
  | "Programming"
  | "Frontend"
  | "Backend"
  | "AI/ML"
  | "Data"
  | "Cloud/DevOps"
  | "Database"
  | "CS Fundamentals"
  | "Security"
  | "Product & Design";

export interface SkillDefinition {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  tags: string[];
}

export interface UserSkill {
  skillId: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  verifiedByProjectIds?: string[];
  lastPracticedAt?: string;
}

export interface CareerRoleSkillRequirement {
  skillId: string;
  skillName: string;
  requiredLevel: SkillLevel;
  weight: number; // 1-10 importance
}

export interface CareerRole {
  id: string;
  title: string;
  slug: string;
  category:
    | "Software Engineering"
    | "AI/ML"
    | "Data"
    | "Cloud/DevOps"
    | "Cybersecurity"
    | "Product"
    | "Design"
    | "Research";
  summary: string;
  dayInLife: string;
  typicalStage: string;
  estimatedPrepWeeks: number;
  requiredSkills: CareerRoleSkillRequirement[];
  recommendedProjects: string[];
  interviewFocus: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  degree: string;
  year: string;
  location: string;
  preferredIndustry: string;
  preferredLocation: string;
  preferredWorkStyle: "Builder" | "Researcher" | "Analyst" | "Hybrid" | "Collaborator";
  targetRoleId: string;
  targetRoleTitle: string;
  targetCompanies: string[];
  interests: string[];
  strengths: string[];
  weaknesses: string[];
  preferredSubjects: string[];
  goals: string;
  headline: string;
  about: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  experienceSummary: string;
  certifications: string[];
  achievements: string[];
  onboardingCompleted: boolean;
  isDemo: boolean;
  updatedAt: string;
}

export type RoadmapNodeStatus = "not_started" | "in_progress" | "completed";

export interface RoadmapNode {
  id: string;
  title: string;
  skillId: string;
  category: string;
  order: number;
  currentLevel: SkillLevel | "None";
  targetLevel: SkillLevel;
  gapSummary: string;
  whyItMatters: string;
  estimatedHours: number;
  status: RoadmapNodeStatus;
  resourceIds: string[];
  recommendedProjectTitle: string;
  interviewQuestions: string[];
  prerequisites: string[];
}

export type ResourceType = "Course" | "Documentation" | "Interactive" | "Video" | "Project Guide" | "Practice";

export interface LearningResource {
  id: string;
  title: string;
  source: string;
  type: ResourceType;
  difficulty: SkillLevel;
  durationMinutes: number;
  skillId: string;
  skillName: string;
  url: string;
  reasonTemplate: string;
  pathSteps?: string[];
}

export type LearningStatus = "not_started" | "in_progress" | "completed";

export interface LearningProgressItem {
  resourceId: string;
  status: LearningStatus;
  bookmarked: boolean;
  minutesLogged: number;
  updatedAt: string;
}

export interface ProjectAnalysis {
  technicalDepth: number; // 0-100
  resumeValue: number; // 0-100
  portfolioValue: number; // 0-100
  interviewValue: number; // 0-100
  strengths: string[];
  improvements: Array<{
    area: "authentication" | "APIs" | "testing" | "deployment" | "analytics" | "performance" | "documentation";
    recommendation: string;
    priority: "High" | "Medium" | "Low";
  }>;
  resumeBullets: string[];
  githubReadmeDraft: string;
  portfolioDescription: string;
  interviewQuestions: string[];
  projectExplanation: string;
  technologyExplanation: string;
  source: "gemini" | "deterministic";
}

export interface StudentProject {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  role: string;
  features: string[];
  challenges: string;
  outcomes: string;
  status: "In Progress" | "Completed" | "Polishing";
  analysis?: ProjectAnalysis;
  updatedAt: string;
}

export type OpportunityCategory =
  | "Internships"
  | "Jobs"
  | "Hackathons"
  | "Competitions"
  | "Scholarships"
  | "Events";

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  category: OpportunityCategory;
  location: string;
  mode: "Remote" | "Hybrid" | "On-site";
  deadline: string;
  requiredSkills: string[];
  targetRoleTags: string[];
  description: string;
  applyUrl: string;
  isDemo: boolean;
}

export interface OpportunityMatch {
  opportunity: Opportunity;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  whyMatches: string;
  whatToImprove: string;
  howToPrepare: string[];
}

export type ApplicationStatus =
  | "Saved"
  | "Applied"
  | "Assessment"
  | "Interview"
  | "Final Round"
  | "Offer"
  | "Rejected";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  appliedDate: string;
  deadline: string;
  resumeVersion: string;
  atsScore: number;
  notes: string;
  status: ApplicationStatus;
  nextAction: string;
  opportunityId?: string;
}

export interface ResumeVersion {
  id: string;
  name: string;
  targetRole: string;
  headline: string;
  summary: string;
  linkedinSummary: string;
  bullets: string[];
  identityScore: number;
  createdAt: string;
}

export interface InterviewQuestion {
  id: string;
  roleSlug: string;
  company: string;
  difficulty: SkillLevel;
  kind: "Technical" | "Behavioral" | "System Design" | "Project Deep-Dive";
  question: string;
  keyConcepts: string[];
  sampleStrongPoints: string[];
}

export interface InterviewEvaluation {
  score: number; // 0-100
  correctness: number;
  clarity: number;
  structure: number;
  technicalDepth: number;
  communication: number;
  strengths: string[];
  weaknesses: string[];
  betterAnswer: string;
  followUpTip: string;
  source: "gemini" | "deterministic";
}

export interface InterviewAttempt {
  id: string;
  questionId: string;
  questionText: string;
  company: string;
  roleTitle: string;
  kind: InterviewQuestion["kind"];
  difficulty: SkillLevel;
  userAnswer: string;
  evaluation: InterviewEvaluation;
  createdAt: string;
}

export type AgentActionType =
  | "START_TASK"
  | "ADD_TO_ROADMAP"
  | "MARK_COMPLETE"
  | "OPEN_RESOURCE"
  | "BUILD_PROJECT"
  | "IMPROVE_PROJECT"
  | "PREPARE_INTERVIEW"
  | "PREPARE_OPPORTUNITY"
  | "CREATE_APPLICATION"
  | "IMPROVE_IDENTITY";

export interface AgentActionCard {
  id: string;
  category: "NEXT BEST ACTION" | "PROJECT ACTION" | "ROADMAP ACTION" | "LEARNING ACTION" | "OPPORTUNITY ACTION" | "INTERVIEW ACTION" | "IDENTITY ACTION";
  title: string;
  reason: string;
  estimatedTime: string;
  impact: "High" | "Medium" | "Low";
  actions: Array<{
    label: string;
    type: AgentActionType;
    targetId?: string;
    route?: string;
    payload?: Record<string, string>;
  }>;
}

export interface CareerAgentMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  actionCards?: AgentActionCard[];
  contextUsed?: string[];
  source?: "gemini" | "deterministic";
  createdAt: string;
}

export interface CareerNotification {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  category: "interview" | "roadmap" | "opportunity" | "skill" | "deadline" | "agent";
  actionLabel: string;
  actionRoute: string;
  read: boolean;
  createdAt: string;
}

export interface ReadinessBreakdown {
  overall: number;
  skillsScore: number; // 25% weight
  learningScore: number; // 15% weight
  projectsScore: number; // 20% weight
  identityScore: number; // 10% weight
  applicationsScore: number; // 15% weight
  interviewScore: number; // 15% weight
  stageLabel: string;
  indicatorNote: "AI-assisted progress indicator";
}

export interface NextBestAction {
  id: string;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  estimatedMinutes: number;
  expectedImpact: string;
  actionLabel: string;
  actionType: AgentActionType;
  targetRoute: string;
  targetId?: string;
}

export interface CareerOSState {
  profile: StudentProfile;
  skills: UserSkill[];
  roadmapNodes: RoadmapNode[];
  learningProgress: LearningProgressItem[];
  projects: StudentProject[];
  applications: JobApplication[];
  resumeVersions: ResumeVersion[];
  interviewAttempts: InterviewAttempt[];
  agentMessages: CareerAgentMessage[];
  notifications: CareerNotification[];
  bookmarkedOpportunityIds: string[];
  lastReadinessTrend: Array<{ label: string; score: number; isDemo: boolean }>;
}
