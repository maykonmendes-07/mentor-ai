"use client";

import React from "react";
import {
  RotateCw,
  Play,
  Pause,
  Clock,
  Target,
  Sparkles,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Flame,
} from "lucide-react";
import { useAppStore, CycleBlock } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export function TodayCycleFlow() {
  const {
    cycleBlocks,
    isStudySessionActive,
    toggleStudySession,
    markBlockCompleted,
  } = useAppStore();

  const currentBlock = cycleBlocks[0]; // Bloco em foco
  const upcomingBlocks = cycleBlocks.slice(1); // Próximos blocos

  if (cycleBlocks.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <RotateCw className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Ciclo Dinâmico de Hoje
              </h3>
              <p className="text-xs text-slate-400">
                Fluxo ordenado por relevância no edital e retenção cognitiva
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/40 p-8 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <BookOpen className="h-6 w-6" />
          </div>
          <h4 className="text-sm font-bold text-white">Nenhum bloco de estudo ativo</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            Seu ciclo está limpo e zerado. Envie um edital ou configure seu ciclo na aba de Ciclo de Estudos para que a IA monte sua grade semanal.
          </p>
          <div className="pt-2">
            <a
              href="/ciclo-estudos"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 hover:text-white border border-slate-700 transition-all"
            >
              <span>Configurar Ciclo Semanal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <RotateCw className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Ciclo Dinâmico de Hoje
            </h3>
            <p className="text-xs text-slate-400">
              Fluxo ordenado por relevância no edital e retenção cognitiva
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex text-[11px] font-semibold text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
          {cycleBlocks.length} blocos programados
        </span>
      </div>

      {/* CARD 1 EM FOCO (Atual / Em Foco) */}
      {currentBlock && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950/40 via-slate-900 to-slate-900 border-2 border-blue-500/50 p-5 sm:p-6 shadow-xl shadow-blue-950/20 transition-all">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Topo do Card em Foco */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm shadow-blue-500/40 animate-pulse">
                <span className="h-2 w-2 rounded-full bg-white" />
                Atual / Em Foco
              </span>
              <span className="text-[11px] font-semibold text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
                {currentBlock.peso}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-slate-950/70 border border-slate-800 px-3 py-1 rounded-xl">
              <Clock className="h-3.5 w-3.5 text-blue-400" />
              <span>Tempo sugerido: {currentBlock.tempoSugerido}</span>
            </div>
          </div>

          {/* Disciplina e Tópico em Destaque */}
          <div className="space-y-1.5 mt-2">
            <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
              {currentBlock.disciplina}
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white leading-snug">
              {currentBlock.topico}
            </h4>
          </div>

          {/* Tipo de Atividade e Metas */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center gap-2.5 text-xs text-slate-200">
              <div className="p-1.5 rounded-lg bg-blue-500/15 text-blue-400">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">
                  Atividade Recomendada
                </span>
                <span className="font-medium">{currentBlock.tipoAtividade}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-200">
              <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400">
                <Target className="h-4 w-4" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block">
                  Meta de Questões
                </span>
                <span className="font-semibold text-emerald-400">
                  {currentBlock.questoesMeta} questões com gabarito
                </span>
              </div>
            </div>
          </div>

          {/* Dica da IA */}
          {currentBlock.dicasEstudo && (
            <div className="mt-3 flex items-start gap-2 text-xs text-slate-400 bg-blue-900/10 border border-blue-500/20 p-2.5 rounded-xl">
              <Sparkles className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-cyan-300">Dica do Mentor:</strong>{" "}
                {currentBlock.dicasEstudo}
              </p>
            </div>
          )}

          {/* Ação: Botão Iniciar Estudo */}
          <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-800/80">
            <div className="text-xs text-slate-400 hidden xs:block">
              {isStudySessionActive
                ? "Cronômetro em contagem no topo da tela"
                : "Ao iniciar, seu progresso diário será computado"}
            </div>

            <button
              type="button"
              onClick={() => toggleStudySession(currentBlock.id)}
              className={cn(
                "w-full xs:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg focus:outline-none",
                isStudySessionActive
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30 ring-2 ring-emerald-400/50"
                  : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30 hover:scale-[1.02]"
              )}
            >
              {isStudySessionActive ? (
                <>
                  <Pause className="h-4 w-4 fill-white" />
                  <span>Sessão em Andamento (Pausar)</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-white" />
                  <span>Iniciar Estudo</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* CARDS SEGUINTES (Próximo, A seguir) */}
      <div className="space-y-2.5 pt-1">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
          Próximas Disciplinas da Sequência
        </div>

        {upcomingBlocks.map((block, index) => {
          const isNext = index === 0;

          return (
            <div
              key={block.id}
              className={cn(
                "p-4 rounded-xl border transition-all duration-200",
                isNext
                  ? "bg-slate-900/90 border-slate-700/80 hover:border-slate-600 shadow-md"
                  : "bg-slate-900/50 border-slate-800/70 opacity-90 hover:opacity-100"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                      isNext
                        ? "bg-slate-800 text-cyan-300 border border-cyan-500/30"
                        : "bg-slate-800/60 text-slate-400 border border-slate-700/50"
                    )}
                  >
                    #{block.ordem}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                          isNext
                            ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                            : "bg-slate-800 text-slate-400 border border-slate-700"
                        )}
                      >
                        {isNext ? "Próximo" : "A seguir"}
                      </span>
                      <span className="text-xs font-semibold text-slate-200">
                        {block.disciplina}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        • {block.peso}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 font-medium mt-1">
                      {block.topico}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {block.tipoAtividade}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:text-right shrink-0 self-end sm:self-center">
                  <div className="text-xs">
                    <span className="font-semibold text-slate-200 block">
                      {block.tempoSugerido}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {block.questoesMeta} questões
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 text-center">
        <a
          href="/ciclo-estudos"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          <span>Abrir Grade Semanal e Calendário Completo</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
