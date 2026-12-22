"use client";

import React from "react";
import { Sparkles, Sliders, RotateCw, Calendar } from "lucide-react";
import { useCicloStore } from "@/store/useCicloStore";

export function CicloTopBar() {
  const {
    semanaAtual,
    horasSemanaisMeta,
    openReajusteModal,
    openConfigCargaModal,
  } = useCicloStore();

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-2">
          <Sparkles className="h-3 w-3" />
          <span>{semanaAtual}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
          Ciclo de Estudos Semanal
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Distribuição inteligente de matérias e simulados, balanceada pelo peso do edital e taxa de retenção.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Botão Reajustar Ciclo */}
        <button
          type="button"
          onClick={openReajusteModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all shadow-sm"
        >
          <RotateCw className="h-4 w-4 text-cyan-400" />
          <span>Reajustar Ciclo</span>
        </button>

        {/* Botão Configurar Carga Horária */}
        <button
          type="button"
          onClick={openConfigCargaModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all hover:scale-[1.02]"
        >
          <Sliders className="h-4 w-4" />
          <span>Configurar Carga Horária</span>
        </button>
      </div>
    </div>
  );
}
