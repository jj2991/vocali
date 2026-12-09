/**
 * Conquistas. As 14 conquistas e seus critérios espelham a referência (CONFIRMADO), com nomes próprios. Os critérios de
 * "De volta à trilha" (voltar após 7+ dias), "Luz da madrugada" (estudar das 22h às 4h) e a conquista
 * secreta ("Madrugador": estudar antes das 6h) são HIPÓTESES.
 */
import { addDays, dayKey } from './dates';
import { longestStreak } from './progress';
import type { Activity } from './types';
import { balancedDays } from './xp';

export interface AchievementInput {
  activities: Activity[];
  missionsDone: number;
  closedDays: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  secret?: boolean;
  goal?: number;
  value: (i: AchievementInput) => number;
}

const tasks = (i: AchievementInput) => i.missionsDone + i.activities.filter((a) => a.type === 'routine_block').length;
const count = (type: Activity['type']) => (i: AchievementInput) => i.activities.filter((a) => a.type === type).length;
const hourOf = (a: Activity) => new Date(a.at).getHours();

function cameBack(i: AchievementInput): number {
  const days = [...new Set(i.activities.map((a) => dayKey(a.at)))].sort();
  for (let k = 1; k < days.length; k++) {
    if (dayKey(addDays(new Date(`${days[k - 1]}T12:00:00`), 7)) <= days[k]) return 1;
  }
  return 0;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'primeiro-mergulho', name: 'Primeira faísca', description: 'Sua primeira tarefa concluída', value: tasks, goal: 1 },
  { id: 'primeira-onda', name: 'Lição de casa', description: 'Seu primeiro exercício entregue', value: count('exercise'), goal: 1 },
  { id: 'dia-redondo', name: 'Dia completo', description: 'Um dia 100% fechado', value: (i) => i.closedDays, goal: 1 },
  { id: 'duas-mares', name: 'Ouvir e falar', description: 'Absorveu e produziu no mesmo dia', value: (i) => balancedDays(i.activities).length, goal: 1 },
  { id: 'primeira-partida', name: 'Primeiro jogo', description: 'Sua primeira partida dos jogos do dia', value: count('game'), goal: 1 },
  { id: 'semana', name: 'Sete noites acesa', description: 'Sete dias seguidos de estudo', value: (i) => longestStreak(i.activities), goal: 7 },
  { id: 'mes', name: 'Um mês de luz', description: 'Trinta dias seguidos', value: (i) => longestStreak(i.activities), goal: 30 },
  { id: 'cem-dias', name: 'Cem dias de luz', description: 'Cem dias seguidos', value: (i) => longestStreak(i.activities), goal: 100 },
  { id: 'dez-bracadas', name: 'Dez passos', description: 'Dez tarefas concluídas', value: tasks, goal: 10 },
  { id: 'cem-bracadas', name: 'Cem passos', description: 'Cem tarefas concluídas', value: tasks, goal: 100 },
  { id: 'equilibrista', name: 'Na medida', description: 'Sete dias equilibrados', value: (i) => balancedDays(i.activities).length, goal: 7 },
  { id: 'que-bom-te-ver', name: 'De volta à trilha', description: 'Voltou a estudar depois de uma pausa', value: cameBack, goal: 1 },
  { id: 'madrugador', name: 'Madrugador', description: 'Estudou antes das 6h', secret: true, value: (i) => i.activities.filter((a) => hourOf(a) < 6 && hourOf(a) >= 4).length, goal: 1 },
  { id: 'coruja', name: 'Luz da madrugada', description: 'Estudou tarde da noite', value: (i) => i.activities.filter((a) => hourOf(a) >= 22 || hourOf(a) < 4).length, goal: 1 },
];

export function evaluateAchievements(input: AchievementInput) {
  return ACHIEVEMENTS.map((a) => {
    const v = a.value(input);
    const goal = a.goal ?? 1;
    return { ...a, current: Math.min(v, goal), goal, unlocked: v >= goal };
  });
}
