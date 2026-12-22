import { create } from "zustand";
import { toast } from "sonner";

export interface StudyBlock {
  id: string;
  diaSemana: "Segunda" | "Terça" | "Quarta" | "Quinta" | "Sexta" | "Sábado" | "Domingo";
  disciplina: string;
  disciplinaCor: "blue" | "cyan" | "emerald" | "purple" | "amber" | "rose";
  topico: string;
  tempoPrevistoMin: number;
  tempoPrevistoLabel: string;
  recomendacao: string;
  status: "pendente" | "em_andamento" | "concluido";
  conclusao?: {
    tempoRealMin: number;
    questoesFeitas: number;
    questoesAcertadas: number;
    dificuldade?: "facil" | "medio" | "dificil";
    dataHora?: string;
  };
}

interface CicloState {
  semanaAtual: string;
  horasSemanaisMeta: number;
  blocos: StudyBlock[];

  // Modais
  selectedBlockForCompletion: StudyBlock | null;
  isCompleteModalOpen: boolean;
  openCompleteModal: (bloco: StudyBlock) => void;
  closeCompleteModal: () => void;

  isReajusteModalOpen: boolean;
  openReajusteModal: () => void;
  closeReajusteModal: () => void;

  isConfigCargaModalOpen: boolean;
  openConfigCargaModal: () => void;
  closeConfigCargaModal: () => void;

  // Ações com persistência e Toast
  carregarDoBanco: () => Promise<void>;

  completarBloco: (
    blocoId: string,
    dados: {
      tempoRealMin: number;
      questoesFeitas: number;
      questoesAcertadas: number;
      dificuldade?: "facil" | "medio" | "dificil";
    }
  ) => Promise<void>;

  iniciarBloco: (blocoId: string) => Promise<void>;

  removerBloco: (blocoId: string) => Promise<void>;

  reajustarCicloComIA: (motivo?: string) => Promise<void>;

  atualizarCargaHoraria: (horasPorDia: number) => Promise<void>;
}

export const useCicloStore = create<CicloState>((set, get) => ({
  semanaAtual: "Planejamento Semanal",
  horasSemanaisMeta: 20,

  selectedBlockForCompletion: null,
  isCompleteModalOpen: false,
  openCompleteModal: (bloco) =>
    set({ selectedBlockForCompletion: bloco, isCompleteModalOpen: true }),
  closeCompleteModal: () =>
    set({ selectedBlockForCompletion: null, isCompleteModalOpen: false }),

  isReajusteModalOpen: false,
  openReajusteModal: () => set({ isReajusteModalOpen: true }),
  closeReajusteModal: () => set({ isReajusteModalOpen: false }),

  isConfigCargaModalOpen: false,
  openConfigCargaModal: () => set({ isConfigCargaModalOpen: true }),
  closeConfigCargaModal: () => set({ isConfigCargaModalOpen: false }),

  // Início rigorosamente ZERADO: sem blocos mockados
  blocos: [],

  carregarDoBanco: async () => {
    try {
      const res = await fetch("/api/ciclo");
      if (res.ok) {
        const data = await res.json();
        set({ blocos: data.blocos || [] });
      }
    } catch (e) {
      console.error("Falha ao carregar ciclo do banco:", e);
    }
  },

  completarBloco: async (blocoId, dados) => {
    const bloco = get().blocos.find((b) => b.id === blocoId);
    set((state) => ({
      blocos: state.blocos.map((b) =>
        b.id === blocoId
          ? {
              ...b,
              status: "concluido",
              conclusao: {
                ...dados,
                dataHora: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              },
            }
          : b
      ),
      isCompleteModalOpen: false,
      selectedBlockForCompletion: null,
    }));

    try {
      const res = await fetch("/api/ciclo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "concluir",
          blocoId,
          conclusao: dados,
        }),
      });

      if (res.ok) {
        const perc = Math.round((dados.questoesAcertadas / dados.questoesFeitas) * 100);
        toast.success("Bloco concluído e salvo no banco!", {
          description: `${bloco?.disciplina}: ${dados.questoesAcertadas}/${dados.questoesFeitas} acertadas (${perc}%) em ${dados.tempoRealMin}m`,
        });
      } else {
        toast.error("Erro ao persistir conclusão no banco de dados.");
      }
    } catch (e) {
      toast.error("Falha de rede ao salvar bloco.");
    }
  },

  iniciarBloco: async (blocoId) => {
    const bloco = get().blocos.find((b) => b.id === blocoId);

    set((state) => ({
      blocos: state.blocos.map((b) =>
        b.id === blocoId
          ? { ...b, status: "em_andamento" }
          : b.status === "em_andamento"
          ? { ...b, status: "pendente" }
          : b
      ),
    }));

    toast.info(`Sessão iniciada: ${bloco?.disciplina}`, {
      description: `Meta: ${bloco?.tempoPrevistoLabel} • ${bloco?.recomendacao}`,
    });

    try {
      await fetch("/api/ciclo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "iniciar", blocoId }),
      });
    } catch (e) {
      console.error(e);
    }
  },

  removerBloco: async (blocoId) => {
    const bloco = get().blocos.find((b) => b.id === blocoId);

    set((state) => ({
      blocos: state.blocos.filter((b) => b.id !== blocoId),
    }));

    try {
      const res = await fetch(`/api/ciclo?id=${blocoId}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Bloco removido com sucesso!", {
          description: `${bloco?.disciplina} foi retirado da grade semanal.`,
        });
      } else {
        toast.error("Erro ao remover bloco do banco de dados.");
      }
    } catch (e) {
      toast.error("Erro de conexão ao remover bloco.");
    }
  },

  reajustarCicloComIA: async (motivo) => {
    try {
      const res = await fetch("/api/ciclo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reajustar_ia", motivo }),
      });

      if (res.ok) {
        set((state) => ({
          isReajusteModalOpen: false,
          blocos: state.blocos.map((b) =>
            b.status === "pendente"
              ? {
                  ...b,
                  recomendacao: `${b.recomendacao.replace(
                    " (Otimizado por IA)",
                    ""
                  )} (Otimizado por IA)`,
                }
              : b
          ),
        }));
        toast.success("Ciclo recalculado com sucesso pela IA!", {
          description: "Os blocos pendentes foram balanceados e redistribuídos no banco de dados.",
        });
      } else {
        toast.error("Falha ao recalcular ciclo via IA.");
      }
    } catch (e) {
      toast.error("Erro de conexão ao reajustar ciclo.");
    }
  },

  atualizarCargaHoraria: async (horasPorDia) => {
    set({
      horasSemanaisMeta: horasPorDia * 6,
      isConfigCargaModalOpen: false,
    });

    try {
      const res = await fetch("/api/configuracoes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          configuracoes: { metaDiariaHoras: horasPorDia },
          usuario: { metaDiariaHoras: horasPorDia },
        }),
      });

      if (res.ok) {
        toast.success("Carga horária atualizada com sucesso!", {
          description: `Nova meta: ${horasPorDia}h/dia (${horasPorDia * 6}h semanais) persistida no banco.`,
        });
      } else {
        toast.error("Erro ao salvar carga horária no banco.");
      }
    } catch (e) {
      toast.error("Falha ao sincronizar carga horária.");
    }
  },
}));
