"use client";

import React from "react";
import {
  Calendar,
  Layers,
  ArrowRight,
  Trash2,
} from "lucide-react";

interface EditalCardPlanejadoProps {
  id: string;
  nome: string;
  cargo: string;
  banca: string;
  dataProvaPrevista: string;
  topicosMapeados: number;
  disciplinasTotal: number;
  onSetAtivo?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function EditalCardPlanejado({
  id,
  nome,
  cargo,
  banca,
  dataProvaPrevista,
  topicosMapeados,
  disciplinasTotal,
  onSetAtivo,
  onDelete,
}: EditalCardPlanejadoProps) {
  return (
    <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5 sm:p-6 shadow-md hover:border-slate-700/80 transition-all flex flex-col justify-between">
      <div>
        {/* Topo com Badge 'Planejado' e Botão de Excluir */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-xs font-semibold text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Planejado
            </span>

            <span className="text-[11px] font-medium text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-md">
              {banca}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              <span>Prevista: <strong className="text-slate-200">{dataProvaPrevista}</strong></span>
            </div>

            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(id)}
                title="Excluir concurso"
                aria-label="Excluir concurso"
                className="p-1 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Título e Cargo */}
        <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
          {nome}
        </h4>
        <p className="text-xs text-slate-400 mt-0.5">
          Cargo: <span className="text-slate-200 font-medium">{cargo}</span>
        </p>

        {/* Tópicos Mapeados */}
        <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Layers className="h-4 w-4 text-cyan-400" />
            <span>Tópicos Mapeados por IA:</span>
          </div>
          <span className="font-bold text-cyan-300">
            {topicosMapeados} tópicos ({disciplinasTotal} matérias)
          </span>
        </div>
      </div>

      {/* Ações */}
      <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex items-center justify-between">
        <span className="text-[11px] text-slate-500">
          Edital anterior processado
        </span>

        <button
          type="button"
          onClick={() => onSetAtivo && onSetAtivo(id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-blue-500 transition-all shadow-sm"
        >
          <span>Tornar Foco Ativo</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
