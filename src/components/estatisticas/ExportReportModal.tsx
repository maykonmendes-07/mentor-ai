"use client";

import React, { useState } from "react";
import {
  X,
  Printer,
  Copy,
  Check,
  FileText,
  Sparkles,
  Award,
  AlertTriangle,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/useAppStore";

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportReportModal({ isOpen, onClose }: ExportReportModalProps) {
  const { activeConcurso, userProfile } = useAppStore();
  const [copied, setCopied] = useState(false);
  const [todayStr, setTodayStr] = useState("03 de Novembro de 2026");

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setTodayStr(
        new Date().toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      );
    }
  }, []);

  if (!isOpen) return null;

  const concursoTitulo = activeConcurso?.nome || "Concurso Geral";
  const bancaTitulo = activeConcurso?.banca || "Banca Oficial";
  const diasRestantesMsg =
    activeConcurso?.diasRestantes !== undefined
      ? `Faltam ${activeConcurso.diasRestantes} dias para a prova`
      : "Data da prova a definir";

  const markdownContent = `# RELATÓRIO EXECUTIVO DE DESEMPENHO — MENTOR.AI
Data de Emissão: ${todayStr}
Estudante: ${userProfile.nome} (${userProfile.email})
Foco Ativo: ${concursoTitulo} | Banca: ${bancaTitulo}
Contagem Regressiva: ${diasRestantesMsg}

---

## 1. RESUMO GERAL
- Horas Líquidas Totais: 42h 15m
- Questões Resolvidas: 640 questões
- Taxa Geral de Acertos: 87.2%
- Ofensiva Atual (Streak): 16 dias ininterruptos
- Probabilidade Estimada de Aprovação: 82% (Dentro da nota de corte projetada)

---

## 2. DESEMPENHO POR DISCIPLINA
| Disciplina | Questões | Acertos | Aproveitamento | Status |
| :--- | :---: | :---: | :---: | :--- |
| Língua Portuguesa | 180 | 165 | 91.6% | Excelente |
| Direito Constitucional | 140 | 124 | 88.5% | Forte |
| Direito Administrativo | 110 | 92 | 83.6% | Bom |
| Direito Processual Civil | 95 | 78 | 82.1% | Bom |
| RLM / Matemática | 65 | 48 | 73.8% | Atenção |
| Normas da Corregedoria | 50 | 34 | 68.0% | CRÍTICO (<70%) |

---

## 3. PONTOS CEGOS & TÓPICOS CRÍTICOS IDENTIFICADOS PELA IA
- **Normas da Corregedoria (68.0%):** Dificuldade recorrente nos prazos de remessa de autos e livros obrigatórios.
  *Recomendação:* Reforçar leitura seca do Tomo I (Provimentos CGJ) e ciclo de flashcards diários.
- **RLM (73.8%):** Equivalências lógicas de quantificadores universais e tabelas-verdade compostas.
  *Recomendação:* Bateria de 30 questões comentadas da banca ${bancaTitulo}.

---

## 4. DIRETRIZES PARA O PRÓXIMO CICLO SEMANAL
1. Aumentar a proporção de questões em Normas da Corregedoria para 30% do ciclo.
2. Manter revisões de 24h e 7d para os tópicos já consolidados de Constitucional e Português.
3. Realizar simulado completo cronometrado no próximo fim de semana.

*Gerado automaticamente pelo Mentor.AI — O seu copiloto de aprovação em concursos públicos.*
`;

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      setCopied(true);
      toast.success("Relatório em Markdown copiado com sucesso!", {
        description: "Você pode colar no Notion, Obsidian, Anki ou OneNote.",
      });
      setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.error("Não foi possível copiar para a área de transferência.");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Relatório Executivo de Desempenho
              </h3>
              <p className="text-xs text-slate-400">
                Resumo analítico completo pronto para impressão ou backup
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body / Relatório para Prévia e Impressão */}
        <div
          id="printable-report"
          className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-300 print:text-black print:bg-white print:p-0"
        >
          {/* Cabeçalho do Relatório */}
          <div className="p-5 rounded-xl border border-slate-800 bg-slate-950/60 print:border-slate-300 print:bg-slate-50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800 print:border-slate-300">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 print:text-blue-600">
                  Mentor.AI • Relatório Oficial
                </span>
                <h2 className="text-lg font-black text-white print:text-slate-900 mt-0.5">
                  {concursoTitulo}
                </h2>
                <p className="text-xs text-slate-400 print:text-slate-600">
                  Estudante: <strong className="text-slate-200 print:text-black">{userProfile.nome}</strong> • {userProfile.email}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-xs font-semibold text-slate-300 print:text-slate-700">
                  Emitido em: {todayStr}
                </div>
                <div className="text-xs text-emerald-400 font-bold mt-1 print:text-emerald-700">
                  {diasRestantesMsg}
                </div>
              </div>
            </div>

            {/* KPIs em Destaque */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 print:border-slate-200 print:bg-white">
                <div className="text-[10px] text-slate-400 uppercase font-bold">Tempo Líquido</div>
                <div className="text-lg font-black text-white print:text-black mt-0.5">42h 15m</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 print:border-slate-200 print:bg-white">
                <div className="text-[10px] text-slate-400 uppercase font-bold">Questões Feitas</div>
                <div className="text-lg font-black text-cyan-400 print:text-cyan-700 mt-0.5">640 un</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 print:border-slate-200 print:bg-white">
                <div className="text-[10px] text-slate-400 uppercase font-bold">Taxa de Acertos</div>
                <div className="text-lg font-black text-emerald-400 print:text-emerald-700 mt-0.5">87.2%</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 print:border-slate-200 print:bg-white">
                <div className="text-[10px] text-slate-400 uppercase font-bold">Ofensiva (Streak)</div>
                <div className="text-lg font-black text-orange-400 print:text-orange-700 mt-0.5">16 dias 🔥</div>
              </div>
            </div>
          </div>

          {/* Tabela de Aproveitamento por Disciplina */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 print:text-black uppercase tracking-wider mb-2.5">
              Rendimento por Disciplina
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-800 print:border-slate-300">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/80 text-slate-400 print:bg-slate-100 print:text-slate-700">
                  <tr>
                    <th className="py-2.5 px-3">Disciplina</th>
                    <th className="py-2.5 px-3">Questões</th>
                    <th className="py-2.5 px-3">Acertos</th>
                    <th className="py-2.5 px-3">Aproveitamento</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 print:divide-slate-200">
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-2 px-3 font-medium text-slate-200 print:text-black">Língua Portuguesa</td>
                    <td className="py-2 px-3">180</td>
                    <td className="py-2 px-3">165</td>
                    <td className="py-2 px-3 font-bold text-emerald-400 print:text-emerald-700">91.6%</td>
                    <td className="py-2 px-3"><span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">Excelente</span></td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-2 px-3 font-medium text-slate-200 print:text-black">Direito Constitucional</td>
                    <td className="py-2 px-3">140</td>
                    <td className="py-2 px-3">124</td>
                    <td className="py-2 px-3 font-bold text-emerald-400 print:text-emerald-700">88.5%</td>
                    <td className="py-2 px-3"><span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">Forte</span></td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-2 px-3 font-medium text-slate-200 print:text-black">Direito Administrativo</td>
                    <td className="py-2 px-3">110</td>
                    <td className="py-2 px-3">92</td>
                    <td className="py-2 px-3 font-bold text-blue-400 print:text-blue-700">83.6%</td>
                    <td className="py-2 px-3"><span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">Bom</span></td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-2 px-3 font-medium text-slate-200 print:text-black">Direito Processual Civil</td>
                    <td className="py-2 px-3">95</td>
                    <td className="py-2 px-3">78</td>
                    <td className="py-2 px-3 font-bold text-blue-400 print:text-blue-700">82.1%</td>
                    <td className="py-2 px-3"><span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">Bom</span></td>
                  </tr>
                  <tr className="hover:bg-slate-800/40">
                    <td className="py-2 px-3 font-medium text-slate-200 print:text-black">RLM / Matemática</td>
                    <td className="py-2 px-3">65</td>
                    <td className="py-2 px-3">48</td>
                    <td className="py-2 px-3 font-bold text-amber-400 print:text-amber-700">73.8%</td>
                    <td className="py-2 px-3"><span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">Atenção</span></td>
                  </tr>
                  <tr className="bg-rose-500/5 hover:bg-rose-500/10">
                    <td className="py-2 px-3 font-semibold text-rose-300 print:text-rose-700">Normas da Corregedoria</td>
                    <td className="py-2 px-3">50</td>
                    <td className="py-2 px-3">34</td>
                    <td className="py-2 px-3 font-black text-rose-400 print:text-rose-700">68.0%</td>
                    <td className="py-2 px-3"><span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">Crítico</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Recomendações e Pontos Cegos */}
          <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 print:border-slate-300 print:bg-white">
            <div className="flex items-center gap-2 text-rose-400 print:text-rose-700 font-bold text-xs mb-2">
              <AlertTriangle className="h-4 w-4" />
              <span>Gargalos Críticos Identificados</span>
            </div>
            <p className="text-xs text-slate-300 print:text-slate-700 leading-relaxed">
              Sua retenção em <strong>Normas da Corregedoria</strong> está em 68% (abaixo do limiar de segurança de 70%). Foi programada uma carga de reforço com repetição espaçada SM-2 de 45 min no próximo ciclo para o Tomo I (Livros e Classificadores).
            </p>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800 px-6 py-4 bg-slate-950/70">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Compatível com Notion, Obsidian e Impressão A4</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copiar Markdown</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all"
            >
              <Printer className="h-4 w-4" />
              <span>Imprimir / Salvar PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
