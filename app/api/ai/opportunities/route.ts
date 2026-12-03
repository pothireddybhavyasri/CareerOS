import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredJSON } from "@/lib/ai/gemini-client";
import { parseJsonRequest } from "@/lib/api/route-utils";
import { opportunityPrepResponseSchema } from "@/lib/validation/ai-responses";

const oppPrepSchema = z.object({
  studentName: z.string().min(1).max(80),
  targetRoleTitle: z.string().min(2).max(80),
  opportunityTitle: z.string().min(2).max(120),
  organization: z.string().min(1).max(100),
  category: z.string().max(60),
  matchPercentage: z.number().min(0).max(100),
  matchedSkills: z.array(z.string().max(60)).max(20),
  missingSkills: z.array(z.string().max(60)).max(20),
  projectNames: z.array(z.string().max(100)).max(10),
});

interface OpportunityPrepPlan {
  fitVerdict: string;
  projectPitchAngle: string;
  prepChecklist: Array<{
    step: string;
    timeEstimate: string;
    priority: "High" | "Medium";
  }>;
  likelyScreenTopics: string[];
}

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonRequest(
      req,
      oppPrepSchema,
      "Invalid opportunity preparation payload."
    );
    if (!parsed.ok) {
      return parsed.response;
    }

    const input = parsed.data;
    const { data, source } = await generateStructuredJSON<OpportunityPrepPlan>({
      systemInstruction:
        "You are CareerOS Opportunity Matching Strategist. Give clear, realistic preparation steps tailored to the student's existing projects and skill gaps.",
      prompt: `Student: ${input.studentName} (Target: ${input.targetRoleTitle})
Projects: ${input.projectNames.join(", ")}
Opportunity: ${input.opportunityTitle} at ${input.organization} (${input.category}, ${input.matchPercentage}% match)
Matched Skills: ${input.matchedSkills.join(", ")}
Missing Skills: ${input.missingSkills.join(", ")}

Return JSON with fitVerdict, projectPitchAngle, prepChecklist (3 concrete steps with step, timeEstimate, priority High|Medium), and likelyScreenTopics (3 strings).`,
      schema: {
        type: "object",
        properties: {
          fitVerdict: { type: "string" },
          projectPitchAngle: { type: "string" },
          prepChecklist: {
            type: "array",
            items: {
              type: "object",
              properties: {
                step: { type: "string" },
                timeEstimate: { type: "string" },
                priority: { type: "string", enum: ["High", "Medium"] },
              },
              required: ["step", "timeEstimate", "priority"],
            },
          },
          likelyScreenTopics: { type: "array", items: { type: "string" } },
        },
        required: [
          "fitVerdict",
          "projectPitchAngle",
          "prepChecklist",
          "likelyScreenTopics",
        ],
      },
      zodValidator: opportunityPrepResponseSchema,
      fallback: () => ({
        fitVerdict: `You already cover ${input.matchedSkills.length} key requirements (${input.matchedSkills.slice(0, 3).join(", ")}), giving you a ${input.matchPercentage}% baseline fit for ${input.organization}.`,
        projectPitchAngle: `Lead with ${input.projectNames[0] ?? "your flagship engineering build"} to prove end-to-end execution, emphasizing measurable outcomes and clean data modeling.`,
        prepChecklist: [
          {
            step: input.missingSkills[0]
              ? `Close priority gap in ${input.missingSkills[0]} via targeted exercises`
              : `Review core ${input.matchedSkills[0] ?? "engineering"} edge cases`,
            timeEstimate: "60 min",
            priority: "High",
          },
          {
            step: `Customize 2 resume bullets referencing ${input.projectNames[0] ?? "your top project"} for ${input.organization}`,
            timeEstimate: "30 min",
            priority: "High",
          },
          {
            step: `Complete 1 timed mock interview tailored to ${input.organization}`,
            timeEstimate: "45 min",
            priority: "Medium",
          },
        ],
        likelyScreenTopics: [
          ...input.matchedSkills.slice(0, 2),
          input.missingSkills[0] ?? "System tradeoffs & project architecture",
        ],
      }),
    });

    return NextResponse.json({ prep: data, source });
  } catch {
    return NextResponse.json(
      { error: "Unable to generate opportunity preparation plan." },
      { status: 500 }
    );
  }
}
