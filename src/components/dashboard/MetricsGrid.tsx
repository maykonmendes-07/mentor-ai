"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Target,
  Clock,
  Award,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export function MetricsGrid() {
  const { userProfile, activeConcurso } = useAppStore();
  const [stats, setStats] = useState({
    totalHoras: 0,
    totalQuestoes: 0,
    totalAcertos: 0,
    mediaAcertos: 0,
    totalBlocosConcluidos: 0,
  });

  useEffect(() => {
    fetch("/api/estatisticas")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setStats(data);
        }
      })
      .catch(() => {});
  }, []);

  const topicosMapeados = activeConcurso?.topicosMapeados || 0;
  const topicosConcluidos = stats.totalBlocosConcluidos || 0;
  const progressoPercent =
    topicosMapeados > 0 ? Math.min(100, Math.round((topicosConcluidos / topicosMapeados) * 100)) : 0;

  const horasInteiras = Math.floor(stats.totalHoras);
  const minutosRestantes = Math.round((stats.totalHoras - horasInteiras) * 60);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* 1. Progresso Geral */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium">Progresso Geral</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{progressoPercent}%</span>
            <span className="text-xs text-slate-400">da grade concluída</span>
          </div>

          {/* Barra de porcentagem com acento degradê */}
          <div className="mt-3 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.max(progressoPercent, 0)}%` }}
            />
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>
            {topicosConcluidos} de {topicosMapeados} tópicos dominados
          </span>
          <span className="text-cyan-400 font-medium">
            {activeConcurso ? activeConcurso.nome.split("—")[0].trim() : "Sem concurso"}
          </span>
        </div>
      </div>

      {/* 2. Questões Resolvidas */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium">Questões Resolvidas</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Target className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-3xl font-extrabold text-white">
              {stats.totalQuestoes.toLocaleString("pt-BR")}
            </span>
            {stats.totalQuestoes > 0 ? (
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                {stats.mediaAcertos}% acertos
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-500">
                0% acertos
              </span>
            )}
          </div>

          <p className="mt-2 text-xs text-slate-400">
            {stats.totalAcertos} acertos • {Math.max(0, stats.totalQuestoes - stats.totalAcertos)} erros
          </p>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>Meta diária: 50 questões</span>
          <span className="text-emerald-400 font-medium">
            {stats.totalQuestoes > 0 ? "Em andamento" : "Inicie hoje"}
          </span>
        </div>
      </div>

      {/* 3. Tempo Estudado */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between sm:col-span-2 lg:col-span-1">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium">Tempo Líquido Estudado</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Clock className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {horasInteiras}h {minutosRestantes > 0 ? `${minutosRestantes}m` : "00m"}
            </span>
            <span className="text-xs text-slate-400">
              líquidas acumuladas
            </span>
          </div>

          <div className="mt-3 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
              style={{
                width: `${Math.min(
                  100,
                  Math.round(((stats.totalHoras) / (userProfile.metaDiariaHoras || 4)) * 100)
                )}%`,
              }}
            />
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>Meta diária: {userProfile.metaDiariaHoras || 4}h líquidas</span>
          <span className="text-cyan-400 font-medium">
            {stats.totalHoras > 0 ? "Registrado" : "0h hoje"}
          </span>
        </div>
      </div>
    </div>
  );
}
