"use client";

import React from "react";
import {
  FileText,
  Sparkles,
  Calendar,
  ListTree,
  ArrowRight,
  Trash2,
} from "lucide-react";

interface EditalCardAtivoProps {
  id?: string;
  nome?: string;
  cargo?: string;
  banca?: string;
  dataProva?: string;
  percentualLido?: number;
  topicosMapeados?: number;
  disciplinasTotal?: number;
  onOpenVerticalizado: () => void;
  onDelete?: (id: string) => void;
}

export function EditalCardAtivo({
  id = "edital-tjsp-2026",
  nome = "TJ-SP — Tribunal de Justiça de São Paulo",
  cargo = "Escrevente Técnico Judiciário",
  banca = "Vunesp",
  dataProva = "28/06/2026",
  percentualLido = 18,
  topicosMapeados = 185,
  disciplinasTotal = 9,
  onOpenVerticalizado,
  onDelete,
}: EditalCardAtivoProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/40 border-2 border-emerald-500/40 p-6 sm:p-7 shadow-xl shadow-emerald-950/10 transition-all">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Topo do Card */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          {/* Badge Verde 'Ativo' */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-xs font-bold text-emerald-400 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Ativo
          </span>

          {banca && (
            <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
              Banca {banca}
            </span>
          )}

          <span className="text-xs font-medium text-slate-400">
            Foco Principal
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/70 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Calendar className="h-3.5 w-3.5 text-blue-400" />
            <span>Prova: <strong>{dataProva}</strong></span>
          </div>

          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(id)}
              title="Excluir este concurso"
              aria-label="Excluir concurso"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/30 rounded-xl transition-all"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Identificação do Concurso */}
      <div className="space-y-1">
        <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
          {nome}
        </h3>
        <p className="text-sm text-slate-300">
          Cargo: <strong className="text-cyan-300">{cargo}</strong>
        </p>
      </div>

      {/* Barra de Progresso da Cobertura Total do Edital */}
      <div className="mt-6 p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-200 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            Cobertura do Conteúdo Programático
          </span>
          <span className="font-extrabold text-emerald-400 text-sm">
            {percentualLido}% concluído
          </span>
        </div>

        <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <div
            style={{ width: `${Math.max(5, percentualLido)}%` }}
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full shadow-sm"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span>{topicosMapeados} tópicos mapeados no ciclo</span>
          <span>{disciplinasTotal} disciplinas cadastradas</span>
        </div>
      </div>

      {/* Rodapé do Card com Link para Conteúdo Verticalizado */}
      <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>{disciplinasTotal} disciplinas</span>
          <span>•</span>
          <span>{topicosMapeados} tópicos categorizados</span>
          <span>•</span>
          <span>Pesos calibrados</span>
        </div>

        <button
          type="button"
          onClick={onOpenVerticalizado}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]"
        >
          <ListTree className="h-4 w-4 text-cyan-200" />
          <span>Ver Conteúdo Programático Verticalizado</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
