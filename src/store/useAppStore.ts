import { create } from "zustand";

export interface ConcursoInfo {
  id: string;
  nome: string;
  cargo: string;
  orgao?: string;
  banca?: string;
  dataProva?: string;
  diasRestantes?: number;
  statusEdital?: string;
  percentualLido?: number;
  topicosMapeados?: number;
  disciplinasTotal?: number;
}

export interface UserProfile {
  nome: string;
  email: string;
  plano: string;
  metaDiariaHoras: number;
  avatarUrl?: string;
}

export interface CycleBlock {
  id: string;
  disciplina: string;
  topico: string;
  tempoSugerido: string;
  tempoMinutos: number;
  tipoAtividade: string;
  questoesMeta: number;
  peso: string;
  ordem: number;
  status: "em_foco" | "proximo" | "a_seguir" | "concluido";
  dicasEstudo?: string;
}

export interface UserStats {
  horasEstudadas: number;
  questoesResolvidas: number;
  questoesCorretas: number;
  streakDias: number;
  maxStreak: number;
}

interface AppState {
  isSidebarCollapsed: boolean;
  isMobileMenuOpen: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (value: boolean) => void;
  toggleMobileMenu: () => void;
  setMobileMenuOpen: (value: boolean) => void;

  activeConcurso: ConcursoInfo | null;
  setActiveConcurso: (concurso: ConcursoInfo | null) => void;

  userProfile: UserProfile;
  setUserProfile: (profile: Partial<UserProfile>) => void;

  isStudySessionActive: boolean;
  studySessionSeconds: number;
  activeBlockId: string | null;
  toggleStudySession: (blockId?: string) => void;
  setStudySessionActive: (active: boolean) => void;

  cycleBlocks: CycleBlock[];
  setCycleBlocks: (blocks: CycleBlock[]) => void;
  markBlockCompleted: (id: string) => void;
  clearCycleBlocks: () => void;

  stats: UserStats;
  updateStats: (newStats: Partial<UserStats>) => void;
  resetStatistics: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isSidebarCollapsed: false,
  isMobileMenuOpen: false,
  toggleSidebar: () =>
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSidebarCollapsed: (value) => set({ isSidebarCollapsed: value }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setMobileMenuOpen: (value) => set({ isMobileMenuOpen: value }),

  // Início rigorosamente ZERADO: nenhum concurso selecionado
  activeConcurso: null,
  setActiveConcurso: (concurso) => set({ activeConcurso: concurso }),

  userProfile: {
    nome: "Usuário",
    email: "admin@exemplo.com",
    plano: "Mentor Pro",
    metaDiariaHoras: 4,
  },
  setUserProfile: (profile) =>
    set((state) => ({
      userProfile: { ...state.userProfile, ...profile },
    })),

  isStudySessionActive: false,
  studySessionSeconds: 0,
  activeBlockId: null,
  toggleStudySession: (blockId) =>
    set((state) => ({
      isStudySessionActive: !state.isStudySessionActive,
      activeBlockId: blockId || state.activeBlockId,
    })),
  setStudySessionActive: (active) => set({ isStudySessionActive: active }),

  // Início rigorosamente ZERADO: nenhum bloco pré-populado
  cycleBlocks: [],
  setCycleBlocks: (blocks) => set({ cycleBlocks: blocks }),
  clearCycleBlocks: () => set({ cycleBlocks: [] }),

  markBlockCompleted: (id) =>
    set((state) => ({
      cycleBlocks: state.cycleBlocks.map((b) =>
        b.id === id ? { ...b, status: "concluido" } : b
      ),
    })),

  // Estatísticas iniciadas rigorosamente ZERADAS
  stats: {
    horasEstudadas: 0,
    questoesResolvidas: 0,
    questoesCorretas: 0,
    streakDias: 0,
    maxStreak: 0,
  },
  updateStats: (newStats) =>
    set((state) => ({
      stats: { ...state.stats, ...newStats },
    })),
  resetStatistics: () =>
    set(() => ({
      stats: {
        horasEstudadas: 0,
        questoesResolvidas: 0,
        questoesCorretas: 0,
        streakDias: 0,
        maxStreak: 0,
      },
    })),
}));
