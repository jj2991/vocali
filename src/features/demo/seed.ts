/**
 * Dados de demonstração (fictícios). Estado de partida: um conjunto na estante com 8 palavras já
 * aprendidas há alguns dias (2 vencidas hoje), algumas anotações na Caixa e um pouco de histórico,
 * para que Jornada, Hoje, Progresso e Lumi tenham o que mostrar desde a primeira abertura.
 */
import { getSet } from '../../content/catalog';
import { addDays } from '../../domain/dates';
import { createNote } from '../../domain/inbox';
import { schedule } from '../../domain/srs';
import type { Activity, UserData } from '../../domain/types';
import { emptyUserData } from '../../storage/userData';

function at(now: Date, daysAgo: number, hour: number): Date {
  const d = addDays(now, -daysAgo);
  d.setHours(hour, 0, 0, 0);
  return d;
}

export function buildDemoData(now: Date): UserData {
  const data = emptyUserData(at(now, 6, 9));
  data.shelf = ['viagem-a2', 'restaurante-a2'];
  const set = getSet('viagem-a2')!;
  const learnedAt = at(now, 3, 19);
  const activities: Activity[] = [];

  // 8 palavras aprendidas há 3 dias (sessão de aprender).
  set.words.slice(0, 8).forEach((w) => {
    data.words[w.id] = schedule({ repetitions: 0, intervalDays: 0, ease: 2.5, dueAt: learnedAt.toISOString(), lapses: 0 }, 'bom', learnedAt);
  });
  activities.push({ id: 'demo-a1', type: 'vocab_learn', at: learnedAt.toISOString(), minutes: 8, meta: { setId: 'viagem-a2', learned: 8, correct: 7, total: 8 } });
  // Simula uma revisão já feita: só duas palavras vencidas hoje; as outras voltam amanhã.
  set.words.slice(0, 8).forEach((w) => {
    data.words[w.id] = { ...data.words[w.id], dueAt: addDays(now, 1).toISOString() };
  });
  data.words[set.words[1].id].dueAt = addDays(now, -1).toISOString();
  data.words[set.words[4].id].dueAt = addDays(now, -1).toISOString();

  // Anotações na Caixa.
  const notes = [
    { type: 'correcao' as const, front: '"I have went" → "I have gone"', back: 'o particípio de "go" é "gone"', d: 5 },
    { type: 'expressao' as const, front: 'to be worth it', back: 'valer a pena', d: 4 },
    { type: 'duvida' as const, front: 'quando usar "since" e quando usar "for"?', back: 'since é data; for é duração', d: 2 },
    { type: 'vocabulario' as const, front: 'commute', back: 'trajeto casa/trabalho', d: 2 },
  ];
  data.notes = notes.map((n, i) => {
    const created = at(now, n.d, 20);
    activities.push({ id: `demo-n${i}`, type: 'note_added', at: created.toISOString(), minutes: 1 });
    return createNote({ type: n.type, front: n.front, back: n.back }, `demo-note-${i + 1}`, created, 'demo');
  });

  activities.push({ id: 'demo-a2', type: 'game', at: at(now, 2, 21).toISOString(), minutes: 2, meta: { mode: 'partida', score: 7 } });
  activities.push({ id: 'demo-a3', type: 'timer', at: at(now, 1, 20).toISOString(), minutes: 15 });

  data.activities = activities.sort((a, b) => a.at.localeCompare(b.at));
  return data;
}
