"use client";

import React, { useState } from "react";
import {
  Search,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Target,
  ArrowRight,
  Filter,
  Sparkles,
  Zap,
} from "lucide-react";

interface TopicDetail {
  id: string;
  disciplina: string;
  topico: string;
  tempoGastoMin: number;
  questoesFeitas: number;
  questoesCertas: number;
  taxaAcerto: number;
  isCritico: boolean;
  pesoEdital: "Alto" | "Médio" | "Baixo";
}

const TOPICS_DATA: TopicDetail[] = [
  {
    id: "t-1",
    disciplina: "Direito Constitucional",
    topico: "Art. 5º CF/88 — Remédios Constitucionais e Direitos Fundamentais",
    tempoGastoMin: 270,
    questoesFeitas: 140,
    questoesCertas: 124,
    taxaAcerto: 88.5,
    isCritico: false,
    pesoEdital: "Alto",
  },
  {
    id: "t-2",
    disciplina: "Matemática & RLM",
    topico: "Equivalências Lógicas e Negação de Proposições Compostas",
    tempoGastoMin: 210,
    questoesFeitas: 95,
    questoesCertas: 58,
    taxaAcerto: 61.0,
    isCritico: true, // < 70%
    pesoEdital: "Médio",
  },
  {
    id: "t-3",
    disciplina: "Língua Portuguesa",
    topico: "Crase (Casos Facultativos, Proibidos e Diante de Pronomes)",
    tempoGastoMin: 240,
    questoesFeitas: 160,
    questoesCertas: 147,
    taxaAcerto: 91.8,
    isCritico: false,
    pesoEdital: "Alto",
  },
  {
    id: "t-4",
    disciplina: "Normas da Corregedoria",
    topico: "Tomo I - Dos Ofícios de Justiça (Livros Obrigatórios e Cargas)",
    tempoGastoMin: 120,
    questoesFeitas: 70,
    questoesCertas: 45,
    taxaAcerto: 64.2,
    isCritico: true, // < 70%
    pesoEdital: "Médio",
  },
  {
    id: "t-5",
    disciplina: "Direito Processual Civil",
    topico: "Prazos Processuais e Citação Eletrônica (Arts. 218 a 246 CPC)",
    tempoGastoMin: 180,
    questoesFeitas: 110,
    questoesCertas: 86,
    taxaAcerto: 78.1,
    isCritico: false,
    pesoEdital: "Alto",
  },
  {
    id: "t-6",
    disciplina: "Direito Penal",
    topico: "Crimes Praticados por Funcionário Público contra a Adm. (Arts. 312 a 327)",
    tempoGastoMin: 150,
    questoesFeitas: 90,
    questoesCertas: 76,
    taxaAcerto: 84.4,
    isCritico: false,
    pesoEdital: "Médio",
  },
  {
    id: "t-7",
    disciplina: "Informática",
    topico: "Funções Avançadas do MS Excel (PROCV, SE e Fórmulas de Texto)",
    tempoGastoMin: 135,
    questoesFeitas: 80,
    questoesCertas: 53,
    taxaAcerto: 66.2,
    isCritico: true, // < 70%
    pesoEdital: "Médio",
  },
  {
    id: "t-8",
    disciplina: "Língua Portuguesa",
    topico: "Concordância Verbal e Nominal (Regras Especiais Vunesp)",
    tempoGastoMin: 190,
    questoesFeitas: 120,
    questoesCertas: 106,
    taxaAcerto: 88.3,
    isCritico: false,
    pesoEdital: "Alto",
  },
];

export function TopicsDetailTable({ isZero }: { isZero?: boolean }) {
  const [filtro, setFiltro] = useState<"todos" | "criticos" | "fortes">("todos");
  const [busca, setBusca] = useState("");

  const formatHorasMin = (minutos: number) => {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return `${h}h ${m ? `${m}m` : ""}`;
  };

  const dataSource = isZero ? [] : TOPICS_DATA;

  const topicosFiltrados = dataSource.filter((item) => {
    const matchBusca =
      item.disciplina.toLowerCase().includes(busca.toLowerCase()) ||
      item.topico.toLowerCase().includes(busca.toLowerCase());

    if (!matchBusca) return false;

    if (filtro === "criticos") return item.isCritico;
    if (filtro === "fortes") return item.taxaAcerto >= 80;
    return true;
  });

  const totalCriticos = TOPICS_DATA.filter((t) => t.isCritico).length;

  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 shadow-xl space-y-5">
      {/* Topo com Título e Alerta de Gargalos Críticos */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white">
              Detalhamento de Tópicos do Edital
            </h3>
            {totalCriticos > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] font-bold text-rose-300 animate-pulse">
                <AlertTriangle className="h-3 w-3 text-rose-400" />
                {totalCriticos} tópicos críticos detectados
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Métricas por conteúdo programático com alerta automático para taxas inferiores a 70%.
          </p>
        </div>

        {/* Barra de Filtros e Busca */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Campo de Busca */}
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Buscar disciplina ou tópico..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-56 sm:w-64"
            />
          </div>

          {/* Botões de Filtro */}
          <div className="flex items-center p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setFiltro("todos")}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                filtro === "todos"
                  ? "bg-slate-800 text-white font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Todos ({TOPICS_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => setFiltro("criticos")}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                filtro === "criticos"
                  ? "bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30"
                  : "text-rose-400/80 hover:text-rose-300"
              }`}
            >
              Críticos ({totalCriticos})
            </button>
            <button
              type="button"
              onClick={() => setFiltro("fortes")}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                filtro === "fortes"
                  ? "bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30"
                  : "text-emerald-400/80 hover:text-emerald-300"
              }`}
            >
              Fortes (≥80%)
            </button>
          </div>
        </div>
      </div>

      {/* Tabela de Tópicos */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950/80 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">Disciplina & Tópico</th>
              <th className="py-3 px-4">Tempo Investido</th>
              <th className="py-3 px-4">Questões Feitas</th>
              <th className="py-3 px-4">Taxa de Acerto</th>
              <th className="py-3 px-4">Diagnóstico</th>
              <th className="py-3 px-4 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 bg-slate-900/40">
            {topicosFiltrados.map((item) => (
              <tr
                key={item.id}
                className={`transition-colors hover:bg-slate-800/40 ${
                  item.isCritico ? "bg-rose-950/10" : ""
                }`}
              >
                {/* Disciplina e Tópico */}
                <td className="py-3.5 px-4 max-w-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-blue-300 shrink-0">
                      {item.disciplina}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      Peso {item.pesoEdital}
                    </span>
                  </div>
                  <div className="font-semibold text-slate-100 text-xs mt-1 leading-snug">
                    {item.topico}
                  </div>
                </td>

                {/* Tempo Investido */}
                <td className="py-3.5 px-4 whitespace-nowrap text-slate-300">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    <span>{formatHorasMin(item.tempoGastoMin)}</span>
                  </div>
                </td>

                {/* Questões Feitas */}
                <td className="py-3.5 px-4 whitespace-nowrap text-slate-300">
                  <div className="font-semibold text-white">
                    {item.questoesFeitas} qsts
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {item.questoesCertas} certas • {item.questoesFeitas - item.questoesCertas} erros
                  </div>
                </td>

                {/* Taxa de Acerto */}
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-black text-xs ${
                        item.isCritico
                          ? "text-rose-400"
                          : item.taxaAcerto >= 80
                          ? "text-emerald-400"
                          : "text-cyan-400"
                      }`}
                    >
                      {item.taxaAcerto}%
                    </span>
                  </div>
                  <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                    <div
                      style={{ width: `${item.taxaAcerto}%` }}
                      className={`h-full rounded-full ${
                        item.isCritico
                          ? "bg-rose-500"
                          : item.taxaAcerto >= 80
                          ? "bg-emerald-400"
                          : "bg-cyan-400"
                      }`}
                    />
                  </div>
                </td>

                {/* Diagnóstico / Alerta Automático */}
                <td className="py-3.5 px-4 whitespace-nowrap">
                  {item.isCritico ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] font-bold text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                      <span>Tópico Crítico (&lt;70%)</span>
                    </span>
                  ) : item.taxaAcerto >= 80 ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-bold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Consolidado</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-[11px] font-semibold text-cyan-300">
                      <span>Em Evolução</span>
                    </span>
                  )}
                </td>

                {/* Ação Praticar */}
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-sm ${
                      item.isCritico
                        ? "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white"
                    }`}
                  >
                    <span>{item.isCritico ? "Reforçar" : "Praticar"}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {topicosFiltrados.length === 0 && (
        <div className="py-8 text-center text-xs text-slate-500">
          Nenhum tópico encontrado para o filtro aplicado.
        </div>
      )}
    </div>
  );
}
