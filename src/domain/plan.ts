/**
 * "Meu plano · Hoje": a missão da vez (Agora) + os blocos da rotina do dia.
 * CONFIRMADO: "o dia fecha quando tudo estiver feito", contagem "0 de 2 concluídas · faltam 38 min".
 * HIPÓTESE: o dia fecha quando todos os blocos do dia e ao menos uma missão foram concluídos.
 */
import { dayKey } from './dates';
import { MISSION_INFO, type JourneyState, type Mission } from './journey';
import { blocksOn } from './routine';
import type { Activity, RoutineBlock, RoutineState } from './types';

export interface TodayPlan {
  mission?: Mission;
  missionDoneToday: number;
  blocks: { block: RoutineBlock; done: boolean }[];
  total: number;
  completed: number;
  minutesLeft: number;
  closed: boolean;
}

export function blockDoneOn(activities: Activity[], blockId: string, day: string): boolean {
  return activities.some((a) => a.type === 'routine_block' && a.meta?.blockId === blockId && dayKey(a.at) === day);
}

export function todayPlan(activities: Activity[], routine: RoutineState, journey: JourneyState, now: Date): TodayPlan {
  const day = dayKey(now);
  const blocks = blocksOn(routine, now).map((block) => ({ block, done: blockDoneOn(activities, block.id, day) }));
  const missionDoneToday = journey.missions.filter((m) => m.doneAt && dayKey(m.doneAt) === day).length;
  const missionItem = missionDoneToday > 0 ? 1 : 0;
  const total = blocks.length + 1;
  const completed = blocks.filter((b) => b.done).length + missionItem;
  const minutesLeft =
    blocks.filter((b) => !b.done).reduce((s, b) => s + b.block.minutes, 0) +
    (missionItem ? 0 : journey.current ? MISSION_INFO[journey.current.kind].minutes : 0);
  return { mission: journey.current, missionDoneToday, blocks, total, completed, minutesLeft, closed: completed === total };
}

/** Dias fechados ao longo do histórico. */
export function closedDays(activities: Activity[], routine: RoutineState, journey: JourneyState): Set<string> {
  const days = new Set(activities.map((a) => dayKey(a.at)));
  const out = new Set<string>();
  for (const day of days) {
    const date = new Date(`${day}T12:00:00`);
    const blocks = blocksOn(routine, date);
    const allBlocks = blocks.every((b) => blockDoneOn(activities, b.id, day));
    const mission = journey.missions.some((m) => m.doneAt && dayKey(m.doneAt) === day);
    if (allBlocks && mission) out.add(day);
  }
  return out;
}
