/**
 * Teste de proficiência: leitura do banco de questões, sorteio das provas (sem repetir questões
 * entre provas do mesmo tema), correção e explicações. Tudo puro e testável.
 *
 * Estrutura de cada prova (igual ao modelo original): 10 questões por nível (A1 → C2) e
 * 5 de leitura (R1 → R5, da mais fácil para a mais difícil), 3 alternativas cada.
 */
import type { Course } from '../content/course';
import { LEVELS, type Level, type Pattern, type ThemeBank } from '../content/types';

export const QUESTIONS_PER_LEVEL = 10;
export const READING_SLOTS = 5;
export const SECONDS_PER_QUESTION = 40;
/** Acertos mínimos (de 10) em cada nível consecutivo para alcançá-lo. */
export const PASS_MARK = 7;
export const TOTAL_QUESTIONS = LEVELS.length * QUESTIONS_PER_LEVEL + READING_SLOTS;

export type Section = Level | 'R';

export interface BankItem {
  id: string;
  theme: string;
  section: Section;
  /** Padrão de gramática (questões de nível) ou R1..R5 (leitura). */
  pattern: string;
  prompt: string;
  correct: string;
  wrong: [string, string];
  /** Gramática: nota extra opcional. Leitura: explicações escritas à mão. */
  note?: string;
  whyCorrect?: string;
  whyWrong?: [string, string];
}

/** Hash curto e estável (FNV-1a), usado como id da questão. */
export function hashText(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

const lines = (raw: string) =>
  raw
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

export function parseBank(theme: ThemeBank, patterns: Record<string, Pattern>): BankItem[] {
  const out: BankItem[] = [];
  for (const line of lines(theme.grammar)) {
    const [pattern, prompt, correct, w1, w2, note] = line.split('|').map((x) => x.trim());
    const p = patterns[pattern];
    if (!p) throw new Error(`Padrão desconhecido "${pattern}" em: ${line}`);
    out.push({ id: `${theme.id}:${hashText(prompt)}`, theme: theme.id, section: p.level, pattern, prompt, correct, wrong: [w1, w2], note: note || undefined });
  }
  for (const line of lines(theme.reading)) {
    const [slot, prompt, correct, w1, w2, whyC, whyA, whyB] = line.split('|').map((x) => x.trim());
    out.push({ id: `${theme.id}:${hashText(prompt)}`, theme: theme.id, section: 'R', pattern: slot, prompt, correct, wrong: [w1, w2], whyCorrect: whyC, whyWrong: [whyA, whyB] });
  }
  return out;
}

/** Gerador pseudoaleatório com semente (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Escolhe `n` itens variando ao máximo o ponto de gramática (um de cada padrão antes de repetir). */
function pickVaried(items: BankItem[], n: number, rand: () => number): BankItem[] {
  const groups = new Map<string, BankItem[]>();
  for (const it of shuffle(items, rand)) {
    const g = groups.get(it.pattern) ?? [];
    g.push(it);
    groups.set(it.pattern, g);
  }
  const order = shuffle([...groups.keys()], rand);
  const picked: BankItem[] = [];
  while (picked.length < n) {
    let took = false;
    for (const k of order) {
      const g = groups.get(k)!;
      if (g.length && picked.length < n) {
        picked.push(g.shift()!);
        took = true;
      }
    }
    if (!took) break;
  }
  return shuffle(picked, rand);
}

export interface TestQuestion {
  id: string;
  section: Section;
  prompt: string;
  /** Alternativas já embaralhadas. */
  options: string[];
  /** Índice da alternativa certa em `options`. */
  answer: number;
}

/**
 * Monta uma prova. `used` são os ids já usados em provas anteriores deste tema: eles só voltam
 * quando um nível (ou posição de leitura) esgota todas as questões inéditas.
 */
export function buildTest(bank: BankItem[], used: readonly string[], seed: number): { questions: TestQuestion[]; used: string[] } {
  const rand = rng(seed);
  const usedSet = new Set(used);
  const chosen: BankItem[] = [];
  const groups: { key: string; items: BankItem[]; n: number }[] = [
    ...LEVELS.map((l) => ({ key: l as string, items: bank.filter((b) => b.section === l), n: QUESTIONS_PER_LEVEL })),
    ...Array.from({ length: READING_SLOTS }, (_, i) => ({ key: `R${i + 1}`, items: bank.filter((b) => b.section === 'R' && b.pattern === `R${i + 1}`), n: 1 })),
  ];
  for (const g of groups) {
    let fresh = g.items.filter((it) => !usedSet.has(it.id));
    if (fresh.length < g.n) {
      // Esgotou: este grupo recomeça (as questões dele podem voltar a aparecer).
      for (const it of g.items) usedSet.delete(it.id);
      fresh = g.items;
    }
    const picked = pickVaried(fresh, g.n, rand);
    for (const it of picked) usedSet.add(it.id);
    chosen.push(...picked);
  }
  const questions = chosen.map((it) => {
    const options = shuffle([it.correct, ...it.wrong], rand);
    return { id: it.id, section: it.section, prompt: it.prompt, options, answer: options.indexOf(it.correct) };
  });
  return { questions, used: [...usedSet] };
}

/** Quantas provas inéditas o banco permite (limitado pelo grupo com menos questões). */
export function distinctTests(bank: BankItem[]): number {
  const counts = [
    ...LEVELS.map((l) => Math.floor(bank.filter((b) => b.section === l).length / QUESTIONS_PER_LEVEL)),
    ...Array.from({ length: READING_SLOTS }, (_, i) => bank.filter((b) => b.section === 'R' && b.pattern === `R${i + 1}`).length),
  ];
  return Math.min(...counts);
}

export interface Score {
  byLevel: Record<Level, number>;
  grammar: number;
  reading: number;
  total: number;
  percent: number;
  /** Nível estimado: o último nível consecutivo com pelo menos 7/10. */
  level: Level | 'Abaixo de A1';
  answered: number;
}

export function score(questions: TestQuestion[], answers: (number | null)[]): Score {
  const ok = (i: number) => answers[i] != null && answers[i] === questions[i].answer;
  const byLevel = Object.fromEntries(LEVELS.map((l) => [l, 0])) as Record<Level, number>;
  let reading = 0;
  questions.forEach((q, i) => {
    if (!ok(i)) return;
    if (q.section === 'R') reading++;
    else byLevel[q.section]++;
  });
  const grammar = LEVELS.reduce((s, l) => s + byLevel[l], 0);
  let level: Score['level'] = 'Abaixo de A1';
  for (const l of LEVELS) {
    if (byLevel[l] < PASS_MARK) break;
    level = l;
  }
  const total = grammar + reading;
  return { byLevel, grammar, reading, total, percent: Math.round((total / questions.length) * 100), level, answered: answers.filter((a) => a != null).length };
}

export interface Explanation {
  topic: string;
  /** Por que a certa está certa (no idioma da prova). */
  correct: string;
  /** Por que cada errada não serve (no idioma da prova). */
  wrong: { option: string; why: string }[];
}

const fill = (t: string, it: BankItem) => t.replaceAll('{c}', it.correct).replaceAll('{a}', it.wrong[0]).replaceAll('{b}', it.wrong[1]);

export function explain(it: BankItem, course: Pick<Course, 'patterns' | 'review'>): Explanation {
  if (it.section === 'R') {
    return {
      topic: course.review.readingTopic,
      correct: it.whyCorrect ?? '',
      wrong: it.wrong.map((w, i) => ({ option: w, why: it.whyWrong?.[i] ?? '' })),
    };
  }
  const p = course.patterns[it.pattern];
  const key = (s: string) => s.toLowerCase();
  if (p.why) {
    const correct = [p.rule, p.why[key(it.correct)], it.note].filter(Boolean).join(' ');
    return { topic: p.topic, correct, wrong: it.wrong.map((w) => ({ option: w, why: p.why![key(w)] ?? '' })) };
  }
  const [rc, ra, rb] = p.roles!;
  return {
    topic: p.topic,
    correct: [fill(rc, it), p.rule, it.note].filter(Boolean).join(' '),
    wrong: [
      { option: it.wrong[0], why: fill(ra, it) },
      { option: it.wrong[1], why: fill(rb, it) },
    ],
  };
}

export function sectionLabel(s: Section): string {
  return s === 'R' ? 'Leitura' : s;
}
