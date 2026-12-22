"use client";

import React, { useState } from "react";
import { BarChart3, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";

interface SubjectPerformance {
  materia: string;
  sigla: string;
  acertoPercent: number;
  questoesTotal: number;
  questoesCertas: number;
  status: "excelente" | "estavel" | "gargalo";
}

const subjectsData: SubjectPerformance[] = [
  {
    materia: "Língua Portuguesa",
    sigla: "Português",
    acertoPercent: 91,
    questoesTotal: 420,
    questoesCertas: 382,
    status: "excelente",
  },
  {
    materia: "Direito Constitucional",
    sigla: "Const.",
    acertoPercent: 88,
    questoesTotal: 310,
    questoesCertas: 273,
    status: "excelente",
  },
  {
    materia: "Direito Penal",
    sigla: "Penal",
    acertoPercent: 84,
    questoesTotal: 220,
    questoesCertas: 185,
    status: "excelente",
  },
  {
    materia: "Direito Processual Civil",
    sigla: "Proc. Civil",
    acertoPercent: 78,
    questoesTotal: 260,
    questoesCertas: 203,
    status: "estavel",
  },
  {
    materia: "Informática",
    sigla: "Informát.",
    acertoPercent: 76,
    questoesTotal: 180,
    questoesCertas: 137,
    status: "estavel",
  },
  {
    materia: "Matemática & RLM",
    sigla: "RLM",
    acertoPercent: 64,
    questoesTotal: 150,
    questoesCertas: 96,
    status: "gargalo",
  },
  {
    materia: "Normas da Corregedoria",
    sigla: "Normas",
    acertoPercent: 68,
    questoesTotal: 110,
    questoesCertas: 75,
    status: "gargalo",
  },
];

export function PerformanceBarChart({ isZero }: { isZero?: boolean }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const metaCorte = 80; // 80% meta ideal

  if (isZero) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/40 p-10 text-center flex flex-col items-center justify-center min-h-[380px]">
        <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
          <BarChart3 className="h-6 w-6" />
        </div>
        <h4 className="text-base font-bold text-white">Desempenho por Disciplina Zerado</h4>
        <p className="text-xs text-slate-400 max-w-sm mt-1 leading-relaxed">
          Nenhuma questão ou bloco concluído até o momento. À medida que você registrar questões no Ciclo de Estudos, este gráfico exibirá sua taxa de acertos individual por matéria.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
      {/* Header do Gráfico */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Desempenho por Disciplina (Taxa de Acertos)
              </h3>
              <p className="text-xs text-slate-400">
                Identificação visual imediata de disciplinas dominadas e gargalos a corrigir
              </p>
            </div>
          </div>

          {/* Legenda de Status */}
          <div className="flex items-center gap-3 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
              <span className="text-slate-300">≥ 80% (Forte)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" />
              <span className="text-slate-300">70-79% (Estável)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
              <span className="text-rose-400 font-semibold">&lt; 70% (Gargalo)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Área do Gráfico de Barras Verticais em SVG */}
      <div className="relative pt-6 pb-2">
        {/* Linha de Referência da Meta (80%) */}
        <div
          className="absolute left-10 right-4 border-b border-dashed border-emerald-500/40 z-10 flex items-center justify-end pointer-events-none"
          style={{ bottom: "calc(80% * 0.72 + 52px)" }}
        >
          <span className="text-[10px] font-bold text-emerald-400 bg-slate-950 px-1.5 py-0.5 rounded border border-emerald-500/30 -translate-y-1/2">
            Meta: 80%
          </span>
        </div>

        {/* Linha de Alerta Crítico (70%) */}
        <div
          className="absolute left-10 right-4 border-b border-dashed border-rose-500/30 z-10 flex items-center justify-end pointer-events-none"
          style={{ bottom: "calc(70% * 0.72 + 52px)" }}
        >
          <span className="text-[9px] font-semibold text-rose-400/80 bg-slate-950 px-1 rounded -translate-y-1/2">
            Crítico: 70%
          </span>
        </div>

        {/* Eixo Y e Grid das Barras */}
        <div className="flex items-end gap-2 sm:gap-4 h-64 w-full pl-8 pr-2 relative">
          {/* Eixo Y Labels */}
          <div className="absolute left-0 top-0 bottom-12 flex flex-col justify-between text-[10px] text-slate-500 font-mono select-none">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>

          {/* Barras Verticais */}
          {subjectsData.map((item, idx) => {
            const isHovered = hoveredIndex === idx;
            const isGargalo = item.acertoPercent < 70;
            const isExcelente = item.acertoPercent >= 80;

            const barColor = isExcelente
              ? "from-emerald-500 to-emerald-400 shadow-emerald-500/20"
              : isGargalo
              ? "from-rose-600 to-rose-400 shadow-rose-500/20"
              : "from-blue-600 to-cyan-400 shadow-cyan-500/20";

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
              >
                {/* Tooltip flutuante ao passar o mouse */}
                {isHovered && (
                  <div className="absolute -top-14 z-30 flex flex-col items-center bg-slate-950 border border-slate-700 p-2 rounded-xl text-center shadow-2xl pointer-events-none min-w-[120px] animate-in fade-in zoom-in-95">
                    <span className="text-[11px] font-bold text-white">
                      {item.materia}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {item.questoesCertas} de {item.questoesTotal} questões
                    </span>
                    <span
                      className={`text-xs font-black ${
                        isExcelente
                          ? "text-emerald-400"
                          : isGargalo
                          ? "text-rose-400"
                          : "text-cyan-400"
                      }`}
                    >
                      {item.acertoPercent}% de aproveitamento
                    </span>
                  </div>
                )}

                {/* Porcentagem no topo da barra */}
                <span
                  className={`text-[11px] font-bold mb-1.5 transition-transform ${
                    isHovered ? "scale-110 font-black" : ""
                  } ${
                    isExcelente
                      ? "text-emerald-400"
                      : isGargalo
                      ? "text-rose-400"
                      : "text-cyan-300"
                  }`}
                >
                  {item.acertoPercent}%
                </span>

                {/* Barra com altura percentual */}
                <div className="w-full max-w-[42px] bg-slate-800/60 rounded-t-xl overflow-hidden h-[180px] flex items-end">
                  <div
                    style={{ height: `${item.acertoPercent}%` }}
                    className={`w-full rounded-t-xl bg-gradient-to-t ${barColor} transition-all duration-500 shadow-lg group-hover:brightness-125`}
                  />
                </div>

                {/* Nome da disciplina no Eixo X */}
                <div className="mt-2.5 text-center w-full">
                  <span
                    className={`text-[11px] font-semibold truncate block ${
                      isHovered
                        ? "text-white"
                        : isGargalo
                        ? "text-rose-300"
                        : "text-slate-400"
                    }`}
                  >
                    {item.sigla}
                  </span>
                  {isGargalo && (
                    <span className="inline-block text-[9px] text-rose-400 font-bold uppercase tracking-wider">
                      Ajustar
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Alerta de Diagnóstico IA sobre o Gráfico */}
      <div className="mt-4 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
          <span className="text-slate-300">
            <strong>Diagnóstico de Gargalos:</strong> RLM (64%) e Normas (68%) estão
            abaixo da linha de corte. A IA programou reforço desses temas no ciclo.
          </span>
        </div>
      </div>
    </div>
  );
}
