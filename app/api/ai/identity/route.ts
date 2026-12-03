import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredJSON } from "@/lib/ai/gemini-client";
import { parseJsonRequest } from "@/lib/api/route-utils";
import { identityOptimizationResponseSchema } from "@/lib/validation/ai-responses";

const identityOptimizeSchema = z.object({
  studentName: z.string().min(1).max(80),
  degree: z.string().max(120),
  college: z.string().max(120),
  targetRoleTitle: z.string().min(2).max(80),
  skills: z.array(z.string().max(60)).max(40),
  projects: z
    .array(
      z.object({
        name: z.string().max(100),
        technologies: z.array(z.string().max(60)).max(20),
        outcomes: z.string().max(600),
      })
    )
    .max(10),
  achievements: z.array(z.string().max(240)).max(15),
});

export interface IdentityOptimizationResult {
  headline: string;
  aboutSection: string;
  resumeSummary: string;
  linkedinSummary: string;
  projectDescriptions: Array<{ name: string; description: string }>;
  achievementBullets: string[];
}

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonRequest(
      req,
      identityOptimizeSchema,
      "Invalid identity optimization payload."
    );
    if (!parsed.ok) {
      return parsed.response;
    }

    const input = parsed.data;
    const { data, source } = await generateStructuredJSON<IdentityOptimizationResult>({
      systemInstruction:
        "You are CareerOS Professional Identity Architect. Write crisp, honest, ATS-clear headlines, summaries, and achievement bullets grounded strictly in the student's actual projects and skills.",
      prompt: `Optimize professional identity for:
Name: ${input.studentName}
Education: ${input.degree}, ${input.college}
Target Role: ${input.targetRoleTitle}
Skills: ${input.skills.join(", ")}
Projects: ${input.projects.map((p) => `${p.name} (${p.technologies.join(", ")}) -> ${p.outcomes}`).join(" | ")}
Achievements: ${input.achievements.join("; ")}

Return JSON with headline, aboutSection, resumeSummary, linkedinSummary, projectDescriptions (array of {name, description}), and achievementBullets (array of strings).`,
      schema: {
        type: "object",
        properties: {
          headline: { type: "string" },
          aboutSection: { type: "string" },
          resumeSummary: { type: "string" },
          linkedinSummary: { type: "string" },
          projectDescriptions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: { type: "string" },
                description: { type: "string" },
              },
              required: ["name", "description"],
            },
          },
          achievementBullets: { type: "array", items: { type: "string" } },
        },
        required: [
          "headline",
          "aboutSection",
          "resumeSummary",
          "linkedinSummary",
          "projectDescriptions",
          "achievementBullets",
        ],
      },
      zodValidator: identityOptimizationResponseSchema,
      fallback: () => ({
        headline: `${input.targetRoleTitle} Candidate | ${input.degree} | ${input.skills.slice(0, 5).join(" • ")}`,
        aboutSection: `${input.degree} student at ${input.college} focused on ${input.targetRoleTitle} engineering. Built ${input.projects.map((p) => p.name).join(", ")} using ${input.skills.slice(0, 6).join(", ")} to solve real-world workflow and cloud efficiency challenges.`,
        resumeSummary: `Aspiring ${input.targetRoleTitle} with hands-on experience building full-stack and cloud telemetry applications (${input.projects.slice(0, 3).map((p) => p.name).join(", ")}) backed by ${input.skills.slice(0, 6).join(", ")}.`,
        linkedinSummary: `I am a ${input.degree} undergraduate at ${input.college} targeting ${input.targetRoleTitle} roles. Recently I engineered ${input.projects[0]?.name ?? "full-stack systems"} and ${input.projects[1]?.name ?? "cloud applications"} while sharpening DSA, API design, and SQL performance.`,
        projectDescriptions: input.projects.map((p) => ({
          name: p.name,
          description: `Engineered ${p.name} with ${p.technologies.slice(0, 4).join(", ")}, delivering measurable reliability: ${p.outcomes}`,
        })),
        achievementBullets: [
          ...input.achievements.map((a) => `Recognized for ${a} while delivering practical software solutions.`),
          `Maintained active portfolio across ${input.projects.length} documented engineering repositories aligned to ${input.targetRoleTitle}.`,
        ],
      }),
    });

    return NextResponse.json({ optimization: data, source });
  } catch {
    return NextResponse.json(
      { error: "Unable to optimize identity right now." },
      { status: 500 }
    );
  }
}
