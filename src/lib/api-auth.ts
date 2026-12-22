import { type NextRequest } from "next/server";
import {
  AUTH_COOKIE_NAME,
  isEmailAuthorized,
  verifySessionToken,
} from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function verifyRequestSession(
  request: NextRequest
): Promise<{ email: string } | null> {
  const hasSupabaseConfig =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("your-project");

  if (hasSupabaseConfig) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user?.email && isEmailAuthorized(user.email)) {
        return { email: user.email.trim().toLowerCase() };
      }
      return null;
    } catch {
      return null;
    }
  }

  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const session = await verifySessionToken(token);
    if (!session?.email) return null;
    return { email: session.email };
  } catch {
    return null;
  }
}
