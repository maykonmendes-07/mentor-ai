"use client";

import React, { useState } from "react";
import { PieChart, Clock, Target, Layers } from "lucide-react";

interface DisciplineSlice {
  nome: string;
  horas: number;
  questoes: number;
  corHex: string;
  corClass: string;
}

const distributionData: DisciplineSlice[] = [
  {
    nome: "Português",
    horas: 11.5,
    questoes: 420,
    corHex: "#06b6d4", // ciano
    corClass: "bg-cyan-500",
  },
  {
    nome: "Constitucional",
    horas: 8.5,
    questoes: 310,
    corHex: "#3b82f6", // azul
    corClass: "bg-blue-500",
  },
  {
    nome: "Proc. Civil",
    horas: 7.0,
    questoes: 260,
    corHex: "#8b5cf6", // roxo
    corClass: "bg-purple-500",
  },
  {
    nome: "Penal",
    horas: 5.5,
    questoes: 220,
    corHex: "#f43f5e", // rose
    corClass: "bg-rose-500",
  },
  {
    nome: "Informática",
    horas: 4.0,
    questoes: 180,
    corHex: "#10b981", // esmeralda
    corClass: "bg-emerald-500",
  },
  {
    nome: "RLM",
    horas: 3.5,
    questoes: 150,
    corHex: "#f59e0b", // ambar
    corClass: "bg-amber-500",
  },
  {
    nome: "Normas",
    horas: 2.0,
    questoes: 110,
    corHex: "#ec4899", // rosa
    corClass: "bg-pink-500",
  },
];

export function DistributionDonutChart({ isZero }: { isZero?: boolean }) {
  const [viewMode, setViewMode] = useState<"horas" | "questoes">("horas");
  const [hoveredSubject, setHoveredSubject] = useState<string | null>(null);

  if (isZero) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/40 p-10 text-center flex flex-col items-center justify-center min-h-[380px]">
        <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-3">
          <PieChart className="h-6 w-6" />
        </div>
        <h4 className="text-base font-bold text-white">Distribuição de Tempo e Volume Zerada</h4>
        <p className="text-xs text-slate-400 max-w-sm mt-1 leading-relaxed">
          Nenhuma hora líquida contabilizada no momento. Conforme você for estudando, o gráfico circular mapeará automaticamente a proporção de horas e questões por matéria.
        </p>
      </div>
    );
  }

  const totalHoras = distributionData.reduce((acc, curr) => acc + curr.horas, 0);
  const totalQuestoes = distributionData.reduce(
    (acc, curr) => acc + curr.questoes,
    0
  );

  const total = viewMode === "horas" ? totalHoras : totalQuestoes;

  // Cálculo dos arcos do Donut (raio 40, perímetro 2 * PI * 40 ≈ 251.32)
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  let accumulatedOffset = 0;

  const slices = distributionData.map((item) => {
    const value = viewMode === "horas" ? item.horas : item.questoes;
    const percentage = (value / total) * 100;
    const strokeDasharray = `${(percentage * circumference) / 100} ${circumference}`;
    const strokeDashoffset = -accumulatedOffset;
    accumulatedOffset += (percentage * circumference) / 100;

    return {
      ...item,
      value,
      percentage: percentage.toFixed(1),
      strokeDasharray,
      strokeDashoffset,
    };
  });

  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
      {/* Header com Toggle Horas vs Questões */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <PieChart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Distribuição de Tempo & Volume
              </h3>
              <p className="text-xs text-slate-400">
                Proporção de dedicação por matéria
              </p>
            </div>
          </div>

          {/* Toggle Button */}
          <div className="flex items-center p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode("horas")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === "horas"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>Horas (h)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("questoes")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === "questoes"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Target className="h-3.5 w-3.5" />
              <span>Questões (un)</span>
            </button>
          </div>
        </div>

        {/* Visualização: Donut SVG + Legenda Lateral */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Donut Chart SVG */}
          <div className="md:col-span-5 flex items-center justify-center relative">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full -rotate-90 transform"
              >
                {/* Trilha de fundo */}
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="transparent"
                  stroke="#1e293b"
                  strokeWidth="12"
                />

                {/* Fatias do Donut */}
                {slices.map((slice, i) => {
                  const isHovered = hoveredSubject === slice.nome;
                  return (
                    <circle
                      key={i}
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="transparent"
                      stroke={slice.corHex}
                      strokeWidth={isHovered ? "15" : "12"}
                      strokeDasharray={slice.strokeDasharray}
                      strokeDashoffset={slice.strokeDashoffset}
                      strokeLinecap="butt"
                      className="transition-all duration-300 cursor-pointer"
                      onMouseEnter={() => setHoveredSubject(slice.nome)}
                      onMouseLeave={() => setHoveredSubject(null)}
                    />
                  );
                })}
              </svg>

              {/* Centro do Donut */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-2xl font-black text-white leading-none">
                  {viewMode === "horas"
                    ? `${totalHoras}h`
                    : `${totalQuestoes.toLocaleString("pt-BR")}`}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mt-1">
                  {viewMode === "horas" ? "Total Líquido" : "Questões"}
                </span>
              </div>
            </div>
          </div>

          {/* Legenda Lateral com Percentuais */}
          <div className="md:col-span-7 space-y-2">
            {slices.map((slice, idx) => {
              const isHovered = hoveredSubject === slice.nome;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredSubject(slice.nome)}
                  onMouseLeave={() => setHoveredSubject(null)}
                  className={`flex items-center justify-between p-2 rounded-xl text-xs transition-colors cursor-pointer ${
                    isHovered
                      ? "bg-slate-800/80 border border-slate-700"
                      : "hover:bg-slate-800/40 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${slice.corClass} shrink-0`}
                    />
                    <span
                      className={`font-medium ${
                        isHovered ? "text-white font-bold" : "text-slate-300"
                      }`}
                    >
                      {slice.nome}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 font-mono text-[11px]">
                      {viewMode === "horas"
                        ? `${slice.horas}h`
                        : `${slice.questoes} qsts`}
                    </span>
                    <span className="text-slate-200 font-bold bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800 text-[11px]">
                      {slice.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span>Equilíbrio ideal sugerido pelo edital</span>
        <span className="text-cyan-400 font-medium">
          Português + Direito = 78% do tempo
        </span>
      </div>
    </div>
  );
}
