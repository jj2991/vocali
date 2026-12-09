/**
 * Jornada: fases de 4 ciclos, cada ciclo com 8 missões sobre um tema. Uma missão por vez;
 * a seguinte abre quando a atual fecha; missão não vence.
 * CONFIRMADO: etapa do nível A2 com fases "Mais palavras", "Ler e jogar", "Falar", "Rumo ao B1";
 * as 8 missões dos ciclos da fase 1 e os temas dos ciclos 1–4; um marco por fase;
 * desafio da semana (2 dias equilibrados, 3 partidas, 2 conversas de 5 turnos).
 * HIPÓTESES: missões das fases 2–4 e temas dos ciclos seguintes. Nomes de etapas e marcos são próprios.
 */
import { setsFor, type Level } from '../content/catalog';
import { addDays, dayKey } from './dates';
import type { Activity, UserSettings } from './types';
import { balancedDays } from './xp';

export type MissionKind =
  | 'learn10'
  | 'fix'
  | 'game'
  | 'reading'
  | 'conversation5'
  | 'message'
  | 'survive5'
  | 'exercise'
  | 'timed8'
  | 'review';

export const MISSION_INFO: Record<MissionKind, { title: string; minutes: number; area: string; route: string }> = {
  learn10: { title: 'Aprender 10 palavras', minutes: 8, area: 'Palavras', route: '/vocabulario' },
  fix: { title: 'Fixar as palavras novas', minutes: 5, area: 'Palavras', route: '/vocabulario' },
  game: { title: 'Jogar uma partida', minutes: 3, area: 'Jogos', route: '/jogos' },
  reading: { title: 'Responder a uma leitura', minutes: 8, area: 'Leituras', route: '/leituras' },
  conversation5: { title: 'Uma conversa guiada com 5 turnos', minutes: 10, area: 'Conversa', route: '/conversar' },
  message: { title: 'Mandar uma mensagem a um colega', minutes: 3, area: 'Comunidade', route: '/comunidade' },
  survive5: { title: 'Sobreviver a 5 rodadas numa partida', minutes: 3, area: 'Jogos', route: '/jogos' },
  exercise: { title: 'Entregar um exercício', minutes: 10, area: 'Exercícios', route: '/exercicios' },
  timed8: { title: 'Acertar 8 no Cronometrado', minutes: 2, area: 'Jogos', route: '/jogos' },
  review: { title: 'Revisar uma vez', minutes: 5, area: 'Caixa', route: '/caixa' },
};

export const PHASES: { name: string; milestone: string; cycles: MissionKind[][] }[] = [
  {
    name: 'Mais palavras',
    milestone: 'Primeira fogueira',
    cycles: ['survive5', 'exercise', 'timed8', 'exercise'].map((special) => [
      'learn10', 'fix', 'game', 'reading', 'conversation5', 'message', special as MissionKind, 'review',
    ]),
  },
  {
    name: 'Ler e jogar',
    milestone: 'Mapa desenhado',
    cycles: Array.from({ length: 4 }, () => ['learn10', 'reading', 'game', 'fix', 'timed8', 'reading', 'survive5', 'review'] as MissionKind[]),
  },
  {
    name: 'Falar',
    milestone: 'Voz no acampamento',
    cycles: Array.from({ length: 4 }, () => ['learn10', 'conversation5', 'message', 'fix', 'conversation5', 'exercise', 'conversation5', 'review'] as MissionKind[]),
  },
  {
    name: 'Rumo ao B1',
    milestone: 'Topo da colina',
    cycles: Array.from({ length: 4 }, () => ['learn10', 'fix', 'reading', 'conversation5', 'exercise', 'timed8', 'message', 'review'] as MissionKind[]),
  },
];

/** Nomes próprios desta versão (na referência: outra metáfora). */
export const WORLD = { name: 'Trilha', level: 'A2', next: { name: 'Clareira', level: 'B1' } } as const;

export interface Mission {
  phase: number;
  cycle: number;
  index: number;
  kind: MissionKind;
  setId: string;
  doneAt?: string;
  /** Progresso parcial (ex.: palavras aprendidas de 10). */
  progress?: number;
  goal?: number;
}

export interface JourneyState {
  missions: Mission[];
  current?: Mission;
  done: number;
  milestones: { phase: number; name: string; at: string }[];
}

export function cycleSetId(phase: number, cycle: number, level: Level, overrides: Record<string, string>): string {
  const key = `${phase}-${cycle}`;
  if (overrides[key]) return overrides[key];
  const sets = setsFor(level);
  const list = sets.length ? sets : setsFor('A2');
  return list[(phase * 4 + cycle) % list.length].id;
}

function matches(kind: MissionKind, a: Activity, setId: string): boolean {
  switch (kind) {
    case 'fix':
      return a.type === 'vocab_review';
    case 'game':
      return a.type === 'game';
    case 'reading':
      return a.type === 'reading';
    case 'conversation5':
      return a.type === 'conversation' && Number(a.meta?.turns ?? 0) >= 5;
    case 'message':
      return a.type === 'message';
    case 'survive5':
      return a.type === 'game' && a.meta?.mode === 'sobrevivencia' && Number(a.meta?.score ?? 0) >= 5;
    case 'timed8':
      return a.type === 'game' && a.meta?.mode === 'cronometrado' && Number(a.meta?.score ?? 0) >= 8;
    case 'exercise':
      return a.type === 'exercise';
    case 'review':
      return a.type === 'note_reviewed' || a.type === 'vocab_review';
    case 'learn10':
      return a.type === 'vocab_learn' && a.meta?.setId === setId;
  }
}

export function computeJourney(activities: Activity[], settings: Pick<UserSettings, 'level' | 'cycleThemes'>): JourneyState {
  const sorted = [...activities].sort((a, b) => a.at.localeCompare(b.at));
  const used = new Set<string>();
  const missions: Mission[] = [];
  const milestones: JourneyState['milestones'] = [];
  let cursor = '';
  let blocked = false;

  PHASES.forEach((phase, p) => {
    phase.cycles.forEach((kinds, c) => {
      const setId = cycleSetId(p, c, settings.level, settings.cycleThemes);
      kinds.forEach((kind, i) => {
        const m: Mission = { phase: p, cycle: c, index: i, kind, setId };
        if (!blocked) {
          if (kind === 'learn10') {
            m.goal = 10;
            m.progress = 0;
            for (const a of sorted) {
              if (a.at < cursor || used.has(a.id) || !matches(kind, a, setId)) continue;
              used.add(a.id);
              m.progress += Number(a.meta?.learned ?? 0);
              if (m.progress >= 10 || a.meta?.setDone) {
                m.progress = Math.min(10, m.progress);
                m.doneAt = a.at;
                break;
              }
            }
          } else {
            const hit = sorted.find((a) => a.at >= cursor && !used.has(a.id) && matches(kind, a, setId));
            if (hit) {
              used.add(hit.id);
              m.doneAt = hit.at;
            }
          }
          if (m.doneAt) cursor = m.doneAt;
          else blocked = true;
        }
        missions.push(m);
      });
    });
    const last = missions[missions.length - 1];
    if (last.doneAt) milestones.push({ phase: p, name: phase.milestone, at: last.doneAt });
  });

  const current = missions.find((m) => !m.doneAt);
  return { missions, current, done: missions.filter((m) => m.doneAt).length, milestones };
}

export function missionsOfCycle(j: JourneyState, phase: number, cycle: number): Mission[] {
  return j.missions.filter((m) => m.phase === phase && m.cycle === cycle);
}

/* ---------- Desafio da semana (segunda a domingo) ---------- */

export function weekStartMonday(now: Date): Date {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  const diff = (d.getDay() + 6) % 7;
  return addDays(d, -diff);
}

export interface WeeklyChallenge {
  from: string;
  to: string;
  items: { label: string; value: number; goal: number }[];
  done: number;
  complete: boolean;
}

export function weeklyChallenge(activities: Activity[], now: Date): WeeklyChallenge {
  const start = weekStartMonday(now);
  const end = addDays(start, 7);
  const inWeek = activities.filter((a) => new Date(a.at) >= start && new Date(a.at) < end);
  const items = [
    { label: 'dias equilibrados', value: balancedDays(inWeek).length, goal: 2 },
    { label: 'Jogar 3 partidas', value: inWeek.filter((a) => a.type === 'game').length, goal: 3 },
    { label: 'conversas com 5 turnos', value: inWeek.filter((a) => a.type === 'conversation' && Number(a.meta?.turns ?? 0) >= 5).length, goal: 2 },
  ].map((i) => ({ ...i, value: Math.min(i.value, i.goal) }));
  items[0].label = '2 dias equilibrados';
  items[2].label = '2 conversas com 5 turnos';
  const done = items.filter((i) => i.value >= i.goal).length;
  return { from: dayKey(start), to: dayKey(addDays(end, -1)), items, done, complete: done === items.length };
}

/** Pérolas: semanas passadas (e a atual, se completa) com desafio cumprido. Nunca somem. */
export function pearls(activities: Activity[], now: Date): number {
  if (!activities.length) return 0;
  const first = activities.reduce((m, a) => (a.at < m ? a.at : m), activities[0].at);
  let week = weekStartMonday(new Date(first));
  let count = 0;
  while (week <= now) {
    if (weeklyChallenge(activities, week).complete) count += 1;
    week = addDays(week, 7);
  }
  return count;
}
