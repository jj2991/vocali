/**
 * XP, metas e estágios do mascote. Valores CONFIRMADOS na tela do mascote da referência:
 * tarefa do dia +15, fechar o dia +20, dia equilibrado +30, entregar exercício +25,
 * partida +10, sessão de vocabulário +10, anotar +3, revisar anotação +3, bônus da meta +20,
 * metas Leve 20 / Regular 40 / Firme 80, 2º estágio aos 500 XP, 40 XP iniciais.
 * IDENTIDADE PRÓPRIA: o mascote aqui é a Lumi (vagalume) e os estágios têm nomes próprios.
 * HIPÓTESES: limites dos estágios depois do 2º; o que conta como "fechar o dia";
 * o que é input e produção.
 */
import { dayKey } from './dates';
import type { Activity, DailyGoal, XpEntry } from './types';

export const XP_RULES = {
  start: 40,
  task: 15,
  dayClosed: 20,
  balancedDay: 30,
  exercise: 25,
  game: 10,
  vocabSession: 10,
  noteAdded: 3,
  noteReviewed: 3,
  goalBonus: 20,
} as const;

export const GOALS: Record<DailyGoal, { xp: number; label: string; hint: string }> = {
  leve: { xp: 20, label: 'Leve', hint: 'uma sessão e uma partida' },
  regular: { xp: 40, label: 'Regular', hint: 'uns 10 minutos' },
  firme: { xp: 80, label: 'Firme', hint: 'uns 20 minutos' },
};

export const STAGES = [
  { id: 'faisca', name: 'Faísca', motto: 'O primeiro brilho', from: 0 },
  { id: 'brilho', name: 'Brilho', motto: 'Já dá para ver de longe', from: 500 },
  { id: 'lanterna', name: 'Lanterna', motto: 'Ilumina o próprio caminho', from: 1500 },
  { id: 'farol', name: 'Farol', motto: 'Guia conversas com segurança', from: 3500 },
  { id: 'constelacao', name: 'Constelação', motto: 'Brilha em qualquer céu', from: 7000 },
] as const;

export function stageFor(xp: number) {
  let idx = 0;
  STAGES.forEach((s, i) => {
    if (xp >= s.from) idx = i;
  });
  const next = STAGES[idx + 1];
  return { index: idx, stage: STAGES[idx], next, toNext: next ? next.from - xp : 0 };
}

export const INPUT_TYPES = new Set(['vocab_learn', 'vocab_review', 'game', 'reading']);
export const PRODUCTION_TYPES = new Set(['conversation', 'exercise', 'message']);

export function categoryOf(a: Activity): 'input' | 'producao' | null {
  if (a.type === 'routine_block') return a.meta?.category === 'producao' ? 'producao' : 'input';
  if (INPUT_TYPES.has(a.type)) return 'input';
  if (PRODUCTION_TYPES.has(a.type)) return 'producao';
  return null;
}

/** XP direto de cada atividade (sem bônus do dia). Missões da Jornada entram via `missionDoneAt`. */
export function baseXp(a: Activity): number {
  switch (a.type) {
    case 'vocab_learn':
    case 'vocab_review':
      return XP_RULES.vocabSession;
    case 'game':
      return XP_RULES.game;
    case 'exercise':
      return XP_RULES.exercise;
    case 'note_added':
      return XP_RULES.noteAdded;
    case 'note_reviewed':
      return XP_RULES.noteReviewed;
    case 'routine_block':
      return XP_RULES.task;
    default:
      return 0;
  }
}

export interface DayFacts {
  day: string;
  balanced: boolean;
  closed: boolean;
}

/**
 * Extrato de XP derivado das atividades (fonte única da verdade, sem risco de contagem dupla).
 * `missionDoneAt`: horários de missões da Jornada concluídas (+15 cada).
 * `closedDays`: dias em que tudo do plano foi feito (+20).
 */
export function xpLedger(
  activities: Activity[],
  opts: { createdAt: string; missionDoneAt: string[]; closedDays: Set<string>; goal: DailyGoal },
): XpEntry[] {
  const out: XpEntry[] = [{ id: 'start', at: opts.createdAt, amount: XP_RULES.start, reason: 'Uma nova jornada começou', bonus: true }];
  for (const a of activities) {
    const v = baseXp(a);
    if (v) out.push({ id: `a-${a.id}`, at: a.at, amount: v, reason: REASON[a.type] ?? 'Atividade' });
  }
  opts.missionDoneAt.forEach((at, i) => out.push({ id: `m-${i}`, at, amount: XP_RULES.task, reason: 'Missão da Jornada concluída' }));

  const byDay = new Map<string, Activity[]>();
  for (const a of activities) {
    const k = dayKey(a.at);
    byDay.set(k, [...(byDay.get(k) ?? []), a]);
  }
  for (const [day, list] of byDay) {
    const last = list.reduce((m, a) => (a.at > m ? a.at : m), list[0].at);
    const cats = new Set(list.map(categoryOf));
    if (cats.has('input') && cats.has('producao'))
      out.push({ id: `bal-${day}`, at: last, amount: XP_RULES.balancedDay, reason: 'Dia equilibrado: absorveu e produziu' });
    if (opts.closedDays.has(day)) out.push({ id: `close-${day}`, at: last, amount: XP_RULES.dayClosed, reason: 'Dia fechado' });
  }
  // Bônus da meta: só o XP de estudo conta (bônus não entra na conta).
  const studyByDay = new Map<string, { sum: number; at: string }>();
  for (const e of out) {
    if (e.bonus) continue;
    const k = dayKey(e.at);
    const cur = studyByDay.get(k) ?? { sum: 0, at: e.at };
    studyByDay.set(k, { sum: cur.sum + e.amount, at: e.at > cur.at ? e.at : cur.at });
  }
  for (const [day, v] of studyByDay)
    if (v.sum >= GOALS[opts.goal].xp) out.push({ id: `goal-${day}`, at: v.at, amount: XP_RULES.goalBonus, reason: 'Meta do dia batida', bonus: true });

  return out.sort((a, b) => a.at.localeCompare(b.at));
}

const REASON: Partial<Record<Activity['type'], string>> = {
  vocab_learn: 'Sessão de vocabulário',
  vocab_review: 'Sessão de vocabulário',
  game: 'Partida dos jogos do dia',
  exercise: 'Exercício entregue',
  note_added: 'Anotação na Caixa',
  note_reviewed: 'Revisão de anotação',
  routine_block: 'Tarefa da rotina',
};

export function totalXp(ledger: XpEntry[]): number {
  return ledger.reduce((s, e) => s + e.amount, 0);
}

/** XP de estudo do dia (sem bônus), para a meta diária. */
export function studyXpOn(ledger: XpEntry[], day: string): number {
  return ledger.filter((e) => !e.bonus && dayKey(e.at) === day).reduce((s, e) => s + e.amount, 0);
}

export function balancedDays(activities: Activity[]): string[] {
  const byDay = new Map<string, Set<string | null>>();
  for (const a of activities) {
    const k = dayKey(a.at);
    byDay.set(k, (byDay.get(k) ?? new Set()).add(categoryOf(a)));
  }
  return [...byDay].filter(([, c]) => c.has('input') && c.has('producao')).map(([d]) => d).sort();
}
