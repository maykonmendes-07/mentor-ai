import { SignJWT, jwtVerify } from "jose";

export const AUTH_COOKIE_NAME = "mentor_session_token";

export function getAllowedEmail(): string {
  return (
    process.env.ALLOWED_USER_EMAIL ||
    process.env.NEXT_PUBLIC_ADMIN_EMAIL ||
    process.env.ADMIN_EMAIL ||
    ""
  )
    .trim()
    .toLowerCase();
}

export function getAdminAccessKey(): string {
  return (process.env.ADMIN_ACCESS_KEY || "").trim();
}

export function getAdminDisplayName(): string {
  return (process.env.ADMIN_NAME || "Administrador").trim();
}

export function getAuthSecret(): Uint8Array {
  const secret = (process.env.AUTH_SECRET || "").trim();
  if (!secret || secret.length < 16) {
    throw new Error(
      "AUTH_SECRET não configurada ou muito curta. Defina uma chave secreta forte (mínimo 16 caracteres) nas variáveis de ambiente."
    );
  }
  return new TextEncoder().encode(secret);
}

/**
 * Comparação de strings em tempo constante (compatível com Edge Runtime).
 */
export function safeCompare(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

/**
 * Validação rigorosa de Whitelist.
 * Se ALLOWED_USER_EMAIL não estiver configurado ou o e-mail não coincidir, o acesso é negado.
 */
export function isEmailAuthorized(email: string): boolean {
  const allowedEmail = getAllowedEmail();
  if (!email || !allowedEmail) return false;
  return email.trim().toLowerCase() === allowedEmail;
}

/**
 * Gera token JWT seguro para a sessão.
 */
export async function createSessionToken(payload: {
  email: string;
  nome?: string;
}): Promise<string> {
  const secretKey = getAuthSecret();

  return await new SignJWT({
    email: payload.email.trim().toLowerCase(),
    nome: payload.nome || getAdminDisplayName(),
    role: "owner",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secretKey);
}

/**
 * Verifica se um token é autêntico e pertence ao e-mail autorizado da Whitelist.
 */
export async function verifySessionToken(token: string) {
  try {
    const secretKey = getAuthSecret();
    const { payload } = await jwtVerify(token, secretKey);

    const email = (payload.email as string)?.trim().toLowerCase();

    if (!email || !isEmailAuthorized(email)) {
      return null;
    }

    return payload as {
      email: string;
      nome: string;
      role: string;
    };
  } catch {
    return null;
  }
}
