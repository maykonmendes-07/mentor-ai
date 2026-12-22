"use client";

import React from "react";
import {
  RotateCw,
  Brain,
  CalendarDays,
  Sparkles,
  CheckCircle2,
  Info,
} from "lucide-react";

export type RevisionMethod = "srs" | "periodica";

interface RevisionMethodSelectorProps {
  selectedMethod: RevisionMethod;
  onChange: (method: RevisionMethod) => void;
}

export function RevisionMethodSelector({
  selectedMethod,
  onChange,
}: RevisionMethodSelectorProps) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <RotateCw className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Método de Revisão do Ciclo
            </h3>
            <p className="text-xs text-slate-400">
              Escolha como o algoritmo de IA deve agendar as sessões de reforço de conteúdo
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
          Motor de Aprendizagem
        </span>
      </div>

      {/* Seletor em Cards Lado a Lado */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {/* Opção 1: Repetição Espaçada (SRS) */}
        <div
          onClick={() => onChange("srs")}
          className={`relative p-5 rounded-2xl border cursor-pointer transition-all ${
            selectedMethod === "srs"
              ? "bg-blue-950/20 border-blue-500/60 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/30"
              : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950/80"
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div
                className={`p-2 rounded-xl ${
                  selectedMethod === "srs"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  Repetição Espaçada (SRS)
                </h4>
                <span className="text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">
                  Algoritmo Adaptativo SM-2
                </span>
              </div>
            </div>

            <div
              className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                selectedMethod === "srs"
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-slate-700 bg-transparent"
              }`}
            >
              {selectedMethod === "srs" && <span className="h-2 w-2 rounded-full bg-white" />}
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Calcula intervalos dinâmicos com base nos seus <strong>erros e acertos</strong> nas questões.
            Tópicos com menor índice de acerto voltam mais rápido ao ciclo, enquanto temas consolidados têm intervalo ampliado.
          </p>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Intervalos flexíveis</span>
            <span className="text-emerald-400 font-medium">Recomendado para editais densos</span>
          </div>
        </div>

        {/* Opção 2: Revisões Periódicas (24h/7d/30d) */}
        <div
          onClick={() => onChange("periodica")}
          className={`relative p-5 rounded-2xl border cursor-pointer transition-all ${
            selectedMethod === "periodica"
              ? "bg-blue-950/20 border-blue-500/60 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/30"
              : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950/80"
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div
                className={`p-2 rounded-xl ${
                  selectedMethod === "periodica"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                <CalendarDays className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  Revisões Periódicas (24h / 7d / 30d)
                </h4>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  Método Clássico de Ebbinghaus
                </span>
              </div>
            </div>

            <div
              className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                selectedMethod === "periodica"
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-slate-700 bg-transparent"
              }`}
            >
              {selectedMethod === "periodica" && <span className="h-2 w-2 rounded-full bg-white" />}
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Revisão programada em marcos temporais fixos pós-primeiro contato: no <strong>dia seguinte (24h)</strong>, após <strong>7 dias</strong> e após <strong>30 dias</strong> do estudo inicial da matéria.
          </p>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Marcos fixos no calendário</span>
            <span className="text-cyan-400 font-medium">Ideal para previsibilidade</span>
          </div>
        </div>
      </div>
    </div>
  );
}
