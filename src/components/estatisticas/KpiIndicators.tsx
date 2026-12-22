"use client";

import React, { useState, useEffect } from "react";
import {
  Clock,
  Target,
  Award,
  Flame,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

interface KpiData {
  totalHoras: number;
  totalQuestoes: number;
  totalAcertos: number;
  mediaAcertos: number;
  streakDias: number;
}

export function KpiIndicators({ data }: { data?: KpiData }) {
  const { userProfile } = useAppStore();
  const [stats, setStats] = useState<KpiData>({
    totalHoras: data?.totalHoras || 0,
    totalQuestoes: data?.totalQuestoes || 0,
    totalAcertos: data?.totalAcertos || 0,
    mediaAcertos: data?.mediaAcertos || 0,
    streakDias: data?.streakDias || 0,
  });

  useEffect(() => {
    if (data) {
      setStats(data);
    } else {
      fetch("/api/estatisticas")
        .then((res) => (res.ok ? res.json() : null))
        .then((d) => {
          if (d) setStats(d);
        })
        .catch(() => {});
    }
  }, [data]);

  const horasInteiras = Math.floor(stats.totalHoras);
  const minutosRestantes = Math.round((stats.totalHoras - horasInteiras) * 60);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Tempo Total Estudado */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              Tempo Total Estudado
            </span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Clock className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {horasInteiras}h {minutosRestantes > 0 ? `${minutosRestantes}m` : ""}
            </span>
            <span className="text-xs text-slate-400">líquidas no ciclo</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">
            Meta diária: {userProfile.metaDiariaHoras || 4}h
          </span>
          <span className="text-cyan-400 font-semibold">
            {stats.totalHoras > 0 ? "Ativo" : "Zerado"}
          </span>
        </div>
      </div>

      {/* 2. Média Geral de Acertos */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              Média Geral de Acertos
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Target className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {stats.mediaAcertos}%
            </span>
            {stats.totalQuestoes > 0 ? (
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                {stats.mediaAcertos >= 80 ? "Alta performance" : "Em evolução"}
              </span>
            ) : (
              <span className="text-xs text-slate-500">Sem questões</span>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">
            {stats.totalAcertos} certas de {stats.totalQuestoes}
          </span>
          <span className="text-emerald-400 font-semibold">
            {stats.totalQuestoes > 0 ? "Métrica ativa" : "0%"}
          </span>
        </div>
      </div>

      {/* 3. Total de Questões Resolvidas */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              Total de Questões
            </span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Award className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {stats.totalQuestoes.toLocaleString("pt-BR")}
            </span>
            <span className="text-xs text-slate-400">questões feitas</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">Erros registrados:</span>
          <span className="text-rose-400 font-semibold">
            {Math.max(0, stats.totalQuestoes - stats.totalAcertos)} questões
          </span>
        </div>
      </div>

      {/* 4. Ofensiva Atual (Streak) */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[11px]">
              Ofensiva (Streak)
            </span>
            <div className="p-2 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20">
              <Flame className="h-4 w-4" />
            </div>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {stats.streakDias}
            </span>
            <span className="text-xs text-slate-400">dias ininterruptos</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">Consistência:</span>
          <span className="text-orange-400 font-semibold">
            {stats.streakDias > 0 ? "Ofensiva ativa 🔥" : "Inicie hoje"}
          </span>
        </div>
      </div>
    </div>
  );
}
