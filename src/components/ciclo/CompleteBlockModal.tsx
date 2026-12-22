"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  CheckCircle2,
  Clock,
  Target,
  Sparkles,
  Award,
  ChevronRight,
  Brain,
  Calendar,
} from "lucide-react";
import { useCicloStore } from "@/store/useCicloStore";
import { calculateQualityScore, computeSM2 } from "@/lib/algorithms/sm2";

export function CompleteBlockModal() {
  const {
    isCompleteModalOpen,
    closeCompleteModal,
    selectedBlockForCompletion,
    completarBloco,
  } = useCicloStore();

  const [tempoRealMin, setTempoRealMin] = useState<number>(60);
  const [questoesFeitas, setQuestoesFeitas] = useState<number>(20);
  const [questoesAcertadas, setQuestoesAcertadas] = useState<number>(17);
  const [dificuldade, setDificuldade] = useState<"facil" | "medio" | "dificil">("medio");

  // Preenche dados padrão ao abrir para o bloco selecionado
  useEffect(() => {
    if (selectedBlockForCompletion) {
      setTempoRealMin(selectedBlockForCompletion.tempoPrevistoMin);
      // Extrai número sugerido se houver na recomendação
      const match = selectedBlockForCompletion.recomendacao.match(/(\d+)\s*quest/i);
      const qts = match ? parseInt(match[1]) : 15;
      setQuestoesFeitas(qts);
      setQuestoesAcertadas(Math.round(qts * 0.8)); // 80% default
    }
  }, [selectedBlockForCompletion]);

  if (!isCompleteModalOpen || !selectedBlockForCompletion) return null;

  const aproveitamento =
    questoesFeitas > 0
      ? Math.round((questoesAcertadas / questoesFeitas) * 100)
      : 0;

  const qualityScore = calculateQualityScore(dificuldade, aproveitamento);
  const sm2Calculation = computeSM2(
    { easinessFactor: 2.5, repetitions: 1, intervalDays: 1 },
    qualityScore
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completarBloco(selectedBlockForCompletion.id, {
      tempoRealMin: Number(tempoRealMin),
      questoesFeitas: Number(questoesFeitas),
      questoesAcertadas: Number(questoesAcertadas),
      dificuldade,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Cabeçalho do Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Registrar Conclusão do Bloco
              </h3>
              <p className="text-xs text-slate-400">
                Alimente o algoritmo de IA com seus dados reais de estudo
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCompleteModal}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Informações do Bloco Atual */}
        <div className="px-6 py-4 bg-slate-950/30 border-b border-slate-800/80">
          <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
            {selectedBlockForCompletion.disciplina} • {selectedBlockForCompletion.diaSemana}
          </div>
          <div className="text-sm font-bold text-white mt-0.5">
            {selectedBlockForCompletion.topico}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Tempo previsto: <strong>{selectedBlockForCompletion.tempoPrevistoLabel}</strong>
          </div>
        </div>

        {/* Formulário Interativo */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Campo 1: Tempo Líquido Real */}
          <div>
            <label className="flex items-center justify-between text-xs font-semibold text-slate-200 mb-2">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-blue-400" />
                Tempo Líquido Real Estudado
              </span>
              <span className="text-slate-400 font-normal">
                {Math.floor(tempoRealMin / 60)}h {tempoRealMin % 60}m
              </span>
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="15"
                max="180"
                step="5"
                value={tempoRealMin}
                onChange={(e) => setTempoRealMin(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex items-center gap-1 shrink-0 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold text-white w-20 justify-center">
                <span>{tempoRealMin}</span>
                <span className="text-slate-500 font-normal">min</span>
              </div>
            </div>
          </div>

          {/* Campo 2 e 3: Questões Feitas e Acertadas */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                Questões Feitas
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="200"
                  value={questoesFeitas}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setQuestoesFeitas(val);
                    if (questoesAcertadas > val) setQuestoesAcertadas(val);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm font-semibold text-white focus:outline-none focus:border-blue-500"
                  required
                />
                <span className="absolute right-3 top-2.5 text-xs text-slate-500">
                  qsts
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                Questões Acertadas
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max={questoesFeitas}
                  value={questoesAcertadas}
                  onChange={(e) => setQuestoesAcertadas(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm font-semibold text-white focus:outline-none focus:border-blue-500"
                  required
                />
                <span className="absolute right-3 top-2.5 text-xs text-slate-500">
                  certas
                </span>
              </div>
            </div>
          </div>

          {/* Card de Cálculo de Rendimento em Tempo Real */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-cyan-400" />
              <span className="text-xs text-slate-300 font-medium">
                Aproveitamento neste bloco:
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`text-sm font-extrabold px-2.5 py-0.5 rounded-full ${
                  aproveitamento >= 80
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : aproveitamento >= 65
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                    : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                }`}
              >
                {aproveitamento}%
              </span>
            </div>
          </div>

          {/* Percepção de Dificuldade */}
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              Nível de Dificuldade Sentido
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: "facil", label: "Fácil" },
                { val: "medio", label: "Moderado" },
                { val: "dificil", label: "Difícil" },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setDificuldade(opt.val as any)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                    dificuldade === opt.val
                      ? "bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/20"
                      : "bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projeção do Algoritmo SM-2 (Repetição Espaçada) */}
          <div className="p-3.5 rounded-xl bg-blue-950/25 border border-blue-500/30 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-600/20 text-cyan-400 shrink-0 mt-0.5">
              <Brain className="h-4 w-4" />
            </div>
            <div className="text-xs space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">Algoritmo SM-2 Adaptativo</span>
                <span className="text-[10px] px-2 py-0.2 rounded-full bg-cyan-500/15 text-cyan-300 font-bold border border-cyan-500/30">
                  EF {sm2Calculation.easinessFactor.toFixed(2)} • Nota q={sm2Calculation.qualityScore}/5
                </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {sm2Calculation.recomendacaoTexto}
              </p>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={closeCompleteModal}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all hover:scale-[1.02]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Confirmar & Salvar Bloco</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
