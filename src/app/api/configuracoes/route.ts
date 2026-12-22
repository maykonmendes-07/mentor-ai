import { NextRequest, NextResponse } from "next/server";
import { verifyRequestSession } from "@/lib/api-auth";
import {
  readDatabase,
  writeDatabase,
  type DBConfiguracoes,
  type DBUsuario,
} from "@/lib/db";

const MASKED_API_KEY = "••••••••";

const ALLOWED_CONFIG_KEYS: Array<keyof DBConfiguracoes> = [
  "revisionMethod",
  "metaDiariaHoras",
  "metaDiariaQuestoes",
  "whatsappEnabled",
  "whatsappNumber",
  "whatsappTime",
  "telegramEnabled",
  "telegramUser",
  "alertOfensiva",
  "activePlatform",
  "apiKey",
  "webhookUrl",
];

const ALLOWED_USER_KEYS: Array<keyof DBUsuario> = [
  "nome",
  "email",
  "plano",
  "metaDiariaHoras",
];

function sanitizeConfigForResponse(config: DBConfiguracoes): DBConfiguracoes {
  return {
    ...config,
    apiKey: config.apiKey ? MASKED_API_KEY : "",
  };
}

export async function GET(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const db = readDatabase();
  return NextResponse.json({
    configuracoes: sanitizeConfigForResponse(db.configuracoes),
    usuario: db.usuario,
  });
}

export async function PUT(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const db = readDatabase();

    if (body.configuracoes && typeof body.configuracoes === "object") {
      const incoming = body.configuracoes as Record<string, unknown>;
      const updated = { ...db.configuracoes } as Record<string, unknown>;
      for (const key of ALLOWED_CONFIG_KEYS) {
        if (key in incoming) {
          if (key === "apiKey" && incoming[key] === MASKED_API_KEY) {
            continue;
          }
          updated[key] = incoming[key];
        }
      }
      db.configuracoes = updated as unknown as DBConfiguracoes;
    }

    if (body.usuario && typeof body.usuario === "object") {
      const incoming = body.usuario as Record<string, unknown>;
      const updated = { ...db.usuario } as Record<string, unknown>;
      for (const key of ALLOWED_USER_KEYS) {
        if (key in incoming) {
          updated[key] = incoming[key];
        }
      }
      db.usuario = updated as unknown as DBUsuario;
    }

    writeDatabase(db);

    return NextResponse.json({
      success: true,
      message: "Configurações salvas no banco com sucesso!",
      configuracoes: sanitizeConfigForResponse(db.configuracoes),
      usuario: db.usuario,
    });
  } catch {
    return NextResponse.json(
      { error: "Falha ao salvar configurações no banco de dados." },
      { status: 500 }
    );
  }
}
