import { NextRequest, NextResponse } from "next/server";
import {
  isEmailAuthorized,
  createSessionToken,
  AUTH_COOKIE_NAME,
  getAdminAccessKey,
  getAdminDisplayName,
  getAllowedEmail,
  safeCompare,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, accessKey } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Informe o endereço de e-mail." },
        { status: 400 }
      );
    }

    if (!getAllowedEmail()) {
      return NextResponse.json(
        { error: "ALLOWED_USER_EMAIL não configurado no servidor." },
        { status: 503 }
      );
    }

    const configuredKey = getAdminAccessKey();
    if (!configuredKey) {
      return NextResponse.json(
        { error: "ADMIN_ACCESS_KEY não configurada no servidor." },
        { status: 503 }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();

    // 1. Checagem de whitelist exclusiva
    if (!isEmailAuthorized(trimmedEmail)) {
      return NextResponse.json(
        {
          error: "Acesso restrito. Este sistema é privado.",
          code: "UNAUTHORIZED_EMAIL",
        },
        { status: 403 }
      );
    }

    // 2. Validação obrigatória da chave de acesso (sem bypass por campo vazio)
    if (
      !accessKey ||
      typeof accessKey !== "string" ||
      !safeCompare(accessKey.trim(), configuredKey)
    ) {
      return NextResponse.json(
        {
          error: "Chave de acesso inválida para este e-mail.",
          code: "INVALID_KEY",
        },
        { status: 401 }
      );
    }

    const displayName = getAdminDisplayName();

    // 3. Criação de Token de Sessão JWT Assinado
    const token = await createSessionToken({
      email: trimmedEmail,
      nome: displayName,
    });

    const response = NextResponse.json({
      success: true,
      message: "Autenticação realizada com sucesso.",
      user: {
        email: trimmedEmail,
        nome: displayName,
      },
    });

    // 4. Seta o Cookie HTTP-Only Seguro
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error("Erro no login:", error);
    return NextResponse.json(
      { error: "Erro interno no servidor de autenticação." },
      { status: 500 }
    );
  }
}
