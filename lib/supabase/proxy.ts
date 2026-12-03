import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import {
  DEMO_MODE_COOKIE,
  PROTECTED_ROUTE_PREFIXES,
  isSupabaseConfigured,
} from "@/lib/supabase/config";

export async function updateSessionAndGuardRoutes(request: NextRequest) {
  let response = NextResponse.next({ request });

  const pathname = request.nextUrl.pathname;
  const isProtectedPage = PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  const isProtectedApi =
    pathname === "/api/agent" || pathname.startsWith("/api/ai/");
  const hasDemoCookie = request.cookies.get(DEMO_MODE_COOKIE)?.value === "1";

  if (!isSupabaseConfigured()) {
    // When Supabase is not configured, CareerOS operates in controlled Demo Mode.
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !hasDemoCookie) {
    if (isProtectedApi) {
      return NextResponse.json(
        { error: "Authentication or Demo Mode session required." },
        { status: 401 }
      );
    }

    if (isProtectedPage) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return response;
}
