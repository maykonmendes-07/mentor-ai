"use client";

import React, { useState, useEffect } from "react";
import {
  FileUp,
  Sparkles,
  Layers,
  FileCheck2,
  Trash2,
  AlertTriangle,
  FolderOpen,
} from "lucide-react";
import { toast } from "sonner";
import { EditalCardAtivo } from "@/components/editais/EditalCardAtivo";
import { EditalCardEmAnalise } from "@/components/editais/EditalCardEmAnalise";
import { EditalCardPlanejado } from "@/components/editais/EditalCardPlanejado";
import { UploadEditalModal } from "@/components/editais/UploadEditalModal";
import { VerticalEditalModal } from "@/components/editais/VerticalEditalModal";
import { useAppStore } from "@/store/useAppStore";

interface ConcursoItem {
  id: string;
  nome: string;
  cargo: string;
  banca?: string;
  dataProva: string;
  topicosMapeados?: number;
  disciplinasTotal?: number;
  status: "ativo" | "em_analise" | "planejado";
  percentualLido?: number;
  arquivo?: string;
}

export default function EditaisPage() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isVerticalModalOpen, setIsVerticalModalOpen] = useState(false);
  const [concursos, setConcursos] = useState<ConcursoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [concursoParaExcluir, setConcursoParaExcluir] = useState<ConcursoItem | null>(null);

  const { setActiveConcurso, activeConcurso } = useAppStore();

  // Carrega concursos diretamente do banco de dados persistente
  const carregarConcursos = async () => {
    try {
      const res = await fetch("/api/concursos");
      if (res.ok) {
        const data = await res.json();
        const lista = data.concursos || [];
        setConcursos(lista);

        const ativo = lista.find((c: ConcursoItem) => c.status === "ativo");
        if (ativo) {
          setActiveConcurso(ativo);
        } else if (lista.length === 0) {
          setActiveConcurso(null);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    carregarConcursos();
  }, []);

  const concursoAtivo = concursos.find((c) => c.status === "ativo");
  const concursosEmAnalise = concursos.filter((c) => c.status === "em_analise");
  const concursosPlanejados = concursos.filter((c) => c.status === "planejado");

  // Ação 1: Upload e cadastro persistente no banco
  const handleSuccessUpload = async (novoEdital: {
    nome: string;
    cargo: string;
    banca: string;
    arquivo: string;
  }) => {
    try {
      const statusInicial = concursos.length === 0 ? "ativo" : "em_analise";
      const res = await fetch("/api/concursos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...novoEdital,
          status: statusInicial,
          diasRestantes: 90,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setConcursos((prev) => [data.concurso, ...prev]);
        if (statusInicial === "ativo") {
          setActiveConcurso(data.concurso);
        }
        toast.success("Edital enviado e cadastrado!", {
          description: `${novoEdital.nome} foi salvo no banco e estruturado pela IA.`,
        });
      } else {
        toast.error("Erro ao salvar edital no banco de dados.");
      }
    } catch (e) {
      toast.error("Erro de conexão ao processar edital.");
    }
  };

  // Ação 2: Tornar concurso ativo persistente no banco
  const handleSetAtivo = async (id: string) => {
    const concursoAlvo = concursos.find((c) => c.id === id);

    try {
      const res = await fetch("/api/concursos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          action: "set_ativo",
        }),
      });

      if (res.ok) {
        setConcursos((prev) =>
          prev.map((c) =>
            c.id === id
              ? { ...c, status: "ativo" }
              : c.status === "ativo"
              ? { ...c, status: "planejado" }
              : c
          )
        );
        if (concursoAlvo) {
          setActiveConcurso({ ...concursoAlvo, statusEdital: "Ativo" });
        }
        toast.success("Concurso ativado com sucesso!", {
          description: `${concursoAlvo?.nome || "Concurso"} agora é o foco ativo do seu ciclo.`,
        });
      } else {
        toast.error("Erro ao atualizar status do concurso.");
      }
    } catch (e) {
      toast.error("Falha ao atualizar concurso ativo.");
    }
  };

  // Ação 3: Confirmar e remover edital do banco de dados
  const handleConfirmarExclusao = async () => {
    if (!concursoParaExcluir) return;
    const id = concursoParaExcluir.id;
    const nome = concursoParaExcluir.nome;

    try {
      const res = await fetch(`/api/concursos?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        const novaLista = concursos.filter((c) => c.id !== id);
        setConcursos(novaLista);

        // Se o que foi removido era o ativo, atualiza o store
        if (activeConcurso?.id === id) {
          const proximoAtivo = novaLista.find((c) => c.status === "ativo") || null;
          setActiveConcurso(proximoAtivo);
        }

        toast.success("Edital removido com sucesso!", {
          description: `${nome} foi excluído do banco de dados.`,
        });
      } else {
        toast.error("Erro ao remover edital do banco.");
      }
    } catch (e) {
      toast.error("Falha de rede ao remover concurso.");
    } finally {
      setConcursoParaExcluir(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header da Página de Editais */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-2">
            <Sparkles className="h-3 w-3" />
            <span>Parser Inteligente & Edital Verticalizado</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Meus Editais & Concursos Cadastrados
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Envie editais em PDF para leitura automática via IA, extração de pesos e geração do conteúdo programático.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsUploadModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all hover:scale-[1.02] shrink-0"
        >
          <FileUp className="h-4 w-4" />
          <span>Enviar Novo Edital (PDF)</span>
        </button>
      </div>

      {/* ESTADO VAZIO: NENHUM CONCURSO CADASTRADO */}
      {!isLoading && concursos.length === 0 && (
        <div className="rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/30 p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 mb-4 border border-blue-500/20">
            <FolderOpen className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-white">Nenhum concurso ou edital cadastrado</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
            Seu sistema está pronto e zerado. Envie o edital em PDF do seu concurso alvo para que a inteligência artificial esquematize as disciplinas, pesos e estruture seu ciclo de estudos semanal.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/25 transition-all"
            >
              <FileUp className="h-4 w-4" />
              <span>Enviar Primeiro Edital (PDF)</span>
            </button>
          </div>
        </div>
      )}

      {/* SEÇÃO 1: CARD DE CONCURSO ATIVO (DESTAQUE) */}
      {concursoAtivo && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Concurso Ativo no Ciclo
            </h3>
            <span className="text-xs text-slate-400">
              Foco principal alimentando o ciclo dinâmico
            </span>
          </div>

          <EditalCardAtivo
            id={concursoAtivo.id}
            nome={concursoAtivo.nome}
            cargo={concursoAtivo.cargo}
            banca={concursoAtivo.banca}
            dataProva={concursoAtivo.dataProva}
            percentualLido={concursoAtivo.percentualLido || 0}
            topicosMapeados={concursoAtivo.topicosMapeados || 120}
            disciplinasTotal={concursoAtivo.disciplinasTotal || 8}
            onOpenVerticalizado={() => setIsVerticalModalOpen(true)}
            onDelete={() => setConcursoParaExcluir(concursoAtivo)}
          />
        </div>
      )}

      {/* SEÇÃO 2: CARDS EM ANÁLISE */}
      {concursosEmAnalise.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Processando via LLM
            </h3>
            <span className="text-xs text-slate-400">
              Extraindo tabelas, pontuação e critérios de eliminação
            </span>
          </div>

          <div className="space-y-3">
            {concursosEmAnalise.map((item) => (
              <EditalCardEmAnalise
                key={item.id}
                id={item.id}
                concursoNome={item.nome}
                cargo={item.cargo}
                banca={item.banca}
                arquivo={item.arquivo}
                onDelete={() => setConcursoParaExcluir(item)}
              />
            ))}
          </div>
        </div>
      )}

      {/* SEÇÃO 3: CARDS PLANEJADOS */}
      {concursosPlanejados.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-400" />
              Concursos Planejados & Editais Anteriores
            </h3>
            <span className="text-xs text-slate-400">
              {concursosPlanejados.length} concurso(s) mapeado(s)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {concursosPlanejados.map((item) => (
              <EditalCardPlanejado
                key={item.id}
                id={item.id}
                nome={item.nome}
                cargo={item.cargo}
                banca={item.banca || "Banca Oficial"}
                dataProvaPrevista={item.dataProva}
                topicosMapeados={item.topicosMapeados || 140}
                disciplinasTotal={item.disciplinasTotal || 9}
                onSetAtivo={handleSetAtivo}
                onDelete={() => setConcursoParaExcluir(item)}
              />
            ))}
          </div>
        </div>
      )}

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}
      {concursoParaExcluir && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Excluir Concurso</h3>
                <p className="text-xs text-slate-400">Esta ação não pode ser desfeita</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Tem certeza que deseja excluir o edital de <strong className="text-white">{concursoParaExcluir.nome}</strong>? Todos os tópicos verticalizados e configurações associadas a este concurso serão removidos do sistema.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConcursoParaExcluir(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmarExclusao}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-lg shadow-rose-600/20 transition-all"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Sim, Excluir</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE UPLOAD DE EDITAL */}
      <UploadEditalModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onSuccessUpload={handleSuccessUpload}
      />

      {/* MODAL DE CONTEÚDO PROGRAMÁTICO VERTICALIZADO */}
      <VerticalEditalModal
        isOpen={isVerticalModalOpen}
        onClose={() => setIsVerticalModalOpen(false)}
        concursoNome={concursoAtivo ? `${concursoAtivo.nome} — Conteúdo Verticalizado` : "Conteúdo Programático"}
      />
    </div>
  );
}
