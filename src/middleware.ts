import { type NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { updateSession } from "@/lib/supabase/middleware";

const PUBLIC_API_PATHS = [
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/me",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ignora assets estáticos e favicon
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Se houver configuração do Supabase, processa sessão via Supabase Auth + Whitelisting
  const hasSupabaseConfig =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("your-project");

  if (hasSupabaseConfig) {
    return await updateSession(request);
  }

  const isApiRoute = pathname.startsWith("/api/");
  const isPublicApi = PUBLIC_API_PATHS.some((p) => pathname === p);
  const isAuthPage = pathname === "/login";
  const isProtectedPath =
    pathname === "/" ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/ciclo-estudos") ||
    pathname.startsWith("/ciclo") ||
    pathname.startsWith("/estatisticas") ||
    pathname.startsWith("/editais") ||
    pathname.startsWith("/configuracoes");

  if (isPublicApi) {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  let session = null;
  if (sessionCookie) {
    try {
      session = await verifySessionToken(sessionCookie);
    } catch {
      session = null;
    }
  }

  if (isApiRoute && !session) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  if (isProtectedPath && !session) {
    const loginUrl = new URL("/login", request.url);
    if (pathname !== "/" && pathname !== "/dashboard") {
      loginUrl.searchParams.set("from", pathname);
    }
    const redirectResponse = NextResponse.redirect(loginUrl);
    if (sessionCookie) {
      redirectResponse.cookies.delete(AUTH_COOKIE_NAME);
    }
    return redirectResponse;
  }

  if (isAuthPage && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
