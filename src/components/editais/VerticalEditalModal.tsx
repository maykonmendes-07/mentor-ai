"use client";

import React, { useState } from "react";
import {
  X,
  FileSpreadsheet,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Target,
  Search,
} from "lucide-react";

interface TopicItem {
  id: string;
  nome: string;
  estudado: boolean;
  questoesFeitas: number;
  questoesAcertos: number;
  peso: "Alto" | "Médio" | "Baixo";
}

interface DisciplineItem {
  id: string;
  nome: string;
  pesoTotal: string;
  questoesEdital: number;
  topicos: TopicItem[];
}

const EDITAL_VERTICALIZADO: DisciplineItem[] = [
  {
    id: "port",
    nome: "Língua Portuguesa",
    pesoTotal: "Peso 3",
    questoesEdital: 24,
    topicos: [
      { id: "p1", nome: "Leitura, interpretação e inferência de sentidos de textos diversos", estudado: true, questoesFeitas: 45, questoesAcertos: 41, peso: "Alto" },
      { id: "p2", nome: "Sinônimos e antônimos; Sentido próprio e figurado das palavras", estudado: true, questoesFeitas: 30, questoesAcertos: 28, peso: "Médio" },
      { id: "p3", nome: "Pontuação (uso da vírgula, ponto e vírgula, dois-pontos e travessão)", estudado: true, questoesFeitas: 40, questoesAcertos: 36, peso: "Alto" },
      { id: "p4", nome: "Classes de palavras: substantivo, adjetivo, pronome, verbo, conjunção", estudado: true, questoesFeitas: 50, questoesAcertos: 44, peso: "Alto" },
      { id: "p5", nome: "Concordância verbal e nominal (casos especiais da Vunesp)", estudado: false, questoesFeitas: 25, questoesAcertos: 18, peso: "Alto" },
      { id: "p6", nome: "Regência verbal e nominal; Emprego do sinal indicativo de crase", estudado: true, questoesFeitas: 60, questoesAcertos: 55, peso: "Alto" },
      { id: "p7", nome: "Colocação pronominal (próclise, ênclise e mesóclise)", estudado: false, questoesFeitas: 15, questoesAcertos: 11, peso: "Médio" },
    ],
  },
  {
    id: "const",
    nome: "Direito Constitucional",
    pesoTotal: "Peso 3",
    questoesEdital: 7,
    topicos: [
      { id: "c1", nome: "Art. 5º - Dos Direitos e Deveres Individuais e Coletivos (incisos I a LXXVII)", estudado: true, questoesFeitas: 80, questoesAcertos: 72, peso: "Alto" },
      { id: "c2", nome: "Remédios Constitucionais (Habeas Corpus, Mandado de Segurança, Mandado de Injunção, Habeas Data, Ação Popular)", estudado: true, questoesFeitas: 50, questoesAcertos: 46, peso: "Alto" },
      { id: "c3", nome: "Art. 37 a 41 - Da Administração Pública (princípios, servidores públicos e estabilidade)", estudado: false, questoesFeitas: 20, questoesAcertos: 15, peso: "Médio" },
      { id: "c4", nome: "Art. 92 a 126 - Do Poder Judiciário (disposições gerais, órgãos do Judiciário e TJ-SP)", estudado: false, questoesFeitas: 15, questoesAcertos: 10, peso: "Médio" },
      { id: "c5", nome: "Art. 127 a 135 - Das Funções Essenciais à Justiça (MP, Advocacia Pública e Defensoria)", estudado: false, questoesFeitas: 10, questoesAcertos: 7, peso: "Baixo" },
    ],
  },
  {
    id: "proc_civ",
    nome: "Direito Processual Civil",
    pesoTotal: "Peso 2",
    questoesEdital: 7,
    topicos: [
      { id: "pc1", nome: "Arts. 144 a 155 - Dos Impedimentos e da Suspeição do Juiz e dos Auxiliares", estudado: true, questoesFeitas: 35, questoesAcertos: 29, peso: "Médio" },
      { id: "pc2", nome: "Arts. 188 a 275 - Dos Atos Processuais, Forma, Tempo, Prazos e Comunicação (Citação e Intimação)", estudado: true, questoesFeitas: 55, questoesAcertos: 44, peso: "Alto" },
      { id: "pc3", nome: "Arts. 294 a 311 - Da Tutela Provisória (Urgência e Evidência)", estudado: false, questoesFeitas: 18, questoesAcertos: 12, peso: "Médio" },
      { id: "pc4", nome: "Arts. 319 a 334 - Da Petição Inicial e da Audiência de Conciliação/Mediação", estudado: false, questoesFeitas: 15, questoesAcertos: 10, peso: "Médio" },
    ],
  },
  {
    id: "penal",
    nome: "Direito Penal",
    pesoTotal: "Peso 2",
    questoesEdital: 6,
    topicos: [
      { id: "pe1", nome: "Arts. 293 a 305 - Dos Crimes contra a Fé Pública (Falsidade Documental)", estudado: false, questoesFeitas: 20, questoesAcertos: 14, peso: "Médio" },
      { id: "pe2", nome: "Arts. 312 a 327 - Dos Crimes Praticados por Funcionário Público contra a Administração", estudado: true, questoesFeitas: 45, questoesAcertos: 39, peso: "Alto" },
      { id: "pe3", nome: "Arts. 328 a 337-A - Dos Crimes Praticados por Particular contra a Administração", estudado: false, questoesFeitas: 15, questoesAcertos: 11, peso: "Médio" },
    ],
  },
  {
    id: "normas",
    nome: "Normas da Corregedoria Geral da Justiça",
    pesoTotal: "Peso 2",
    questoesEdital: 4,
    topicos: [
      { id: "n1", nome: "Tomo I - Cap. II - Seção I e II: Dos Ofícios de Justiça em Geral e Atribuições", estudado: true, questoesFeitas: 30, questoesAcertos: 20, peso: "Alto" },
      { id: "n2", nome: "Seção III e IV: Dos Livros Obrigatórios e Classificadores", estudado: false, questoesFeitas: 15, questoesAcertos: 9, peso: "Médio" },
      { id: "n3", nome: "Seção V: Da Ordem dos Serviços, Autuação e Numeração de Autos", estudado: false, questoesFeitas: 12, questoesAcertos: 8, peso: "Médio" },
    ],
  },
];

interface VerticalEditalModalProps {
  isOpen: boolean;
  onClose: () => void;
  concursoNome: string;
}

export function VerticalEditalModal({
  isOpen,
  onClose,
  concursoNome,
}: VerticalEditalModalProps) {
  const [expandedDisc, setExpandedDisc] = useState<string[]>(["port", "const"]);
  const [searchTerm, setSearchTerm] = useState("");

  if (!isOpen) return null;

  const toggleDisc = (id: string) => {
    setExpandedDisc((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const totalTopicos = EDITAL_VERTICALIZADO.reduce(
    (acc, d) => acc + d.topicos.length,
    0
  );
  const totalEstudados = EDITAL_VERTICALIZADO.reduce(
    (acc, d) => acc + d.topicos.filter((t) => t.estudado).length,
    0
  );
  const coberturaPercent = Math.round((totalEstudados / totalTopicos) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Topo do Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Edital Verticalizado por IA
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-400">
                  Parsing 100%
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{concursoNome}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Resumo de Cobertura e Barra de Busca */}
        <div className="px-6 py-3.5 bg-slate-950/40 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs">
            <div>
              <span className="text-slate-400">Cobertura do Conteúdo:</span>{" "}
              <strong className="text-cyan-400 font-bold">
                {totalEstudados} de {totalTopicos} tópicos ({coberturaPercent}%)
              </strong>
            </div>
            <div className="hidden sm:block h-3 w-px bg-slate-800" />
            <div className="hidden sm:block text-slate-400">
              Disciplinas: <strong>{EDITAL_VERTICALIZADO.length} mapeadas</strong>
            </div>
          </div>

          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              placeholder="Filtrar tópicos do edital..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-full sm:w-60"
            />
          </div>
        </div>

        {/* Lista Verticalizada com Accordion */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {EDITAL_VERTICALIZADO.map((disc) => {
            const isExpanded = expandedDisc.includes(disc.id);
            const discEstudados = disc.topicos.filter((t) => t.estudado).length;
            const topicosFiltrados = disc.topicos.filter((t) =>
              t.nome.toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (searchTerm && topicosFiltrados.length === 0) return null;

            return (
              <div
                key={disc.id}
                className="rounded-xl border border-slate-800/80 bg-slate-950/50 overflow-hidden"
              >
                {/* Header da Disciplina */}
                <button
                  type="button"
                  onClick={() => toggleDisc(disc.id)}
                  className="w-full flex items-center justify-between p-4 bg-slate-900/60 hover:bg-slate-900/90 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-blue-400" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-slate-500" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">
                          {disc.nome}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-800 text-cyan-300 font-semibold text-[10px]">
                          {disc.pesoTotal}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {disc.questoesEdital} questões na prova • {discEstudados} de{" "}
                        {disc.topicos.length} tópicos batidos
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-300">
                      {Math.round((discEstudados / disc.topicos.length) * 100)}%
                    </span>
                  </div>
                </button>

                {/* Lista de Tópicos */}
                {isExpanded && (
                  <div className="p-3 divide-y divide-slate-800/60 bg-slate-950/80">
                    {topicosFiltrados.map((topico) => (
                      <div
                        key={topico.id}
                        className="py-2.5 px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-900/40 rounded-lg transition-colors"
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 h-4 w-4 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                              topico.estudado
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-slate-800 text-slate-500 border border-slate-700"
                            }`}
                          >
                            {topico.estudado ? "✓" : "○"}
                          </span>
                          <div>
                            <span
                              className={`leading-snug ${
                                topico.estudado
                                  ? "text-slate-200 font-medium"
                                  : "text-slate-400"
                              }`}
                            >
                              {topico.nome}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 text-[11px] shrink-0 self-end sm:self-center">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                              topico.peso === "Alto"
                                ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                                : "bg-slate-800 text-slate-400"
                            }`}
                          >
                            Incidência {topico.peso}
                          </span>
                          <span className="text-slate-400 font-medium">
                            {topico.questoesAcertos}/{topico.questoesFeitas} qsts
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Rodapé do Modal */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950/70 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-colors"
          >
            Fechar Edital
          </button>
        </div>
      </div>
    </div>
  );
}
