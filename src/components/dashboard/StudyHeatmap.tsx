"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Flame, Trophy, Calendar, Sparkles, TrendingUp } from "lucide-react";

interface DayActivity {
  date: string; // YYYY-MM-DD
  dayOfWeek: number; // 0-6 (Dom-Sab)
  hours: number;
  questions: number;
  accuracy: number;
  level: 0 | 1 | 2 | 3 | 4; // 0=0h, 1=<1.5h, 2=1.5h-3h, 3=3h-4.5h, 4=4.5h+
}

export function StudyHeatmap() {
  const [hoveredDay, setHoveredDay] = useState<DayActivity | null>(null);
  const [data, setData] = useState<{
    weeks: DayActivity[][];
    stats: {
      currentStreak: number;
      maxStreak: number;
      totalHours: number;
      totalQuestions: number;
      activeDaysCount: number;
      avgDailyHours: string;
    };
  } | null>(null);

  useEffect(() => {
    // Carrega estatísticas reais para verificar se há sessões
    fetch("/api/estatisticas")
      .then((res) => (res.ok ? res.json() : null))
      .then((statsData) => {
        const today = new Date();
        const days: DayActivity[] = [];
        const totalDays = 112; // 16 semanas * 7 dias

        // Se o sistema está zerado (totalBlocosConcluidos === 0)
        const isZero = !statsData || statsData.totalBlocosConcluidos === 0;

        for (let i = totalDays - 1; i >= 0; i--) {
          const d = new Date(today);
          d.setDate(today.getDate() - i);
          const dateStr = d.toISOString().split("T")[0];
          const dayOfWeek = d.getDay();

          days.push({
            date: dateStr,
            dayOfWeek,
            hours: 0,
            questions: 0,
            accuracy: 0,
            level: 0,
          });
        }

        const weeksArr: DayActivity[][] = [];
        for (let i = 0; i < days.length; i += 7) {
          weeksArr.push(days.slice(i, i + 7));
        }

        setData({
          weeks: weeksArr,
          stats: {
            currentStreak: isZero ? 0 : statsData.streakDias || 0,
            maxStreak: isZero ? 0 : statsData.streakDias || 0,
            totalHours: isZero ? 0 : statsData.totalHoras || 0,
            totalQuestions: isZero ? 0 : statsData.totalQuestoes || 0,
            activeDaysCount: isZero ? 0 : (statsData.totalBlocosConcluidos > 0 ? 1 : 0),
            avgDailyHours: isZero ? "0.0" : String(statsData.totalHoras || 0),
          },
        });
      })
      .catch(() => {
        // Fallback zerado
        const days: DayActivity[] = [];
        for (let i = 111; i >= 0; i--) {
          days.push({
            date: "",
            dayOfWeek: i % 7,
            hours: 0,
            questions: 0,
            accuracy: 0,
            level: 0,
          });
        }
        const weeksArr: DayActivity[][] = [];
        for (let i = 0; i < days.length; i += 7) {
          weeksArr.push(days.slice(i, i + 7));
        }
        setData({
          weeks: weeksArr,
          stats: {
            currentStreak: 0,
            maxStreak: 0,
            totalHours: 0,
            totalQuestions: 0,
            activeDaysCount: 0,
            avgDailyHours: "0.0",
          },
        });
      });
  }, []);

  const weeks = data?.weeks || [];
  const stats = data?.stats || {
    currentStreak: 0,
    maxStreak: 0,
    totalHours: 0,
    totalQuestions: 0,
    activeDaysCount: 0,
    avgDailyHours: "0.0",
  };

  const getCellColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-emerald-950/60 border-emerald-800/40 hover:border-emerald-500/70";
      case 2:
        return "bg-emerald-800/80 border-emerald-700/60 hover:border-emerald-400";
      case 3:
        return "bg-emerald-600 border-emerald-500 hover:border-emerald-300 shadow-sm shadow-emerald-500/20";
      case 4:
        return "bg-emerald-400 border-emerald-300 hover:border-white shadow-sm shadow-emerald-400/30";
      default:
        return "bg-slate-900/60 border-slate-800/40 hover:border-slate-700";
    }
  };

  const formatDate = (dateStr: string) => {
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 backdrop-blur-sm transition-all hover:border-slate-750">
      {/* Header do Componente com KPIs de Consistência */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-emerald-400" />
              Consistência & Heatmap de Estudos
            </h3>
            <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
              Últimas 16 semanas
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Mapeamento de horas líquidas e volume de questões por dia.
          </p>
        </div>

        {/* Badges de Streak & Recorde */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/25">
            <Flame className="h-4 w-4 text-orange-400 animate-pulse" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold tracking-wider text-orange-400/90">
                Ofensiva Atual
              </div>
              <div className="text-sm font-black text-orange-300">
                {stats.currentStreak} dias seguidos
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <Trophy className="h-4 w-4 text-amber-400" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold tracking-wider text-amber-400/80">
                Maior Sequência
              </div>
              <div className="text-sm font-black text-amber-300">
                {stats.maxStreak} dias
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid do Heatmap (16 semanas x 7 dias) */}
      <div className="mt-5 overflow-x-auto pb-2">
        <div className="min-w-[620px]">
          <div className="flex gap-1.5">
            {/* Rótulos dos dias da semana */}
            <div className="flex flex-col justify-between text-[10px] text-slate-400 font-medium pr-2 py-0.5 select-none">
              <span>Dom</span>
              <span>Seg</span>
              <span>Ter</span>
              <span>Qua</span>
              <span>Qui</span>
              <span>Sex</span>
              <span>Sáb</span>
            </div>

            {/* Colunas de Semanas */}
            <div className="flex gap-1.5 flex-1">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5 flex-1">
                  {week.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`h-4 w-full rounded-[3px] border transition-all cursor-pointer ${getCellColor(
                        day.level
                      )}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legenda e Tooltip dinâmico */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 pt-3 border-t border-slate-800/60">
            {/* Informação do dia com hover */}
            <div className="min-h-[22px] flex items-center">
              {hoveredDay ? (
                <div className="flex items-center gap-2 text-slate-200">
                  <span className="font-semibold text-white">
                    {formatDate(hoveredDay.date)}:
                  </span>
                  {hoveredDay.hours > 0 ? (
                    <span>
                      <strong className="text-emerald-400">{hoveredDay.hours}h líquidas</strong> •{" "}
                      <strong className="text-cyan-400">{hoveredDay.questions} questões</strong> ({hoveredDay.accuracy}% acertos)
                    </span>
                  ) : (
                    <span className="text-slate-400">Dia de descanso / sem registros</span>
                  )}
                </div>
              ) : (
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                  Passe o cursor sobre um dia para ver os detalhes
                </span>
              )}
            </div>

            {/* Escala de cores */}
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span>Menos</span>
              <div className="h-3 w-3 rounded-[2px] bg-slate-900 border border-slate-800" title="0h" />
              <div className="h-3 w-3 rounded-[2px] bg-emerald-950/70 border border-emerald-800/40" title="< 2h" />
              <div className="h-3 w-3 rounded-[2px] bg-emerald-800 border border-emerald-700/60" title="2h - 3.5h" />
              <div className="h-3 w-3 rounded-[2px] bg-emerald-600 border border-emerald-500" title="3.5h - 5h" />
              <div className="h-3 w-3 rounded-[2px] bg-emerald-400 border border-emerald-300" title="5h+" />
              <span>Mais</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Resumo de Produtividade */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-slate-800/60">
        <div className="rounded-xl bg-slate-950/60 border border-slate-800/70 p-2.5">
          <div className="text-[11px] text-slate-400">Total no Período</div>
          <div className="text-base font-bold text-white mt-0.5">{stats.totalHours}h líquidas</div>
        </div>
        <div className="rounded-xl bg-slate-950/60 border border-slate-800/70 p-2.5">
          <div className="text-[11px] text-slate-400">Questões Realizadas</div>
          <div className="text-base font-bold text-cyan-400 mt-0.5">{stats.totalQuestions} un</div>
        </div>
        <div className="rounded-xl bg-slate-950/60 border border-slate-800/70 p-2.5">
          <div className="text-[11px] text-slate-400">Média em Dias Ativos</div>
          <div className="text-base font-bold text-emerald-400 mt-0.5">{stats.avgDailyHours}h / dia</div>
        </div>
        <div className="rounded-xl bg-slate-950/60 border border-slate-800/70 p-2.5">
          <div className="text-[11px] text-slate-400">Taxa de Adesão</div>
          <div className="text-base font-bold text-blue-400 mt-0.5">
            {Math.round((stats.activeDaysCount / 112) * 100)}% dos dias
          </div>
        </div>
      </div>
    </div>
  );
}
