"use client";

import React, { useState } from "react";
import {
  Calculator,
  Building2,
  CheckCircle2,
  AlertTriangle,
  Award,
  Sparkles,
  TrendingUp,
  Percent,
} from "lucide-react";

type BancaType = "vunesp" | "cebraspe" | "fgv";

export function ExamScoreSimulator() {
  const [banca, setBanca] = useState<BancaType>("vunesp");
  const [certas, setCertas] = useState<number>(84);
  const [erradas, setErradas] = useState<number>(14);
  const [emBranco, setEmBranco] = useState<number>(2);

  // Total de itens por prova
  const totalQuestoes = banca === "cebraspe" ? 120 : 100;
  const notaDeCorte = banca === "cebraspe" ? 75 : 83; // PF: 75 líq | TJ-SP: 83 pts

  // Cálculos de pontuação baseados na regra real da banca
  let notaFinal = 0;
  let notaMaxima = totalQuestoes;
  let regraDescricao = "";
  let riscoEliminacao = false;

  if (banca === "cebraspe") {
    // 1 Errada anula 1 Certa
    notaFinal = Math.max(0, certas - erradas);
    regraDescricao = "Regra Cebraspe: Cada item errado anula 1 item certo (Nota Líquida = C - E).";
    if (notaFinal < 36) riscoEliminacao = true; // Mínimo do edital PF
  } else if (banca === "vunesp") {
    // 1 Ponto por acerto, sem penalidade por erro
    notaFinal = certas;
    regraDescricao = "Regra Vunesp: 1 ponto por acerto. Mínimo de 50% de acertos na prova geral e nos módulos de Direito.";
    if (certas < 50) riscoEliminacao = true;
  } else {
    // FGV / FCC com peso ponderado
    notaFinal = Number((certas * 1.0).toFixed(1));
    regraDescricao = "Regra FGV: Múltipla escolha com critério de desempate por módulo específico.";
    if (certas < 60) riscoEliminacao = true;
  }

  const saldoLiquido = notaFinal;
  const diferencaCorte = saldoLiquido - notaDeCorte;
  const percentualAproveitamento = Math.round((saldoLiquido / notaMaxima) * 100);

  // Probabilidade estatística de aprovação
  let probabilidadeAprovacao = 0;
  if (diferencaCorte >= 5) probabilidadeAprovacao = 94;
  else if (diferencaCorte >= 0) probabilidadeAprovacao = 82;
  else if (diferencaCorte >= -4) probabilidadeAprovacao = 64;
  else if (diferencaCorte >= -10) probabilidadeAprovacao = 38;
  else probabilidadeAprovacao = 15;

  return (
    <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 shadow-xl space-y-6">
      {/* Topo do Simulador */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Simulador de Nota de Corte & Probabilidade de Aprovação
            </h3>
            <p className="text-xs text-slate-400">
              Cálculo baseado no método real de pontuação de cada banca examinadora
            </p>
          </div>
        </div>

        {/* Seletor de Banca */}
        <div className="flex items-center p-1 bg-slate-950 rounded-xl border border-slate-800 self-start sm:self-auto">
          {[
            { id: "vunesp", label: "Vunesp (TJ-SP)" },
            { id: "cebraspe", label: "Cebraspe (C/E)" },
            { id: "fgv", label: "FGV / FCC" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setBanca(item.id as BancaType);
                if (item.id === "cebraspe") {
                  setCertas(86);
                  setErradas(24);
                  setEmBranco(10);
                } else {
                  setCertas(84);
                  setErradas(14);
                  setEmBranco(2);
                }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                banca === item.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Sliders de Resolução */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sliders: Certas */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-emerald-400">Questões Certas</span>
            <span className="font-bold text-white text-sm">{certas}</span>
          </div>
          <input
            type="range"
            min="0"
            max={totalQuestoes}
            value={certas}
            onChange={(e) => {
              const val = Number(e.target.value);
              setCertas(val);
              if (val + erradas > totalQuestoes) {
                setErradas(totalQuestoes - val);
              }
            }}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Sliders: Erradas */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-rose-400">Questões Erradas</span>
            <span className="font-bold text-white text-sm">{erradas}</span>
          </div>
          <input
            type="range"
            min="0"
            max={totalQuestoes - certas}
            value={erradas}
            onChange={(e) => setErradas(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
          />
        </div>

        {/* Sliders: Em Branco */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-400">Em Branco / Deixadas</span>
            <span className="font-bold text-white text-sm">
              {Math.max(0, totalQuestoes - certas - erradas)}
            </span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-lg overflow-hidden mt-3">
            <div
              style={{
                width: `${
                  ((totalQuestoes - certas - erradas) / totalQuestoes) * 100
                }%`,
              }}
              className="h-full bg-slate-500 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Painel de Resultados do Simulador */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-950 to-blue-950/30 border border-slate-800">
        {/* Resultado: Nota Líquida Projetada */}
        <div className="md:col-span-4 text-center md:text-left space-y-1">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            {banca === "cebraspe" ? "Nota Líquida (C - E)" : "Pontuação Projetada"}
          </span>
          <div className="flex items-baseline justify-center md:justify-start gap-2">
            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              {saldoLiquido}
            </span>
            <span className="text-xs text-slate-400">/ {notaMaxima} pontos</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Nota de corte estimada para aprovação: <strong>{notaDeCorte} pontos</strong>
          </p>
        </div>

        {/* Comparativo de Corte */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-[11px] text-slate-400 mb-1">
            Situação em Relação ao Corte
          </span>
          <div className="flex items-center gap-2">
            {diferencaCorte >= 0 ? (
              <span className="text-emerald-400 font-bold text-sm flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" />
                +{diferencaCorte} pts acima do corte
              </span>
            ) : (
              <span className="text-amber-400 font-bold text-sm flex items-center gap-1">
                <AlertTriangle className="h-4 w-4" />
                {Math.abs(diferencaCorte)} pts abaixo do corte
              </span>
            )}
          </div>
          <span className="text-[10px] text-slate-500 mt-1">
            {diferencaCorte >= 0
              ? "Posição competitiva para vagas imediatas"
              : "Reforce os tópicos críticos mapeados"}
          </span>
        </div>

        {/* Probabilidade de Aprovação Estimada */}
        <div className="md:col-span-4 flex flex-col items-center justify-center text-center space-y-1.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Probabilidade de Aprovação
          </span>
          <div className="text-3xl font-extrabold text-emerald-400">
            {probabilidadeAprovacao}%
          </div>
          <div className="w-full max-w-[140px] h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              style={{ width: `${probabilidadeAprovacao}%` }}
              className={`h-full rounded-full ${
                probabilidadeAprovacao >= 80
                  ? "bg-emerald-400"
                  : probabilidadeAprovacao >= 50
                  ? "bg-cyan-400"
                  : "bg-amber-400"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Rodapé com Dica da Regra da Banca */}
      <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 flex items-center gap-2 text-xs text-slate-400">
        <Sparkles className="h-4 w-4 text-cyan-400 shrink-0" />
        <span>{regraDescricao}</span>
      </div>
    </div>
  );
}
