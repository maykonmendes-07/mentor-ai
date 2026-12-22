import fs from "fs";
import path from "path";

// Caminho do banco de dados persistente no diretório do projeto
const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "mentor_database.json");

export interface DBConcurso {
  id: string;
  nome: string;
  cargo: string;
  orgao: string;
  banca?: string;
  dataProva: string;
  diasRestantes: number;
  statusEdital: string;
  percentualLido: number;
  status: "ativo" | "em_analise" | "planejado";
  arquivo?: string;
  topicosMapeados?: number;
  disciplinasTotal?: number;
}

export interface DBBlocoEstudo {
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

export interface DBConfiguracoes {
  revisionMethod: "srs" | "periodica";
  metaDiariaHoras: number;
  metaDiariaQuestoes: number;
  whatsappEnabled: boolean;
  whatsappNumber: string;
  whatsappTime: string;
  telegramEnabled: boolean;
  telegramUser: string;
  alertOfensiva: boolean;
  activePlatform: "tec" | "qc" | "gran" | "custom";
  apiKey: string;
  webhookUrl: string;
}

export interface DBUsuario {
  nome: string;
  email: string;
  plano: string;
  metaDiariaHoras: number;
}

export interface DatabaseSchema {
  usuario: DBUsuario;
  concursos: DBConcurso[];
  blocosCiclo: DBBlocoEstudo[];
  configuracoes: DBConfiguracoes;
}

const DEFAULT_DB: DatabaseSchema = {
  usuario: {
    nome: "Usuário",
    email: "admin@exemplo.com",
    plano: "Mentor Pro",
    metaDiariaHoras: 4,
  },
  // Início rigorosamente ZERADO: sem concursos pré-populados
  concursos: [],
  // Início rigorosamente ZERADO: sem blocos de ciclo pré-populados
  blocosCiclo: [],
  configuracoes: {
    revisionMethod: "srs",
    metaDiariaHoras: 4,
    metaDiariaQuestoes: 50,
    whatsappEnabled: false,
    whatsappNumber: "",
    whatsappTime: "07:30",
    telegramEnabled: false,
    telegramUser: "",
    alertOfensiva: true,
    activePlatform: "tec",
    apiKey: "",
    webhookUrl: "",
  },
};

function ensureDbExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), "utf-8");
  }
}

export function readDatabase(): DatabaseSchema {
  try {
    ensureDbExists();
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data) as DatabaseSchema;
  } catch (error) {
    console.error("Erro ao ler banco de dados local:", error);
    return DEFAULT_DB;
  }
}

export function writeDatabase(data: DatabaseSchema): void {
  try {
    ensureDbExists();
    // Escrita atômica segura
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tempFile, DB_FILE);
  } catch (error) {
    console.error("Erro ao persistir no banco de dados local:", error);
  }
}

/**
 * Zera todas as estatísticas e histórico de sessões do ciclo de estudos
 */
export function resetEstatisticasDB(): DatabaseSchema {
  const db = readDatabase();
  // Reseta conclusões dos blocos para estado inicial
  db.blocosCiclo = db.blocosCiclo.map((b) => ({
    ...b,
    status: "pendente" as const,
    conclusao: undefined,
  }));
  writeDatabase(db);
  return db;
}

/**
 * Remove um concurso e sincroniza o concurso ativo
 */
export function deleteConcursoDB(id: string): { success: boolean; concursoRemovido?: DBConcurso } {
  const db = readDatabase();
  const index = db.concursos.findIndex((c) => c.id === id);
  if (index === -1) {
    return { success: false };
  }
  const [removido] = db.concursos.splice(index, 1);

  // Se o concurso excluído era o ativo e houver outros, ativa o primeiro; senão esvazia blocos
  const temOutroAtivo = db.concursos.some((c) => c.status === "ativo");
  if (!temOutroAtivo && db.concursos.length > 0) {
    db.concursos[0].status = "ativo";
  } else if (db.concursos.length === 0) {
    db.blocosCiclo = [];
  }

  writeDatabase(db);
  return { success: true, concursoRemovido: removido };
}
