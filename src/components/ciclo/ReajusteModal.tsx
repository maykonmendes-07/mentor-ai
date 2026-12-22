"use client";

import React, { useState } from "react";
import {
  X,
  Sparkles,
  RotateCw,
  AlertTriangle,
  CheckCircle2,
  BrainCircuit,
} from "lucide-react";
import { useCicloStore } from "@/store/useCicloStore";

export function ReajusteModal() {
  const { isReajusteModalOpen, closeReajusteModal, reajustarCicloComIA } =
    useCicloStore();

  const [motivo, setMotivo] = useState("imprevisto_tempo");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isReajusteModalOpen) return null;

  const handleReajuste = async () => {
    setLoading(true);
    await reajustarCicloComIA(motivo);
    setLoading(false);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      closeReajusteModal();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Topo */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Reajustar Ciclo com IA
              </h3>
              <p className="text-xs text-slate-400">
                A IA redistribui blocos atrasados sem sobrecarregar sua rotina
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeReajusteModal}
            disabled={loading}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Teve algum imprevisto ou precisa priorizar alguma matéria? Selecione o
            cenário para que o algoritmo recalcule a grade semanal:
          </p>

          <div className="space-y-2.5">
            {[
              {
                id: "imprevisto_tempo",
                titulo: "Tive um imprevisto e perdi horas hoje",
                desc: "A IA dilui as matérias pendentes nos próximos 4 dias úteis.",
              },
              {
                id: "reforco_materia",
                titulo: "Quero reforçar matérias com menor acerto",
                desc: "Aumenta o peso relativo de Direito Constitucional e Português.",
              },
              {
                id: "antecipar_revisao",
                titulo: "Quero adiantar bloco de revisão e simulado",
                desc: "Prioriza cadernos de erros para o próximo fim de semana.",
              },
            ].map((opcao) => (
              <label
                key={opcao.id}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  motivo === opcao.id
                    ? "bg-blue-600/15 border-blue-500/40 shadow-sm"
                    : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700"
                }`}
              >
                <input
                  type="radio"
                  name="motivo"
                  value={opcao.id}
                  checked={motivo === opcao.id}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="mt-0.5 text-blue-600 focus:ring-blue-500"
                />
                <div className="text-xs">
                  <div className="font-semibold text-white">{opcao.titulo}</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">
                    {opcao.desc}
                  </div>
                </div>
              </label>
            ))}
          </div>

          {/* Feedback de sucesso */}
          {success && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" />
              <span>Ciclo recalculado e balanceado com sucesso!</span>
            </div>
          )}

          {/* Ações */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={closeReajusteModal}
              disabled={loading}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleReajuste}
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all"
            >
              {loading ? (
                <>
                  <RotateCw className="h-4 w-4 animate-spin" />
                  <span>Recalibrando com IA...</span>
                </>
              ) : (
                <>
                  <BrainCircuit className="h-4 w-4 text-cyan-300" />
                  <span>Recalcular Agora</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
