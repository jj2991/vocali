/**
 * Andamento de uma sessão de estudo (puro, sem tela). Itens errados voltam ao fim da fila
 * uma vez por sessão. HIPÓTESE revisável: limite de 1 repetição por item na mesma sessão.
 */
import type { ReviewRating } from './types';

export const MAX_REQUEUE_PER_ITEM = 1;

export interface SessionProgress {
  queue: string[];
  index: number;
  requeued: Record<string, number>;
  answered: number;
  correct: number;
  /** Primeira resposta de cada item (para o resumo final). */
  firstRating: Record<string, ReviewRating>;
}

export function startSession(ids: string[]): SessionProgress {
  return { queue: [...ids], index: 0, requeued: {}, answered: 0, correct: 0, firstRating: {} };
}

export function currentId(s: SessionProgress): string | undefined {
  return s.queue[s.index];
}

export function isFinished(s: SessionProgress): boolean {
  return s.index >= s.queue.length;
}

export function answer(s: SessionProgress, rating: ReviewRating): SessionProgress {
  const id = currentId(s);
  if (!id) return s;
  const queue = [...s.queue];
  const requeued = { ...s.requeued };
  if (rating === 'errei' && (requeued[id] ?? 0) < MAX_REQUEUE_PER_ITEM) {
    queue.push(id);
    requeued[id] = (requeued[id] ?? 0) + 1;
  }
  const first = s.firstRating[id] ? s.firstRating : { ...s.firstRating, [id]: rating };
  return {
    queue,
    index: s.index + 1,
    requeued,
    answered: s.answered + 1,
    correct: s.correct + (rating === 'errei' ? 0 : 1),
    firstRating: first,
  };
}
