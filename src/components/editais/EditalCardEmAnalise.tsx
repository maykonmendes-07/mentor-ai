"use client";

import React, { useState, useEffect } from "react";
import {
  RotateCw,
  Sparkles,
  Trash2,
} from "lucide-react";

interface EditalCardEmAnaliseProps {
  id?: string;
  concursoNome?: string;
  cargo?: string;
  banca?: string;
  arquivo?: string;
  progressoInicial?: number;
  onDelete?: (id: string) => void;
}

export function EditalCardEmAnalise({
  id,
  concursoNome = "TRF-3 — Tribunal Regional Federal da 3ª Região",
  cargo = "Analista Judiciário — Área Judiciária",
  banca = "FCC (Fundação Carlos Chagas)",
  arquivo = "Edital_Abertura_TRF3_2026.pdf",
  progressoInicial = 65,
  onDelete,
}: EditalCardEmAnaliseProps) {
  const [progress, setProgress] = useState(progressoInicial);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev < 95 ? prev + 1 : prev));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-900/90 border border-amber-500/40 p-6 shadow-xl shadow-amber-950/10">
      {/* Glow Suave Âmbar */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Topo do Card */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          {/* Badge Amarela 'Em análise de IA' */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs font-bold text-amber-300 shadow-sm animate-pulse">
            <RotateCw className="h-3.5 w-3.5 animate-spin text-amber-400" />
            Em análise de IA
          </span>

          <span className="text-xs font-semibold text-slate-300 bg-slate-800 border border-slate-700 px-2.5 py-0.5 rounded-full">
            {banca}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">
            Arquivo: <strong>{arquivo}</strong>
          </span>

          {id && onDelete && (
            <button
              type="button"
              onClick={() => onDelete(id)}
              title="Cancelar e excluir edital"
              aria-label="Excluir edital"
              className="p-1 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors ml-2"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Identificação */}
      <div className="space-y-1">
        <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          {concursoNome}
        </h4>
        <p className="text-xs sm:text-sm text-slate-300">
          Cargo: <strong className="text-cyan-300">{cargo}</strong>
        </p>
      </div>

      {/* Barra de Progresso com Pulso */}
      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-300 font-medium flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-spin" />
            Estruturando disciplinas, tópicos e matriz de pesos
          </span>
          <span className="font-bold text-amber-400">{progress}%</span>
        </div>

        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full transition-all duration-300 shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
