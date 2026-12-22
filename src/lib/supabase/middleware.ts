import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_API_PATHS = [
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/me",
];

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://your-project.supabase.co";
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-anon-key";

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        request.cookies.set({
          name,
          value,
          ...options,
        });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({
          name,
          value,
          ...options,
        });
      },
      remove(name: string, options: CookieOptions) {
        request.cookies.set({
          name,
          value: "",
          ...options,
        });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({
          name,
          value: "",
          ...options,
        });
      },
    },
  });

  // Atualiza ou lê a sessão do Supabase Auth
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isApiRoute = pathname.startsWith("/api/");
  const isPublicApi = PUBLIC_API_PATHS.some((p) => pathname === p);

  // E-mail autorizado estritamente via variável de ambiente (sem fallback hardcoded)
  const allowedAdminEmail = (
    process.env.ALLOWED_USER_EMAIL ||
    process.env.NEXT_PUBLIC_ADMIN_EMAIL ||
    ""
  )
    .trim()
    .toLowerCase();

  // 1. Checagem de whitelist exclusiva (fail-closed se não configurado)
  if (user && user.email) {
    const userEmail = user.email.trim().toLowerCase();

    if (!allowedAdminEmail || userEmail !== allowedAdminEmail) {
      await supabase.auth.signOut();

      if (isApiRoute && !isPublicApi) {
        return NextResponse.json(
          { error: "Acesso restrito. Este sistema é privado." },
          { status: 403 }
        );
      }

      const unauthorizedUrl = new URL("/login", request.url);
      unauthorizedUrl.searchParams.set("error", "unauthorized");
      return NextResponse.redirect(unauthorizedUrl);
    }
  }

  if (isApiRoute && !isPublicApi && !user) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const isAuthPage = pathname === "/login";
  const isProtectedPath =
    pathname === "/" ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/ciclo-estudos") ||
    pathname.startsWith("/ciclo") ||
    pathname.startsWith("/estatisticas") ||
    pathname.startsWith("/editais") ||
    pathname.startsWith("/configuracoes");

  // 2. Se autenticado e tentar acessar /login, envia para /dashboard
  if (isAuthPage && user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 3. Se rota protegida e não autenticado
  if (isProtectedPath && !user) {
    const loginUrl = new URL("/login", request.url);
    if (pathname !== "/" && pathname !== "/dashboard") {
      loginUrl.searchParams.set("from", pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  return response;
}
