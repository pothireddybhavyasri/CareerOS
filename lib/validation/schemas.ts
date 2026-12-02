import { z } from "zod";

export const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^https?:\/\/.+/.test(value),
    "Must be a valid http:// or https:// URL"
  );

export const dateStringSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format");

export const scoreRangeSchema = z.number().min(0).max(100);

export const skillMutationSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required").max(50),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
});
