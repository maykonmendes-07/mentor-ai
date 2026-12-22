import { NextRequest, NextResponse } from "next/server";
import { verifyRequestSession } from "@/lib/api-auth";
import { readDatabase, resetEstatisticasDB } from "@/lib/db";

export async function GET(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  const db = readDatabase();
  const blocos = db.blocosCiclo || [];

  const blocosConcluidos = blocos.filter((b) => b.status === "concluido" && b.conclusao);

  let totalHoras = 0;
  let totalQuestoes = 0;
  let totalAcertos = 0;

  blocosConcluidos.forEach((b) => {
    if (b.conclusao) {
      totalHoras += (b.conclusao.tempoRealMin || 0) / 60;
      totalQuestoes += b.conclusao.questoesFeitas || 0;
      totalAcertos += b.conclusao.questoesAcertadas || 0;
    }
  });

  const mediaAcertos = totalQuestoes > 0 ? Math.round((totalAcertos / totalQuestoes) * 100) : 0;

  return NextResponse.json({
    totalHoras: Math.round(totalHoras * 10) / 10,
    totalQuestoes,
    totalAcertos,
    mediaAcertos,
    totalBlocosConcluidos: blocosConcluidos.length,
    streakDias: blocosConcluidos.length > 0 ? 1 : 0,
  });
}

export async function POST(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  try {
    const body = await request.json().catch(() => ({}));
    if (body.action === "reset") {
      resetEstatisticasDB();
      return NextResponse.json({
        success: true,
        message: "Estatísticas zeradas com sucesso!",
      });
    }

    return NextResponse.json({ error: "Ação não reconhecida." }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao processar requisição de estatísticas." },
      { status: 500 }
    );
  }
}
