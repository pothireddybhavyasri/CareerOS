export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      anonKey &&
      url.startsWith("http") &&
      anonKey.length > 20
  );
}

export const PROTECTED_ROUTE_PREFIXES = [
  "/dashboard",
  "/discover",
  "/roadmap",
  "/learn",
  "/build",
  "/opportunities",
  "/identity",
  "/applications",
  "/interview",
  "/career-agent",
  "/analytics",
  "/settings",
] as const;

export const DEMO_MODE_COOKIE = "careeros_demo_mode";
