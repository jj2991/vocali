/**
 * Regras de repetição espaçada.
 *
 * HIPÓTESE (revisável): a referência não expõe o algoritmo. Adotamos uma variante
 * simples do SM-2 com quatro respostas. Ajuste as constantes abaixo para mudar o ritmo.
 */
import { addDays, addMinutes } from './dates';
import type { ReviewRating, SrsState } from './types';

/** Estágio da memória, como a referência mostra: nova, aprendendo ou dominada. */
export type Stage = 'nova' | 'aprendendo' | 'dominada';

export const SRS_RULES = {
  initialEase: 2.5,
  minEase: 1.3,
  /** Minutos até rever um item errado na mesma sessão/dia. */
  relearnMinutes: 10,
  firstIntervalDays: 1,
  secondIntervalDays: 3,
  easyBonus: 1.3,
  hardFactor: 1.2,
  /** Intervalo a partir do qual o item conta como "dominado". */
  masteredIntervalDays: 21,
} as const;

export function newSrsState(now: Date): SrsState {
  return { repetitions: 0, intervalDays: 0, ease: SRS_RULES.initialEase, dueAt: now.toISOString(), lapses: 0 };
}

export function schedule(state: SrsState, rating: ReviewRating, now: Date): SrsState {
  const r = SRS_RULES;
  let { repetitions, intervalDays, ease, lapses } = state;

  if (rating === 'errei') {
    return {
      repetitions: 0,
      intervalDays: 0,
      ease: Math.max(r.minEase, ease - 0.2),
      lapses: lapses + (repetitions > 0 ? 1 : 0),
      dueAt: addMinutes(now, r.relearnMinutes).toISOString(),
      lastReviewedAt: now.toISOString(),
    };
  }

  if (rating === 'dificil') ease = Math.max(r.minEase, ease - 0.15);
  if (rating === 'facil') ease = ease + 0.15;

  if (repetitions === 0) intervalDays = rating === 'facil' ? r.secondIntervalDays : r.firstIntervalDays;
  else if (repetitions === 1) intervalDays = rating === 'dificil' ? r.firstIntervalDays * 2 : r.secondIntervalDays;
  else {
    const factor = rating === 'dificil' ? r.hardFactor : rating === 'facil' ? ease * r.easyBonus : ease;
    intervalDays = Math.max(intervalDays + 1, Math.round(intervalDays * factor));
  }
  repetitions += 1;

  return {
    repetitions,
    intervalDays,
    ease: Math.round(ease * 100) / 100,
    lapses,
    dueAt: addDays(now, intervalDays).toISOString(),
    lastReviewedAt: now.toISOString(),
  };
}

export function stageOf(state: SrsState | undefined): Stage {
  if (!state || !state.lastReviewedAt) return 'nova';
  if (state.intervalDays >= SRS_RULES.masteredIntervalDays) return 'dominada';
  return 'aprendendo';
}

export const STAGE_LABEL: Record<Stage, string> = { nova: 'Nova', aprendendo: 'Aprendendo', dominada: 'Dominada' };

export function isDue(state: SrsState, now: Date): boolean {
  return new Date(state.dueAt).getTime() <= now.getTime();
}

export const RATING_LABEL: Record<ReviewRating, string> = {
  errei: 'Errei',
  dificil: 'Difícil',
  bom: 'Bom',
  facil: 'Fácil',
};

export function isCorrect(rating: ReviewRating): boolean {
  return rating !== 'errei';
}
