import { NextResponse } from "next/server";
import { z } from "zod";
import { generateStructuredJSON } from "@/lib/ai/gemini-client";
import { parseJsonRequest } from "@/lib/api/route-utils";
import { projectAnalysisResponseSchema } from "@/lib/validation/ai-responses";
import type { ProjectAnalysis } from "@/types/career";

const projectAnalysisSchema = z.object({
  projectName: z.string().min(2).max(100),
  description: z.string().min(5).max(800),
  technologies: z.array(z.string().max(60)).max(20),
  role: z.string().max(100),
  features: z.array(z.string().max(160)).max(20),
  challenges: z.string().max(600),
  outcomes: z.string().max(600),
  targetRoleTitle: z.string().min(2).max(80),
});

export async function POST(req: Request) {
  try {
    const parsed = await parseJsonRequest(
      req,
      projectAnalysisSchema,
      "Invalid project analysis payload."
    );
    if (!parsed.ok) {
      return parsed.response;
    }

    const p = parsed.data;
    const { data, source } = await generateStructuredJSON<Omit<ProjectAnalysis, "source">>({
      systemInstruction:
        "You are CareerOS Project Intelligence, an experienced Staff Engineer & Hiring Manager evaluating student engineering projects honestly and constructively.",
      prompt: `Evaluate this project for a student targeting ${p.targetRoleTitle}:
Name: ${p.projectName}
Role: ${p.role}
Description: ${p.description}
Technologies: ${p.technologies.join(", ")}
Features: ${p.features.join("; ")}
Challenges: ${p.challenges}
Outcomes: ${p.outcomes}

Return JSON with:
- technicalDepth (0-100)
- resumeValue (0-100)
- portfolioValue (0-100)
- interviewValue (0-100)
- strengths (2-3 strings)
- improvements (3 objects with area in ['authentication','APIs','testing','deployment','analytics','performance','documentation'], recommendation, priority in ['High','Medium','Low'])
- resumeBullets (2-3 impact-first bullets)
- githubReadmeDraft (markdown README)
- portfolioDescription (concise 2-sentence showcase blurb)
- interviewQuestions (3 likely technical interview questions about this project)
- projectExplanation (clear 2-sentence pitch for interviews)
- technologyExplanation (why this tech stack fits and tradeoffs)`,
      schema: {
        type: "object",
        properties: {
          technicalDepth: { type: "number" },
          resumeValue: { type: "number" },
          portfolioValue: { type: "number" },
          interviewValue: { type: "number" },
          strengths: { type: "array", items: { type: "string" } },
          improvements: {
            type: "array",
            items: {
              type: "object",
              properties: {
                area: {
                  type: "string",
                  enum: [
                    "authentication",
                    "APIs",
                    "testing",
                    "deployment",
                    "analytics",
                    "performance",
                    "documentation",
                  ],
                },
                recommendation: { type: "string" },
                priority: { type: "string", enum: ["High", "Medium", "Low"] },
              },
              required: ["area", "recommendation", "priority"],
            },
          },
          resumeBullets: { type: "array", items: { type: "string" } },
          githubReadmeDraft: { type: "string" },
          portfolioDescription: { type: "string" },
          interviewQuestions: { type: "array", items: { type: "string" } },
          projectExplanation: { type: "string" },
          technologyExplanation: { type: "string" },
        },
        required: [
          "technicalDepth",
          "resumeValue",
          "portfolioValue",
          "interviewValue",
          "strengths",
          "improvements",
          "resumeBullets",
          "githubReadmeDraft",
          "portfolioDescription",
          "interviewQuestions",
          "projectExplanation",
          "technologyExplanation",
        ],
      },
      zodValidator: projectAnalysisResponseSchema,
      fallback: () => {
        const base = Math.min(88, 64 + p.technologies.length * 3 + p.features.length * 2);
        return {
          technicalDepth: base,
          resumeValue: Math.min(90, base + 2),
          portfolioValue: Math.min(88, base - 2),
          interviewValue: Math.min(92, base + 4),
          strengths: [
            `Solves a concrete workflow problem aligned with ${p.targetRoleTitle} engineering.`,
            `Combines ${p.technologies.slice(0, 3).join(", ")} with clear feature scope.`,
          ],
          improvements: [
            {
              area: "testing",
              recommendation: `Add automated unit & API contract tests covering edge cases in ${p.projectName}.`,
              priority: "High",
            },
            {
              area: "documentation",
              recommendation: "Publish an architecture diagram, setup steps, and sample screenshots in README.md.",
              priority: "High",
            },
            {
              area: "performance",
              recommendation: "Instrument latency/query profiling and add caching on frequent reads.",
              priority: "Medium",
            },
          ],
          resumeBullets: [
            `Engineered ${p.projectName} using ${p.technologies.slice(0, 4).join(", ")} to deliver ${p.features[0] ?? "end-to-end user workflows"}.`,
            `Resolved ${p.challenges.slice(0, 90)} — achieving ${p.outcomes.slice(0, 90)}.`,
          ],
          githubReadmeDraft: `# ${p.projectName}\n\n${p.description}\n\n## Tech Stack\n${p.technologies.map((t) => `- ${t}`).join("\n")}\n\n## Key Features\n${p.features.map((f) => `- ${f}`).join("\n")}\n\n## Engineering Highlights\n- **Challenge:** ${p.challenges}\n- **Outcome:** ${p.outcomes}`,
          portfolioDescription: `${p.projectName} is a ${p.role} build leveraging ${p.technologies.slice(0, 3).join(", ")} to solve real workflow bottlenecks. ${p.outcomes}`,
          interviewQuestions: [
            `What was the hardest architectural tradeoff in ${p.projectName}?`,
            `How would you scale ${p.projectName} for 10x concurrent usage?`,
            `Which failure modes did you handle across ${p.technologies[0] ?? "the backend"} and data persistence?`,
          ],
          projectExplanation: `${p.projectName} addresses ${p.description} As ${p.role}, I built the core workflows and resolved ${p.challenges}.`,
          technologyExplanation: `${p.technologies.join(", ")} were chosen for fast iteration, strong ecosystem tooling, and clear separation between UI, business logic, and data storage.`,
        };
      },
    });

    const analysis: ProjectAnalysis = { ...data, source };
    return NextResponse.json({ analysis });
  } catch {
    return NextResponse.json(
      { error: "Unable to analyze project right now." },
      { status: 500 }
    );
  }
}
