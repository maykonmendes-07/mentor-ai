import { NextRequest, NextResponse } from "next/server";
import { verifyRequestSession } from "@/lib/api-auth";
import { readDatabase, writeDatabase, DBConcurso, deleteConcursoDB } from "@/lib/db";

export async function GET(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  const db = readDatabase();
  return NextResponse.json({
    concursos: db.concursos,
    ativo: db.concursos.find((c) => c.status === "ativo") || null,
  });
}

export async function POST(request: NextRequest) {
  if (!(await verifyRequestSession(request))) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  try {
    const body = await request.json();
    const db = readDatabase();

    const novoConcurso: DBConcurso = {
      id: `conc-${Date.now()}`,
      nome: body.nome || "Novo Concurso Cadastrado",
      cargo: body.cargo || "Cargo Indefinido",
      orgao: body.orgao || body.banca || "Órgão Público",
      banca: body.banca || "Vunesp",
      dataProva: body.dataProva || "A definir",
      diasRestantes: body.diasRestantes || 90,
      statusEdital: "Em análise de IA (15%)",
      percentualLido: 0,
      status: body.status || "em_analise",
      arquivo: body.arquivo || "Edital_Upload.pdf",
      topicosMapeados: body.topicosMapeados || 120,
      disciplinasTotal: body.disciplinasTotal || 8,
    };

    db.concursos.unshift(novoConcurso);
    writeDatabase(db);

    return NextResponse.json({
      success: true,
      message: "Concurso cadastrado com sucesso!",
      concurso: novoConcurso,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Falha ao cadastrar concurso no banco." },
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
    const { id, action, updates } = body;
    const db = readDatabase();

    const idx = db.concursos.findIndex((c) => c.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { error: "Concurso não encontrado no banco." },
        { status: 404 }
      );
    }

    if (action === "set_ativo") {
      // Desmarca o concurso anterior como ativo e torna planejado
      db.concursos = db.concursos.map((c) =>
        c.status === "ativo" ? { ...c, status: "planejado" as const } : c
      );
      db.concursos[idx].status = "ativo";
      writeDatabase(db);

      return NextResponse.json({
        success: true,
        message: "Concurso ativado com sucesso!",
        concurso: db.concursos[idx],
      });
    }

    // Atualização genérica
    db.concursos[idx] = { ...db.concursos[idx], ...updates };
    writeDatabase(db);

    return NextResponse.json({
      success: true,
      message: "Concurso atualizado com sucesso!",
      concurso: db.concursos[idx],
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao atualizar concurso." },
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

    const { success, concursoRemovido } = deleteConcursoDB(id);

    if (!success) {
      return NextResponse.json(
        { error: "Concurso não encontrado para remoção." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Edital removido com sucesso!",
      concurso: concursoRemovido,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Falha ao remover concurso do banco." },
      { status: 500 }
    );
  }
}
