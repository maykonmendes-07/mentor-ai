"use client";

import React, { useState } from "react";
import { X, Clock, Sliders, CheckCircle2 } from "lucide-react";
import { useCicloStore } from "@/store/useCicloStore";

export function ConfigCargaModal() {
  const { isConfigCargaModalOpen, closeConfigCargaModal, atualizarCargaHoraria } =
    useCicloStore();

  const [horasDia, setHorasDia] = useState<number>(4);
  const [estudarFimDeSemana, setEstudarFimDeSemana] = useState<boolean>(true);

  if (!isConfigCargaModalOpen) return null;

  const handleSalvar = (e: React.FormEvent) => {
    e.preventDefault();
    atualizarCargaHoraria(horasDia);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Topo */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Configurar Carga Horária
              </h3>
              <p className="text-xs text-slate-400">
                Defina sua disponibilidade real para calibrar os blocos
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeConfigCargaModal}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSalvar} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              Meta Diária de Horas Líquidas
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[2, 3, 4, 6].map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHorasDia(h)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    horasDia === h
                      ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/20"
                      : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {h}h / dia
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Projeção: <strong>{horasDia * 6}h semanais</strong> de estudo líquido.
            </p>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={estudarFimDeSemana}
                onChange={(e) => setEstudarFimDeSemana(e.target.checked)}
                className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500"
              />
              <div className="text-xs">
                <span className="font-semibold text-white block">
                  Incluir Sábado e Domingo no Ciclo
                </span>
                <span className="text-slate-400 text-[11px]">
                  Sábado dedicado a simulados e Domingo para recuperação ou descanso.
                </span>
              </div>
            </label>
          </div>

          {/* Ações */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={closeConfigCargaModal}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Salvar Configurações</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
