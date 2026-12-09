/** Progresso: sequência, recorde, tempo, dias estudados, equilíbrio e onde praticou. */
import { addDays, dayKey } from './dates';
import type { Activity } from './types';
import { categoryOf } from './xp';

export function studyDays(activities: Activity[]): Set<string> {
  return new Set(activities.map((a) => dayKey(a.at)));
}

/** Dias seguidos com estudo. Se hoje ainda não houve estudo, vale a sequência até ontem. */
export function streak(activities: Activity[], now: Date): number {
  const days = studyDays(activities);
  let cursor = days.has(dayKey(now)) ? now : addDays(now, -1);
  let n = 0;
  while (days.has(dayKey(cursor))) {
    n += 1;
    cursor = addDays(cursor, -1);
  }
  return n;
}

export function longestStreak(activities: Activity[]): number {
  const days = [...studyDays(activities)].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of days) {
    run = prev && dayKey(addDays(new Date(`${prev}T12:00:00`), 1)) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export type Period = 'semana' | 'mes';

/** Semana de domingo a sábado (como o calendário da referência) ou mês corrente. */
export function periodRange(period: Period, now: Date): { from: Date; to: Date } {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  if (period === 'semana') {
    const from = addDays(d, -d.getDay());
    return { from, to: addDays(from, 7) };
  }
  const from = new Date(d.getFullYear(), d.getMonth(), 1);
  return { from, to: new Date(d.getFullYear(), d.getMonth() + 1, 1) };
}

export const AREA_LABEL: Record<Activity['type'], string> = {
  vocab_learn: 'Vocabulário',
  vocab_review: 'Vocabulário',
  game: 'Jogos',
  reading: 'Leituras',
  conversation: 'Conversa com IA',
  message: 'Comunidade',
  exercise: 'Exercícios',
  note_added: 'Caixa',
  note_reviewed: 'Caixa',
  routine_block: 'Rotina',
  timer: 'Cronômetro',
};

export interface PeriodStats {
  minutes: number;
  days: number;
  input: number;
  producao: number;
  byArea: { area: string; minutes: number }[];
  sessions: number;
}

export function periodStats(activities: Activity[], period: Period, now: Date): PeriodStats {
  const { from, to } = periodRange(period, now);
  const list = activities.filter((a) => {
    const t = new Date(a.at);
    return t >= from && t < to;
  });
  const byArea = new Map<string, number>();
  let input = 0;
  let producao = 0;
  for (const a of list) {
    byArea.set(AREA_LABEL[a.type], (byArea.get(AREA_LABEL[a.type]) ?? 0) + a.minutes);
    const c = categoryOf(a);
    if (c === 'input') input += a.minutes;
    if (c === 'producao') producao += a.minutes;
  }
  return {
    minutes: list.reduce((s, a) => s + a.minutes, 0),
    days: studyDays(list).size,
    input,
    producao,
    byArea: [...byArea].map(([area, minutes]) => ({ area, minutes })).sort((a, b) => b.minutes - a.minutes),
    sessions: list.filter((a) => a.type !== 'note_added').length,
  };
}

/** Alvo de equilíbrio input/produção por nível (confirmado A2 = 80/20; demais são hipótese). */
export const BALANCE_TARGET: Record<string, [number, number]> = {
  A1: [90, 10],
  A2: [80, 20],
  B1: [70, 30],
  B2: [60, 40],
  C1: [50, 50],
  C2: [50, 50],
};
