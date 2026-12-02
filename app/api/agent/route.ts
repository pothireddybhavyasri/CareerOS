import { NextResponse } from "next/server";
import { z } from "zod";
import { runCareerAgent } from "@/lib/ai/career-agent";

const agentRequestSchema = z.object({
  prompt: z.string().trim().min(2, "Ask a question or choose a quick prompt").max(1000),
  context: z.object({
    studentName: z.string(),
    degree: z.string(),
    year: z.string(),
    targetRoleTitle: z.string(),
    targetCompanies: z.array(z.string()),
    readinessScore: z.number(),
    skills: z.array(z.object({ name: z.string(), level: z.string() })),
    topGaps: z.array(
      z.object({
        skillName: z.string(),
        currentLevel: z.string(),
        requiredLevel: z.string(),
      })
    ),
    activeRoadmapNodes: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        status: z.string(),
        estimatedHours: z.number(),
      })
    ),
    projects: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        status: z.string(),
        topImprovement: z.string().optional(),
      })
    ),
    applications: z.array(
      z.object({
        company: z.string(),
        role: z.string(),
        status: z.string(),
        deadline: z.string(),
      })
    ),
    topOpportunities: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        organization: z.string(),
        matchPercentage: z.number(),
      })
    ),
    recentInterviewAvg: z.number(),
  }),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = agentRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid prompt and career context." },
        { status: 400 }
      );
    }

    const result = await runCareerAgent(parsed.data.prompt, parsed.data.context);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "AI Career Agent encountered a temporary error." },
      { status: 500 }
    );
  }
}
