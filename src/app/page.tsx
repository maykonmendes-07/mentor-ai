import React from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ActiveExamCard } from "@/components/dashboard/ActiveExamCard";
import { MetricsGrid } from "@/components/dashboard/MetricsGrid";
import { TodayCycleFlow } from "@/components/dashboard/TodayCycleFlow";
import { MentorChatbox } from "@/components/dashboard/MentorChatbox";
import { StudyHeatmap } from "@/components/dashboard/StudyHeatmap";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Cabeçalho com saudação amigável e botão primário Enviar Novo Edital (PDF) */}
      <DashboardHeader />

      {/* Card do Concurso Ativo (TJ-SP, Edital Lido 100%, Contagem Regressiva) */}
      <ActiveExamCard />

      {/* Métricas de Resumo Rápido (Progresso Geral, Questões Resolvidas, Tempo Estudado) */}
      <MetricsGrid />

      {/* Heatmap de Consistência & Streak de Estudos */}
      <StudyHeatmap />

      {/* Grid Principal (2 colunas): Ciclo Dinâmico de Hoje vs Tutor Virtual Mentor IA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coluna Esquerda: Ciclo Dinâmico de Hoje (7 colunas no desktop) */}
        <div className="lg:col-span-7 space-y-4">
          <TodayCycleFlow />
        </div>

        {/* Coluna Direita: Assistente Tutor Virtual Mentor IA (5 colunas no desktop) */}
        <div className="lg:col-span-5 sticky top-20">
          <MentorChatbox />
        </div>
      </div>
    </div>
  );
}
