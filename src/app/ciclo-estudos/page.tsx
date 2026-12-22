import React from "react";
import { CicloTopBar } from "@/components/ciclo/CicloTopBar";
import { WeeklyCalendarGrid } from "@/components/ciclo/WeeklyCalendarGrid";
import { CompleteBlockModal } from "@/components/ciclo/CompleteBlockModal";
import { ReajusteModal } from "@/components/ciclo/ReajusteModal";
import { ConfigCargaModal } from "@/components/ciclo/ConfigCargaModal";

export default function CicloEstudosPage() {
  return (
    <div className="space-y-6">
      {/* Top Bar da Página */}
      <CicloTopBar />

      {/* Visualização de Grade/Calendário Semanal */}
      <div className="space-y-3">
        <WeeklyCalendarGrid />
      </div>

      {/* Modais Interativos */}
      <CompleteBlockModal />
      <ReajusteModal />
      <ConfigCargaModal />
    </div>
  );
}
