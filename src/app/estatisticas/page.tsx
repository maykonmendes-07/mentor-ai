"use client";

import React, { useState, useEffect } from "react";
import { KpiIndicators } from "@/components/estatisticas/KpiIndicators";
import { PerformanceBarChart } from "@/components/estatisticas/PerformanceBarChart";
import { DistributionDonutChart } from "@/components/estatisticas/DistributionDonutChart";
import { TopicsDetailTable } from "@/components/estatisticas/TopicsDetailTable";
import { ExamScoreSimulator } from "@/components/estatisticas/ExamScoreSimulator";
import { ExportReportModal } from "@/components/estatisticas/ExportReportModal";
import {
  Sparkles,
  Download,
  RotateCcw,
  AlertTriangle,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/useAppStore";

export default function EstatisticasPage() {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [stats, setStats] = useState({
    totalHoras: 0,
    totalQuestoes: 0,
    totalAcertos: 0,
    mediaAcertos: 0,
    totalBlocosConcluidos: 0,
    streakDias: 0,
  });

  const { resetStatistics } = useAppStore();

  const carregarEstatisticas = async () => {
    try {
      const res = await fetch("/api/estatisticas");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    carregarEstatisticas();
  }, []);

  const handleConfirmarReset = async () => {
    setIsResetting(true);
    try {
      const res = await fetch("/api/estatisticas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });

      if (res.ok) {
        resetStatistics();
        setStats({
          totalHoras: 0,
          totalQuestoes: 0,
          totalAcertos: 0,
          mediaAcertos: 0,
          totalBlocosConcluidos: 0,
          streakDias: 0,
        });
        toast.success("Estatísticas zeradas com sucesso!", {
          description: "Todo o seu histórico de questões, horas e ofensiva foi reiniciado.",
        });
      } else {
        toast.error("Erro ao resetar estatísticas no banco de dados.");
      }
    } catch (e) {
      toast.error("Falha de conexão ao resetar estatísticas.");
    } finally {
      setIsResetting(false);
      setIsResetModalOpen(false);
    }
  };

  const isZero = stats.totalQuestoes === 0 && stats.totalHoras === 0;

  return (
    <div className="space-y-6">
      {/* Top Header da Página de Estatísticas */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-2">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            <span>Analytics de Alta Performance</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Painel Analítico de Desempenho
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Métricas consolidadas de horas líquidas, taxas de acerto por disciplina e diagnóstico de pontos cegos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Botão Zerar Estatísticas */}
          <button
            type="button"
            onClick={() => setIsResetModalOpen(true)}
            title="Zerar todas as estatísticas e histórico de estudos"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-500/40 text-xs sm:text-sm font-semibold text-slate-400 hover:text-rose-300 transition-all shadow-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Zerar Estatísticas</span>
          </button>

          {/* Botão Exportar Relatório */}
          <button
            type="button"
            onClick={() => setIsExportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all shadow-sm"
          >
            <Download className="h-4 w-4 text-cyan-400" />
            <span>Exportar Relatório PDF</span>
          </button>
        </div>
      </div>

      {/* 1. Indicadores de Alto Nível (Cards de KPI) */}
      <KpiIndicators data={stats} />

      {/* 2. Simulador de Nota de Corte & Probabilidade de Aprovação por Banca */}
      <ExamScoreSimulator />

      {/* 3. Gráficos e Visualizações: Bar Chart de Desempenho e Donut Chart de Distribuição */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <PerformanceBarChart isZero={isZero} />
        <DistributionDonutChart isZero={isZero} />
      </div>

      {/* 4. Tabela de Detalhamento com Alerta Automático de Tópicos Críticos (<70%) */}
      <TopicsDetailTable isZero={isZero} />

      {/* Modal de Confirmação de Zeramento de Estatísticas */}
      {isResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Zerar Estatísticas de Estudo</h3>
                <p className="text-xs text-slate-400">Esta ação reiniciará todas as suas métricas</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Tem certeza que deseja zerar todas as estatísticas? Suas <strong>horas líquidas</strong>, <strong>questões resolvidas</strong>, <strong>taxas de acerto</strong> e <strong>dias de ofensiva (streak)</strong> retornarão para zero. Os editais cadastrados serão mantidos intactos.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsResetModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmarReset}
                disabled={isResetting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-lg shadow-rose-600/20 transition-all disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{isResetting ? "Zerando..." : "Sim, Zerar Estatísticas"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Exportação de Relatório Executivo */}
      <ExportReportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
}
