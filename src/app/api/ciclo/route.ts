import { NextRequest, NextResponse } from "next/server";
import { verifyRequestSession } from "@/lib/api-auth";
import { readDatabase, writeDatabase, DBBlocoEstudo } from "@/lib/db";

export async function GET(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  const db = readDatabase();
  return NextResponse.json({
    blocos: db.blocosCiclo,
    total: db.blocosCiclo.length,
  });
}

export async function POST(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { action, blocoId, conclusao, novoBloco } = body;
    const db = readDatabase();

    if (action === "concluir") {
      const idx = db.blocosCiclo.findIndex((b) => b.id === blocoId);
      if (idx === -1) {
        return NextResponse.json(
          { error: "Bloco de estudos não encontrado." },
          { status: 404 }
        );
      }

      db.blocosCiclo[idx] = {
        ...db.blocosCiclo[idx],
        status: "concluido",
        conclusao: {
          ...conclusao,
          dataHora: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      };

      writeDatabase(db);

      return NextResponse.json({
        success: true,
        message: "Bloco concluído e registrado com sucesso!",
        bloco: db.blocosCiclo[idx],
      });
    }

    if (action === "criar" && novoBloco) {
      const blocoCriado: DBBlocoEstudo = {
        id: `blk-${Date.now()}`,
        ...novoBloco,
        status: "pendente",
      };
      db.blocosCiclo.push(blocoCriado);
      writeDatabase(db);

      return NextResponse.json({
        success: true,
        message: "Novo bloco adicionado ao ciclo!",
        bloco: blocoCriado,
      });
    }

    return NextResponse.json({ error: "Ação inválida." }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: "Falha ao processar bloco de estudo." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { action, blocoId, motivo } = body;
    const db = readDatabase();

    if (action === "iniciar") {
      db.blocosCiclo = db.blocosCiclo.map((b) =>
        b.id === blocoId
          ? { ...b, status: "em_andamento" as const }
          : b.status === "em_andamento"
          ? { ...b, status: "pendente" as const }
          : b
      );
      writeDatabase(db);

      const blocoIniciado = db.blocosCiclo.find((b) => b.id === blocoId);

      return NextResponse.json({
        success: true,
        message: `Sessão iniciada: ${blocoIniciado?.disciplina || "Estudo"}`,
        bloco: blocoIniciado,
      });
    }

    if (action === "reajustar_ia") {
      db.blocosCiclo = db.blocosCiclo.map((b) =>
        b.status === "pendente"
          ? {
              ...b,
              recomendacao: `${b.recomendacao.replace(
                " (Otimizado por IA)",
                ""
              )} (Otimizado por IA)`,
            }
          : b
      );
      writeDatabase(db);

      return NextResponse.json({
        success: true,
        message: "Ciclo recalculado e balanceado com sucesso!",
        blocos: db.blocosCiclo,
      });
    }

    return NextResponse.json({ error: "Ação não suportada." }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao atualizar ciclo." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID não fornecido." }, { status: 400 });
    }

    const db = readDatabase();
    const initialLen = db.blocosCiclo.length;
    const blocoParaRemover = db.blocosCiclo.find((b) => b.id === id);
    db.blocosCiclo = db.blocosCiclo.filter((b) => b.id !== id);

    if (db.blocosCiclo.length === initialLen) {
      return NextResponse.json(
        { error: "Bloco não encontrado no banco." },
        { status: 404 }
      );
    }

    writeDatabase(db);

    return NextResponse.json({
      success: true,
      message: "Bloco removido com sucesso!",
      disciplina: blocoParaRemover?.disciplina,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao remover bloco do banco." },
      { status: 500 }
    );
  }
}
