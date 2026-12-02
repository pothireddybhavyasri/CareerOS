import { GoogleGenAI } from "@google/genai";

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-4-hydrogen";

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  return Boolean(key && key.trim().length > 10);
}

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey || apiKey.trim().length <= 10) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

export async function generateStructuredJSON<T>({
  systemInstruction,
  prompt,
  schema,
  fallback,
}: {
  systemInstruction: string;
  prompt: string;
  schema: Record<string, unknown>;
  fallback: () => T;
}): Promise<{ data: T; source: "gemini" | "deterministic" }> {
  const client = getGeminiClient();
  if (!client) {
    return { data: fallback(), source: "deterministic" };
  }

  try {
    const interaction = await client.interactions.create({
      model: DEFAULT_MODEL,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema,
      },
    });

    const raw = interaction.output_text;
    if (!raw) {
      return { data: fallback(), source: "deterministic" };
    }

    const parsed = JSON.parse(raw) as T;
    return { data: parsed, source: "gemini" };
  } catch {
    return { data: fallback(), source: "deterministic" };
  }
}

export async function generateTextWithGemini({
  systemInstruction,
  prompt,
  fallback,
}: {
  systemInstruction: string;
  prompt: string;
  fallback: () => string;
}): Promise<{ text: string; source: "gemini" | "deterministic" }> {
  const client = getGeminiClient();
  if (!client) {
    return { text: fallback(), source: "deterministic" };
  }

  try {
    const interaction = await client.interactions.create({
      model: DEFAULT_MODEL,
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
    });
    const text = interaction.output_text?.trim();
    if (!text) {
      return { text: fallback(), source: "deterministic" };
    }
    return { text, source: "gemini" };
  } catch {
    return { text: fallback(), source: "deterministic" };
  }
}
