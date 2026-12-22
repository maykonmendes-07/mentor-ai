"use client";

import React from "react";
import Link from "next/link";
import { FileUp, Sparkles } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export function DashboardHeader() {
  const { userProfile } = useAppStore();
  const primeiroNome = userProfile.nome.split(" ")[0] || "Estudante";

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-2">
          <Sparkles className="h-3 w-3 text-cyan-400" />
          <span>Plano de Estudos Personalizado Ativo</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Olá, {primeiroNome}! Seu plano com base no edital enviado está pronto.
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          A IA estruturou seus blocos de hoje considerando o peso das matérias e sua curva de aprendizado.
        </p>
      </div>

      <div className="shrink-0">
        <Link
          href="/editais"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
        >
          <FileUp className="h-4 w-4" />
          <span>Enviar Novo Edital (PDF)</span>
        </Link>
      </div>
    </div>
  );
}
