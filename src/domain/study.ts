/**
 * Estado gravado no aparelho e as ações sobre ele (funções puras: recebem o estado e devolvem o novo).
 * - Prova: questões já usadas por tema, prova em andamento e resultados.
 * - Palavras do dia: qual pacote de 10 cada dia recebeu e quais palavras foram marcadas como aprendidas.
 */
import { buildTest, type TestQuestion } from './proficiency';

// ───────────── Prova ─────────────

export interface TestRun {
  id: string;
  theme: string;
  /** Número da prova neste tema (1, 2, 3...). */
  number: number;
  startedAt: string;
  questions: TestQuestion[];
  /** Resposta escolhida em cada questão (null = sem resposta). */
  answers: (number | null)[];
  /** Questão atual (as anteriores não podem ser revistas). */
  index: number;
  finishedAt?: string;
  /** Encerrada antes do fim (botão Encerrar, saída da tela ou app fechado). */
  early?: boolean;
}

export interface ProvaState {
  used: Record<string, string[]>;
  taken: Record<string, number>;
  current: TestRun | null;
  results: TestRun[];
}

export const MAX_RESULTS = 40;

export const emptyProva = (): ProvaState => ({ used: {}, taken: {}, current: null, results: [] });

export function startTest(s: ProvaState, theme: string, bank: Parameters<typeof buildTest>[0], seed: number, now: Date, id: string): ProvaState {
  const t = buildTest(bank, s.used[theme] ?? [], seed);
  const number = (s.taken[theme] ?? 0) + 1;
  const run: TestRun = { id, theme, number, startedAt: now.toISOString(), questions: t.questions, answers: t.questions.map(() => null), index: 0 };
  return { ...s, used: { ...s.used, [theme]: t.used }, taken: { ...s.taken, [theme]: number }, current: run };
}

/** Grava a resposta da questão atual (ou null) e passa para a próxima. Na última, encerra a prova. */
export function answerCurrent(s: ProvaState, choice: number | null, now: Date): ProvaState {
  const c = s.current;
  if (!c || c.finishedAt) return s;
  const answers = c.answers.slice();
  answers[c.index] = choice;
  const next = { ...c, answers, index: c.index + 1 };
  if (next.index >= c.questions.length) return finishTest({ ...s, current: next }, now, false);
  return { ...s, current: next };
}

/** Encerra a prova em andamento: as questões que faltam ficam sem resposta. */
export function finishTest(s: ProvaState, now: Date, early = true, lastChoice?: number | null): ProvaState {
  const c = s.current;
  if (!c) return s;
  const answers = c.answers.slice();
  if (lastChoice !== undefined && c.index < answers.length) answers[c.index] = lastChoice;
  const done: TestRun = { ...c, answers, index: Math.min(c.index, c.questions.length), finishedAt: now.toISOString(), early: early || undefined };
  return { ...s, current: null, results: [done, ...s.results].slice(0, MAX_RESULTS) };
}

// ───────────── Palavras do dia ─────────────

export const WORDS_PER_DAY = 10;

export interface WordsState {
  /** Um registro por dia de estudo, em ordem: a data local e o pacote de 10 palavras daquele dia. */
  days: { date: string; packet: number }[];
  /** Termos marcados como aprendidos, por pacote. */
  learned: Record<number, string[]>;
  /** Melhor resultado no treino de cada pacote (0 a 10). */
  quiz: Record<number, number>;
}

export const emptyWords = (): WordsState => ({ days: [], learned: {}, quiz: {} });

/** Garante um pacote para hoje: cada novo dia de estudo recebe o pacote seguinte (sem pular conteúdo). */
export function ensureToday(s: WordsState, today: string, packets: number): WordsState {
  const last = s.days[s.days.length - 1];
  if (last?.date === today) return s;
  const packet = last ? (last.packet + 1) % packets : 0;
  return { ...s, days: [...s.days, { date: today, packet }] };
}

export function toggleLearned(s: WordsState, packet: number, term: string): WordsState {
  const cur = s.learned[packet] ?? [];
  const next = cur.includes(term) ? cur.filter((t) => t !== term) : [...cur, term];
  return { ...s, learned: { ...s.learned, [packet]: next } };
}

export function setLearned(s: WordsState, packet: number, terms: string[]): WordsState {
  return { ...s, learned: { ...s.learned, [packet]: [...new Set([...(s.learned[packet] ?? []), ...terms])] } };
}

export function recordQuiz(s: WordsState, packet: number, score: number): WordsState {
  return { ...s, quiz: { ...s.quiz, [packet]: Math.max(score, s.quiz[packet] ?? 0) } };
}

/** Dias seguidos (terminando hoje ou ontem) em que as 10 palavras foram aprendidas. */
export function streak(s: WordsState, today: string): number {
  const full = new Set(s.days.filter((d) => (s.learned[d.packet]?.length ?? 0) >= WORDS_PER_DAY).map((d) => d.date));
  let n = 0;
  const d = new Date(`${today}T12:00:00`);
  if (!full.has(today)) d.setDate(d.getDate() - 1);
  for (;;) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (!full.has(k)) return n;
    n++;
    d.setDate(d.getDate() - 1);
  }
}

export function totalLearned(s: WordsState): number {
  return Object.values(s.learned).reduce((n, l) => n + l.length, 0);
}
