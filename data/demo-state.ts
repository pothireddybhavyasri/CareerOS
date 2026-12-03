import { DEMO_STUDENT_PROFILE, DEMO_USER_SKILLS } from "@/data/demo-profile";
import { DEMO_STUDENT_PROJECTS } from "@/data/projects";
import { generateRoadmapForRole } from "@/lib/engine/roadmap-generator";
import type {
  CareerAgentMessage,
  CareerNotification,
  CareerOSState,
  InterviewAttempt,
  JobApplication,
  LearningProgressItem,
  ResumeVersion,
} from "@/types/career";

export function createInitialDemoState(): CareerOSState {
  const initialRoadmap = generateRoadmapForRole(
    DEMO_STUDENT_PROFILE.targetRoleId,
    DEMO_USER_SKILLS
  );

  const initialApplications: JobApplication[] = [
    {
      id: "app-1",
      company: "Atlassian",
      role: "Software Engineer Intern",
      appliedDate: "2026-11-26",
      deadline: "2026-12-20",
      resumeVersion: "SWE-v2.1",
      atsScore: 84,
      notes: "Strong Java + SQL alignment; emphasize CloudCost Guardian architecture.",
      status: "Interview",
      nextAction:
        "You have an upcoming technical screen. Practice 5 Java/DSA tree questions and review your CloudCost Guardian project.",
      opportunityId: "opp-1",
    },
    {
      id: "app-2",
      company: "Microsoft",
      role: "Software Engineer Intern — IDC",
      appliedDate: "2026-11-29",
      deadline: "2026-12-15",
      resumeVersion: "SWE-v2.1",
      atsScore: 81,
      notes: "Submitted with updated GitHub portfolio links.",
      status: "Assessment",
      nextAction: "Complete Binary Trees & Graphs timed practice before OA window.",
      opportunityId: "opp-5",
    },
    {
      id: "app-3",
      company: "Razorpay",
      role: "Full Stack Engineering Intern",
      appliedDate: "2026-12-01",
      deadline: "2026-12-28",
      resumeVersion: "FullStack-v1.4",
      atsScore: 79,
      notes: "Highlight Procurement Pilot approval state machine & REST validation.",
      status: "Applied",
      nextAction: "Add automated API test badge to Student Task Manager repo.",
      opportunityId: "opp-3",
    },
    {
      id: "app-4",
      company: "ACE Engineering College",
      role: "ACE National AI & Cloud Systems Hackathon",
      appliedDate: "2026-12-01",
      deadline: "2026-12-12",
      resumeVersion: "SWE-v2.1",
      atsScore: 88,
      notes: "Demo team registration prepared.",
      status: "Saved",
      nextAction: "Finalize team pitch and submit hackathon track registration.",
      opportunityId: "opp-10",
    },
  ];

  const initialLearning: LearningProgressItem[] = [
    {
      resourceId: "res-dsa-trees",
      status: "in_progress",
      bookmarked: true,
      minutesLogged: 35,
      updatedAt: "2026-12-01T08:00:00.000Z",
    },
    {
      resourceId: "res-react-advanced",
      status: "in_progress",
      bookmarked: true,
      minutesLogged: 40,
      updatedAt: "2026-11-30T15:00:00.000Z",
    },
    {
      resourceId: "res-git-workflows",
      status: "completed",
      bookmarked: false,
      minutesLogged: 35,
      updatedAt: "2026-11-25T10:00:00.000Z",
    },
    {
      resourceId: "res-rest-design",
      status: "completed",
      bookmarked: true,
      minutesLogged: 60,
      updatedAt: "2026-11-27T11:00:00.000Z",
    },
  ];

  const initialResumes: ResumeVersion[] = [
    {
      id: "rv-1",
      name: "SWE-v2.1 (Primary)",
      targetRole: "Software Engineer",
      headline: DEMO_STUDENT_PROFILE.headline,
      summary: DEMO_STUDENT_PROFILE.about,
      linkedinSummary:
        "B.Tech CSE undergraduate at ACE Engineering College building CloudCost Guardian, Procurement Pilot, and Student Task Manager. Focused on Java, React, Python, SQL, and scalable full-stack engineering.",
      bullets: [
        "Architected CloudCost Guardian (Python, React, SQL) to detect idle cloud compute and cut simulated staging waste by 28%.",
        "Built Procurement Pilot (Java, SQL, React) with transactional approval state checks and vendor comparison matrices.",
        "Developed Student Task Manager (React, Node.js, MongoDB) featuring priority queues and deadline tracking.",
      ],
      identityScore: 81,
      createdAt: "2026-11-29T10:00:00.000Z",
    },
  ];

  const initialAttempts: InterviewAttempt[] = [
    {
      id: "att-1",
      questionId: "iq-6",
      questionText:
        "Walk me through the architecture of CloudCost Guardian. How did you normalize cloud spend data and keep queries fast?",
      company: "General",
      roleTitle: "Software Engineer",
      kind: "Project Deep-Dive",
      difficulty: "Intermediate",
      userAnswer:
        "CloudCost Guardian ingests simulated cloud billing telemetry into normalized SQL tables indexed by service and date, then runs Python anomaly rules to flag idle instances and budget spikes.",
      evaluation: {
        score: 78,
        correctness: 82,
        clarity: 80,
        structure: 76,
        technicalDepth: 75,
        communication: 79,
        strengths: [
          "Clear end-to-end data flow from ingestion to anomaly detection",
          "Mentioned SQL indexing by service and timestamp",
        ],
        weaknesses: [
          "Could quantify query latency or explain caching/materialized views at scale",
        ],
        betterAnswer:
          "Start with the 3-layer architecture (ingestion, normalized SQL billing schema with composite (service_id, usage_date) indexes, and Python anomaly rules), then note how pre-aggregated daily rollups keep dashboard reads fast.",
        followUpTip: "Always mention one concrete bottleneck and how you would benchmark it.",
        source: "deterministic",
      },
      createdAt: "2026-11-30T12:00:00.000Z",
    },
  ];

  const initialAgentMessages: CareerAgentMessage[] = [
    {
      id: "msg-welcome",
      role: "assistant",
      content:
        "I am connected to your live CareerOS profile (Bhavya Sri • Target: Software Engineer). Ask me what to study today, how to close skill gaps, which project to upgrade, or how to prepare for your Atlassian interview.",
      contextUsed: [
        "Profile: Bhavya Sri (3rd Year CSE)",
        "Target Role: Software Engineer",
        "Skills: 9 tracked",
        "Projects: 3 active",
        "Applications: 4 tracked",
      ],
      source: "deterministic",
      createdAt: "2026-12-02T09:00:00.000Z",
    },
  ];

  const initialNotifications: CareerNotification[] = [
    {
      id: "notif-1",
      title: "Atlassian interview prep priority",
      description:
        "Practice 5 Java & Binary Tree questions and review your CloudCost Guardian SQL schema.",
      priority: "high",
      category: "interview",
      actionLabel: "Practice Now",
      actionRoute: "/interview",
      read: false,
      createdAt: "2026-12-02T08:30:00.000Z",
    },
    {
      id: "notif-2",
      title: "3 high-match opportunities found",
      description:
        "Atlassian SWE Intern, Microsoft IDC Intern, and ACE Hackathon match your current profile.",
      priority: "medium",
      category: "opportunity",
      actionLabel: "View Matches",
      actionRoute: "/opportunities",
      read: false,
      createdAt: "2026-12-02T08:00:00.000Z",
    },
    {
      id: "notif-3",
      title: "Application deadline approaching",
      description:
        "ACE National AI & Cloud Systems Hackathon closes Dec 12, 2026.",
      priority: "medium",
      category: "deadline",
      actionLabel: "Open Tracker",
      actionRoute: "/applications",
      read: false,
      createdAt: "2026-12-01T18:00:00.000Z",
    },
  ];

  return {
    profile: DEMO_STUDENT_PROFILE,
    skills: DEMO_USER_SKILLS,
    roadmapNodes: initialRoadmap,
    learningProgress: initialLearning,
    projects: DEMO_STUDENT_PROJECTS,
    applications: initialApplications,
    resumeVersions: initialResumes,
    interviewAttempts: initialAttempts,
    agentMessages: initialAgentMessages,
    notifications: initialNotifications,
    bookmarkedOpportunityIds: ["opp-1", "opp-5", "opp-10"],
    lastReadinessTrend: [
      { label: "Wk 1 (Demo)", score: 49, isDemo: true },
      { label: "Wk 2 (Demo)", score: 54, isDemo: true },
      { label: "Wk 3 (Demo)", score: 59, isDemo: true },
      { label: "Wk 4 (Demo)", score: 63, isDemo: true },
      { label: "Current", score: 68, isDemo: true },
    ],
  };
}
