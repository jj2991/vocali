/**
 * Rotina semanal ("Minha rotina"). Confirmado: blocos por dia (Listening, Speaking, Reading, Writing, Watch),
 * dias de descanso, meta em min/dia e "mudanças valem a partir de amanhã".
 */
import { dayKey } from './dates';
import type { BlockKind, Routine, RoutineBlock, RoutineState } from './types';

export const BLOCK_INFO: Record<BlockKind, { category: 'input' | 'producao'; label: string; defaultTitle: string }> = {
  Listening: { category: 'input', label: 'Input · ouvir', defaultTitle: 'Podcast ou vídeo curto, no seu nível' },
  Speaking: { category: 'producao', label: 'Produção · falar', defaultTitle: 'Shadowing: repita em voz alta o que ouvir' },
  Reading: { category: 'input', label: 'Input · ler', defaultTitle: 'Leia um texto curto, no seu nível' },
  Writing: { category: 'producao', label: 'Produção · escrever', defaultTitle: 'Escreva um parágrafo sobre o seu dia' },
  Watch: { category: 'input', label: 'Input · absorver', defaultTitle: 'Assista a algo curto no idioma, com legenda' },
};

export const WEEKDAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
export const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const block = (id: string, kind: BlockKind, minutes = 30): RoutineBlock => ({ id, kind, title: BLOCK_INFO[kind].defaultTitle, minutes });

export function defaultRoutine(): Routine {
  return [
    [],
    [block('b-seg', 'Listening')],
    [block('b-ter', 'Speaking')],
    [block('b-qua', 'Reading')],
    [block('b-qui', 'Writing')],
    [block('b-sex', 'Watch')],
    [],
  ];
}

export function routineFor(state: RoutineState, date: Date): Routine {
  if (state.previous && state.effectiveFrom && dayKey(date) < state.effectiveFrom) return state.previous;
  return state.current;
}

export function blocksOn(state: RoutineState, date: Date): RoutineBlock[] {
  return routineFor(state, date)[date.getDay()] ?? [];
}

/** Salva uma rotina nova que só passa a valer amanhã. */
export function scheduleRoutine(state: RoutineState, next: Routine, now: Date): RoutineState {
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return { current: next, previous: routineFor(state, now), effectiveFrom: dayKey(tomorrow) };
}

export function weeklyMinutes(r: Routine): number {
  return r.flat().reduce((s, b) => s + b.minutes, 0);
}

export function activeDays(r: Routine): number[] {
  return r.map((d, i) => (d.length ? i : -1)).filter((i) => i >= 0);
}
