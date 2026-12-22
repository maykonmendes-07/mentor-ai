"use client";

import React from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Building2,
  FilePlus2,
  ArrowRight,
  FolderSearch,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export function ActiveExamCard() {
  const { activeConcurso } = useAppStore();

  // Estado quando NÃO HÁ concurso ativo cadastrado ou selecionado
  if (!activeConcurso) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 p-6 sm:p-7 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
              <FolderSearch className="h-6 w-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 mb-2">
                <span>Nenhum Concurso em Foco</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Selecione ou Cadastre seu Concurso Alvo
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl leading-relaxed">
                Envie seu edital em PDF na aba de editais para a inteligência artificial esquematizar as matérias, pesos e montar sua rotina de estudos automática.
              </p>
            </div>
          </div>

          <Link
            href="/editais"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] shrink-0"
          >
            <FilePlus2 className="h-4 w-4" />
            <span>Cadastrar / Enviar Edital</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/95 to-blue-950/40 border border-slate-800 p-6 sm:p-7 shadow-xl">
      {/* Elementos visuais de background */}
      <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
      <div className="absolute right-32 -bottom-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Lado Esquerdo: Identificação do Concurso e Status IA */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Badge de status do Edital */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300 shadow-sm">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>{activeConcurso.statusEdital || "Edital Ativo"}</span>
            </div>

            {activeConcurso.banca && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-medium text-slate-300">
                <Building2 className="h-3.5 w-3.5 text-slate-400" />
                <span>Banca {activeConcurso.banca}</span>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
              {activeConcurso.nome}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 flex items-center gap-2">
              <span className="text-slate-400">Cargo:</span>
              <span className="font-semibold text-cyan-300">
                {activeConcurso.cargo}
              </span>
              {activeConcurso.orgao && (
                <>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">{activeConcurso.orgao}</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Lado Direito: Contagem Regressiva e Data Prevista */}
        {activeConcurso.dataProva && (
          <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 backdrop-blur-sm min-w-[210px] shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-blue-400" />
              <span>Data prevista da prova:</span>
            </div>

            <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">
              {activeConcurso.dataProva}
            </div>

            {activeConcurso.diasRestantes !== undefined && (
              <div className="mt-2 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-base sm:text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  Faltam {activeConcurso.diasRestantes} dias
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
