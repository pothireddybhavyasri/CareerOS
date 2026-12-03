import { z } from "zod";

export const discoverInsightResponseSchema = z.object({
  strategicSummary: z.string().min(10),
  whyTargetFits: z.string().min(10),
  pivotComparison: z.string().min(10),
  thirtyDayPlan: z.array(z.string().min(3)).min(1).max(6),
});

export const learningPlanResponseSchema = z.object({
  focusHeadline: z.string().min(5),
  whyThisSequence: z.string().min(10),
  sessions: z
    .array(
      z.object({
        title: z.string().min(2),
        skill: z.string().min(1),
        durationMinutes: z.number().min(5).max(300),
        reason: z.string().min(5),
        deliverable: z.string().min(5),
      })
    )
    .min(1)
    .max(6),
});

export const projectAnalysisResponseSchema = z.object({
  technicalDepth: z.number().min(0).max(100),
  resumeValue: z.number().min(0).max(100),
  portfolioValue: z.number().min(0).max(100),
  interviewValue: z.number().min(0).max(100),
  strengths: z.array(z.string().min(3)).min(1),
  improvements: z
    .array(
      z.object({
        area: z.enum([
          "authentication",
          "APIs",
          "testing",
          "deployment",
          "analytics",
          "performance",
          "documentation",
        ]),
        recommendation: z.string().min(5),
        priority: z.enum(["High", "Medium", "Low"]),
      })
    )
    .min(1),
  resumeBullets: z.array(z.string().min(5)).min(1),
  githubReadmeDraft: z.string().min(10),
  portfolioDescription: z.string().min(10),
  interviewQuestions: z.array(z.string().min(5)).min(1),
  projectExplanation: z.string().min(10),
  technologyExplanation: z.string().min(10),
});

export const opportunityPrepResponseSchema = z.object({
  fitVerdict: z.string().min(10),
  projectPitchAngle: z.string().min(10),
  prepChecklist: z
    .array(
      z.object({
        step: z.string().min(4),
        timeEstimate: z.string().min(2),
        priority: z.enum(["High", "Medium"]),
      })
    )
    .min(1),
  likelyScreenTopics: z.array(z.string().min(2)).min(1),
});

export const identityOptimizationResponseSchema = z.object({
  headline: z.string().min(5),
  aboutSection: z.string().min(10),
  resumeSummary: z.string().min(10),
  linkedinSummary: z.string().min(10),
  projectDescriptions: z.array(
    z.object({
      name: z.string().min(1),
      description: z.string().min(5),
    })
  ),
  achievementBullets: z.array(z.string().min(5)).min(1),
});

export const interviewEvaluationResponseSchema = z.object({
  score: z.number().min(0).max(100),
  correctness: z.number().min(0).max(100),
  clarity: z.number().min(0).max(100),
  structure: z.number().min(0).max(100),
  technicalDepth: z.number().min(0).max(100),
  communication: z.number().min(0).max(100),
  strengths: z.array(z.string().min(3)).min(1),
  weaknesses: z.array(z.string().min(3)).min(1),
  betterAnswer: z.string().min(10),
  followUpTip: z.string().min(5),
});

export const careerAgentResponseSchema = z.object({
  reply: z.string().min(10),
  contextUsed: z.array(z.string()).min(1),
  actionCards: z
    .array(
      z.object({
        id: z.string().min(1),
        category: z.enum([
          "NEXT BEST ACTION",
          "PROJECT ACTION",
          "ROADMAP ACTION",
          "LEARNING ACTION",
          "OPPORTUNITY ACTION",
          "INTERVIEW ACTION",
          "IDENTITY ACTION",
        ]),
        title: z.string().min(2),
        reason: z.string().min(5),
        estimatedTime: z.string().min(2),
        impact: z.enum(["High", "Medium", "Low"]),
        actions: z
          .array(
            z.object({
              label: z.string().min(1),
              type: z.enum([
                "START_TASK",
                "ADD_TO_ROADMAP",
                "MARK_COMPLETE",
                "OPEN_RESOURCE",
                "BUILD_PROJECT",
                "IMPROVE_PROJECT",
                "PREPARE_INTERVIEW",
                "PREPARE_OPPORTUNITY",
                "CREATE_APPLICATION",
                "IMPROVE_IDENTITY",
              ]),
              targetId: z.string().optional(),
              route: z.string().optional(),
            })
          )
          .min(1),
      })
    )
    .min(1),
});
