/**
 * IMPLEMENTAÇÃO MATEMÁTICA DO ALGORITMO SUPERMEMO-2 (SM-2)
 *
 * Utilizado para Repetição Espaçada adaptativa baseada na curva de retenção cognitiva
 * e no histórico de acertos do concurseiro.
 */

export interface SM2State {
  easinessFactor: number; // EF: Fator de Facilidade (inicial 2.5, mínimo 1.3)
  repetitions: number;    // n: Quantidade de revisões consecutivas com retenção
  intervalDays: number;   // I(n): Intervalo em dias até a próxima revisão
}

export interface SM2Result extends SM2State {
  qualityScore: number;   // q: Grau de retenção de 0 a 5
  nextReviewDate: string; // Data ISO da próxima revisão
  recomendacaoTexto: string;
}

/**
 * Converte a percepção subjetiva e o desempenho objetivo em uma nota de qualidade (q: 0 a 5).
 *
 * q = 5: Resposta perfeita, sem hesitação e alta taxa de acerto (>= 85%).
 * q = 4: Resposta correta com ligeira hesitação ou acertos entre 75% e 84%.
 * q = 3: Resposta correta com esforço considerável ou acertos entre 65% e 74%.
 * q = 2: Resposta incorreta, mas a informação correta parecia familiar.
 * q = 1: Resposta incorreta, com apagão parcial.
 * q = 0: Falha total de recordação (blackout).
 */
export function calculateQualityScore(
  dificuldade: "facil" | "medio" | "dificil",
  taxaAcertoPercent: number
): number {
  let baseScore = 4;

  if (dificuldade === "facil") baseScore = 5;
  else if (dificuldade === "medio") baseScore = 4;
  else if (dificuldade === "dificil") baseScore = 3;

  // Calibração pelo resultado real das questões resolvidas
  if (taxaAcertoPercent >= 90 && baseScore < 5) {
    baseScore += 1;
  } else if (taxaAcertoPercent < 65) {
    baseScore = Math.max(1, baseScore - 2);
  } else if (taxaAcertoPercent < 75) {
    baseScore = Math.max(2, baseScore - 1);
  }

  return Math.min(5, Math.max(0, baseScore));
}

/**
 * Executa a iteração do algoritmo SM-2:
 *
 * EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
 * Se EF' < 1.3, então EF' = 1.3
 *
 * I(1) = 1 dia
 * I(2) = 6 dias
 * I(n) = I(n - 1) * EF'
 */
export function computeSM2(
  currentState: SM2State = { easinessFactor: 2.5, repetitions: 0, intervalDays: 1 },
  quality: number
): SM2Result {
  let { easinessFactor, repetitions, intervalDays } = currentState;

  // 1. Recalcula o Fator de Facilidade (EF)
  let newEF =
    easinessFactor +
    (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

  // O limite mínimo matemático do SM-2 é 1.3 para evitar colapso de intervalos
  newEF = Math.max(1.3, Number(newEF.toFixed(2)));

  // 2. Se a nota for satisfatória (>= 3), avança a retenção
  if (quality >= 3) {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * newEF);
    }
    repetitions += 1;
  } else {
    // Se o aluno falhou na retenção (q < 3), reseta o ciclo para o dia seguinte
    repetitions = 0;
    intervalDays = 1;
  }

  // 3. Calcula a data exata da próxima sessão de revisão
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + intervalDays);

  const formatOptions: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  };
  const dataFormatada = nextDate.toLocaleDateString("pt-BR", formatOptions);

  let recomendacaoTexto = `Próxima revisão agendada para ${dataFormatada} (+${intervalDays} dias) com Fator de Facilidade EF ${newEF.toFixed(2)}.`;
  if (quality < 3) {
    recomendacaoTexto = `Retenção abaixo do esperado. O algoritmo reprogramou este tópico para revisão intensiva prioritária amanhã.`;
  }

  return {
    easinessFactor: newEF,
    repetitions,
    intervalDays,
    qualityScore: quality,
    nextReviewDate: nextDate.toISOString().split("T")[0],
    recomendacaoTexto,
  };
}
