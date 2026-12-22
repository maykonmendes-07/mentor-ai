"use client";

import React, { useEffect } from "react";
import {
  Clock,
  Target,
  CheckCircle2,
  Play,
  RotateCw,
  Sparkles,
  Award,
  ChevronRight,
  Flame,
  Trash2,
} from "lucide-react";
import { useCicloStore, StudyBlock } from "@/store/useCicloStore";
import { cn } from "@/lib/utils";

const DIAS_DA_SEMANA: Array<StudyBlock["diaSemana"]> = [
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
  "Domingo",
];

export function WeeklyCalendarGrid() {
  const { blocos, openCompleteModal, iniciarBloco, removerBloco, carregarDoBanco } = useCicloStore();

  useEffect(() => {
    carregarDoBanco();
  }, [carregarDoBanco]);

  const getBadgeColor = (cor: StudyBlock["disciplinaCor"]) => {
    switch (cor) {
      case "blue":
        return "bg-blue-500/15 text-blue-300 border-blue-500/30";
      case "cyan":
        return "bg-cyan-500/15 text-cyan-300 border-cyan-500/30";
      case "emerald":
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
      case "purple":
        return "bg-purple-500/15 text-purple-300 border-purple-500/30";
      case "amber":
        return "bg-amber-500/15 text-amber-300 border-amber-500/30";
      case "rose":
        return "bg-rose-500/15 text-rose-300 border-rose-500/30";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  return (
    <div className="space-y-4">
      {blocos.length === 0 && (
        <div className="rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/40 p-6 sm:p-8 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Sparkles className="h-6 w-6" />
          </div>
          <h4 className="text-base font-bold text-white">Sua grade semanal está zerada</h4>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
            Nenhum bloco de estudo registrado. Envie seu edital na aba de <strong>Editais</strong> ou clique no botão <strong>Reajustar Ciclo</strong> no topo para que a IA distribua automaticamente as matérias pelos 7 dias da semana.
          </p>
        </div>
      )}

      {/* Scroll horizontal em telas menores para visualização completa de 7 colunas */}
      <div className="overflow-x-auto pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3.5 min-w-[1100px] xl:min-w-0">
          {DIAS_DA_SEMANA.map((dia, diaIdx) => {
            const blocosDoDia = blocos.filter((b) => b.diaSemana === dia);
            const isHoje = dia === "Segunda"; // Exemplo com Segunda como dia corrente

            const totalMinutos = blocosDoDia.reduce(
              (acc, b) => acc + b.tempoPrevistoMin,
              0
            );
            const totalHorasLabel = `${Math.floor(totalMinutos / 60)}h ${
              totalMinutos % 60 ? `${totalMinutos % 60}m` : ""
            }`;

            return (
              <div
                key={dia}
                className={cn(
                  "flex flex-col rounded-2xl border p-3 bg-slate-900/60 transition-all",
                  isHoje
                    ? "border-blue-500/50 bg-slate-900/90 shadow-lg shadow-blue-500/5 ring-1 ring-blue-500/30"
                    : "border-slate-800/80"
                )}
              >
                {/* Cabeçalho da Coluna do Dia */}
                <div className="pb-3 mb-3 border-b border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white uppercase tracking-wider">
                        {dia}
                      </span>
                      {isHoje && (
                        <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full bg-blue-500 text-white shadow-sm shadow-blue-500/40">
                          Hoje
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {totalHorasLabel} previstas
                    </span>
                  </div>

                  <span className="text-[10px] font-semibold text-slate-500 bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
                    {blocosDoDia.length} blocos
                  </span>
                </div>

                {/* Blocos de Estudo Verticais */}
                <div className="space-y-3 flex-1 flex flex-col justify-start">
                  {blocosDoDia.length === 0 ? (
                    <div className="h-32 flex items-center justify-center rounded-xl bg-slate-950/40 border border-dashed border-slate-800 text-[11px] text-slate-500">
                      Dia Livre / Descanso
                    </div>
                  ) : (
                    blocosDoDia.map((bloco) => {
                      const isConcluido = bloco.status === "concluido";
                      const isAndamento = bloco.status === "em_andamento";

                      return (
                        <div
                          key={bloco.id}
                          className={cn(
                            "relative flex flex-col justify-between p-3.5 rounded-xl border text-xs transition-all duration-200",
                            isConcluido &&
                              "bg-emerald-950/20 border-emerald-500/40 text-emerald-200 shadow-sm",
                            isAndamento &&
                              "bg-blue-950/30 border-blue-500/60 text-slate-200 shadow-md ring-1 ring-blue-500/30",
                            !isConcluido &&
                              !isAndamento &&
                              "bg-slate-950/70 border-slate-800/80 hover:border-slate-700/90 text-slate-300"
                          )}
                        >
                          {/* Topo do Bloco: Disciplina + Duração */}
                          <div>
                            <div className="flex items-center justify-between gap-1 mb-1.5">
                              <span
                                className={cn(
                                  "text-[10px] font-bold px-2 py-0.5 rounded-md border truncate max-w-[125px]",
                                  getBadgeColor(bloco.disciplinaCor)
                                )}
                              >
                                {bloco.disciplina}
                              </span>

                              <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-300 shrink-0">
                                <Clock className="h-3 w-3 text-slate-400" />
                                <span>{bloco.tempoPrevistoLabel}</span>
                              </div>
                            </div>

                            {/* Tópico do Edital */}
                            <h4
                              className={cn(
                                "font-semibold text-xs leading-snug line-clamp-2",
                                isConcluido ? "text-emerald-100" : "text-white"
                              )}
                            >
                              {bloco.topico}
                            </h4>

                            {/* Recomendação de Atividade da IA */}
                            <div className="mt-2 text-[11px] text-slate-400 flex items-start gap-1 leading-tight">
                              <Target className="h-3 w-3 text-cyan-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-2">
                                {bloco.recomendacao}
                              </span>
                            </div>
                          </div>

                          {/* Rodapé do Bloco: Estado & Ações */}
                          <div className="mt-3 pt-2.5 border-t border-slate-800/70 flex items-center justify-between">
                            {isConcluido ? (
                              <div className="w-full flex items-center justify-between">
                                <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                  <span>Concluído</span>
                                </div>

                                {bloco.conclusao && (
                                  <span className="text-[10px] text-emerald-400/80 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded font-medium">
                                    {bloco.conclusao.questoesAcertadas}/
                                    {bloco.conclusao.questoesFeitas} qsts
                                  </span>
                                )}
                              </div>
                            ) : (
                              <div className="w-full flex items-center justify-between gap-1.5">
                                {isAndamento ? (
                                  <>
                                    <span className="text-[10px] font-bold text-blue-400 flex items-center gap-1">
                                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                                      Estudando
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => openCompleteModal(bloco)}
                                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow-sm transition-all"
                                    >
                                      Concluir
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => iniciarBloco(bloco.id)}
                                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white font-semibold text-[11px] transition-colors"
                                    >
                                      <Play className="h-3 w-3 fill-current" />
                                      <span>Iniciar</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => openCompleteModal(bloco)}
                                      title="Registrar conclusão manual"
                                      className="text-[10px] text-slate-400 hover:text-emerald-400 hover:underline"
                                    >
                                      Check
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => removerBloco(bloco.id)}
                                      title="Remover este bloco"
                                      className="text-slate-500 hover:text-rose-400 p-0.5 transition-colors"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </button>
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
