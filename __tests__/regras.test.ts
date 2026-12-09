import { getSet, SETS } from '@/content/catalog';
import { evaluateAchievements } from '@/domain/achievements';
import { correct } from '@/domain/conversation';
import { addDays, dayKey } from '@/domain/dates';
import { snapshot } from '@/domain/derive';
import { buildExercise, itemFor } from '@/domain/exercises';
import { answerRound, finalScore, makeRounds, startGame } from '@/domain/games';
import { filterNotes, notesDue, validateNote } from '@/domain/inbox';
import { computeJourney, pearls, weeklyChallenge } from '@/domain/journey';
import { closedDays, todayPlan } from '@/domain/plan';
import { longestStreak, periodStats, streak } from '@/domain/progress';
import { blocksOn, defaultRoutine, scheduleRoutine } from '@/domain/routine';
import { newSrsState, schedule, stageOf } from '@/domain/srs';
import type { Activity } from '@/domain/types';
import { choicesFor, dailyCard, learnQueue, reviewQueue } from '@/domain/vocab';
import { GOALS, XP_RULES, xpLedger } from '@/domain/xp';
import { buildDemoData } from '@/features/demo/seed';
import * as A from '@/state/actions';
import { emptyUserData } from '@/storage/userData';

// Sexta-feira, 4 de dezembro de 2026, 10h (horário local).
const NOW = new Date('2026-12-04T10:00:00');
let seq = 0;
const act = (type: Activity['type'], at: Date, meta?: Activity['meta'], minutes = 5): Activity => ({ id: `t${++seq}`, type, at: at.toISOString(), minutes, meta });
const h = (d: Date, hour: number) => {
  const x = new Date(d);
  x.setHours(hour, 0, 0, 0);
  return x;
};
const unwrap = <T,>(r: A.Result<T>) => {
  if ('error' in r) throw new Error(r.error);
  return r;
};

describe('repetição espaçada e estágios', () => {
  test('nova → aprendendo → dominada; erro volta em 10 minutos', () => {
    let s = newSrsState(NOW);
    expect(stageOf(s)).toBe('nova');
    s = schedule(s, 'bom', NOW);
    expect(stageOf(s)).toBe('aprendendo');
    let t = NOW;
    for (let k = 0; k < 6; k++) {
      s = schedule(s, 'facil', t);
      t = new Date(s.dueAt);
    }
    expect(stageOf(s)).toBe('dominada');
    const wrong = schedule(s, 'errei', t);
    expect(new Date(wrong.dueAt).getTime() - t.getTime()).toBe(10 * 60_000);
  });
});

describe('vocabulário por conjuntos', () => {
  const set = getSet('viagem-a2')!;

  test('aprender: 10 palavras novas por sessão, na ordem do conjunto', () => {
    expect(learnQueue(set, {}).map((w) => w.id)).toEqual(set.words.slice(0, 10).map((w) => w.id));
    const words = { [set.words[0].id]: schedule(newSrsState(NOW), 'bom', NOW) };
    expect(learnQueue(set, words)[0].id).toBe(set.words[1].id);
  });

  test('revisar: só vencidas, mais atrasadas primeiro', () => {
    const words = {
      [set.words[0].id]: { ...schedule(newSrsState(NOW), 'bom', NOW), dueAt: addDays(NOW, -2).toISOString() },
      [set.words[1].id]: { ...schedule(newSrsState(NOW), 'bom', NOW), dueAt: addDays(NOW, -5).toISOString() },
      [set.words[2].id]: schedule(newSrsState(NOW), 'bom', NOW),
    };
    expect(reviewQueue([set], words, NOW).map((w) => w.id)).toEqual([set.words[1].id, set.words[0].id]);
  });

  test('card do dia: estante vazia, revisar, aprender, concluído', () => {
    expect(dailyCard([], {}, NOW).kind).toBe('vazio');
    expect(dailyCard(['viagem-a2'], {}, NOW)).toMatchObject({ kind: 'aprender', setId: 'viagem-a2', remaining: 12 });
    const demo = buildDemoData(NOW);
    expect(dailyCard(demo.shelf, demo.words, NOW)).toMatchObject({ kind: 'revisar', due: 2 });
    const all = Object.fromEntries(set.words.map((w) => [w.id, schedule(newSrsState(NOW), 'bom', NOW)]));
    expect(dailyCard(['viagem-a2'], all, NOW).kind).toBe('concluido');
  });

  test('4 opções distintas com a correta', () => {
    for (const w of SETS[1].words) {
      const c = choicesFor(w, 3);
      expect(c).toHaveLength(4);
      expect(new Set(c).size).toBe(4);
      expect(c).toContain(w.translation);
    }
  });
});

describe('Caixa de Descobertas', () => {
  test('valida campo principal e duplicidade por tipo', () => {
    expect(validateNote({ type: 'correcao', front: '  ' }, [])).toMatch(/O que você disse/);
    const d = unwrap(A.addNote(emptyUserData(NOW), { type: 'vocabulario', front: 'Commute', back: 'trajeto' }, NOW)).next;
    expect(validateNote({ type: 'vocabulario', front: 'commute ' }, d.notes)).toMatch(/já está/);
    expect(validateNote({ type: 'expressao', front: 'commute' }, d.notes)).toBeNull();
  });

  test('"Guardar na Caixa" repetido não duplica; anotar gera +3 XP', () => {
    let d = emptyUserData(NOW);
    d = unwrap(A.addNote(d, { type: 'vocabulario', front: 'suitcase', back: 'mala' }, NOW, 'vocabulario')).next;
    const again = unwrap(A.addNote(d, { type: 'vocabulario', front: 'suitcase', back: 'mala' }, NOW, 'vocabulario'));
    expect(again.next).toBe(d);
    expect(d.notes).toHaveLength(1);
    expect(snapshot(d, NOW).xp).toBe(XP_RULES.start + XP_RULES.noteAdded);
  });

  test('acervo x arquivados, filtro por tipo e revisão', () => {
    const demo = buildDemoData(NOW);
    const d = unwrap(A.archiveNote(demo, demo.notes[0].id, true)).next;
    expect(filterNotes(d.notes, 'acervo', 'todos')).toHaveLength(3);
    expect(filterNotes(d.notes, 'arquivados', 'todos')).toHaveLength(1);
    expect(filterNotes(d.notes, 'acervo', 'duvida')).toHaveLength(1);
    expect(notesDue(d.notes, NOW)).toHaveLength(3);
    const r = unwrap(A.reviewNote(d, d.notes[1].id, true, NOW)).next;
    expect(notesDue(r.notes, NOW)).toHaveLength(2);
    expect(r.activities.at(-1)?.type).toBe('note_reviewed');
  });
});

describe('XP e metas (valores confirmados na referência)', () => {
  test('cada atividade vale o confirmado; bônus da meta não conta para a meta', () => {
    const acts = [
      act('vocab_learn', h(NOW, 9)),
      act('game', h(NOW, 9)),
      act('exercise', h(NOW, 9)),
      act('note_added', h(NOW, 9)),
      act('note_reviewed', h(NOW, 9)),
    ];
    const ledger = xpLedger(acts, { createdAt: addDays(NOW, -3).toISOString(), missionDoneAt: [], closedDays: new Set(), goal: 'regular' });
    const amounts = ledger.map((e) => e.amount);
    expect(amounts).toEqual(expect.arrayContaining([40, 10, 10, 25, 3, 3]));
    // exercício (produção) + vocabulário (input) no mesmo dia = dia equilibrado.
    expect(ledger.some((e) => e.amount === XP_RULES.balancedDay)).toBe(true);
    // 51 de estudo + 30 do dia equilibrado >= 40: bônus de meta.
    expect(ledger.filter((e) => e.reason === 'Meta do dia batida')).toHaveLength(1);
  });

  test('metas Leve/Regular/Firme', () => {
    expect([GOALS.leve.xp, GOALS.regular.xp, GOALS.firme.xp]).toEqual([20, 40, 80]);
  });

  test('estágio do mascote: 2º estágio aos 500 XP', () => {
    const d = emptyUserData(NOW);
    expect(snapshot(d, NOW).stage).toMatchObject({ index: 0, toNext: 460 });
  });
});

describe('Jornada', () => {
  test('missões em sequência; aprender 10 soma sessões; conversa precisa de 5 turnos', () => {
    const acts = [
      act('game', h(addDays(NOW, -3), 8)), // antes da missão de jogar: não conta para ela
      act('vocab_learn', h(addDays(NOW, -2), 9), { setId: 'viagem-a2', learned: 6 }),
      act('vocab_learn', h(addDays(NOW, -2), 10), { setId: 'restaurante-a2', learned: 10 }), // outro tema
      act('vocab_learn', h(addDays(NOW, -1), 9), { setId: 'viagem-a2', learned: 4 }),
      act('vocab_review', h(addDays(NOW, -1), 10)),
      act('game', h(addDays(NOW, -1), 11)),
      act('reading', h(addDays(NOW, -1), 12)),
      act('conversation', h(NOW, 8), { turns: 3 }),
    ];
    const j = computeJourney(acts, { level: 'A2', cycleThemes: {} });
    expect(j.done).toBe(4);
    expect(j.current).toMatchObject({ kind: 'conversation5', phase: 0, cycle: 0 });
    const j2 = computeJourney([...acts, act('conversation', h(NOW, 9), { turns: 5 })], { level: 'A2', cycleThemes: {} });
    expect(j2.current?.kind).toBe('message');
  });

  test('progresso parcial de "Aprender 10" e tema trocado do ciclo', () => {
    const demo = buildDemoData(NOW);
    const j = computeJourney(demo.activities, demo.settings);
    expect(j.current).toMatchObject({ kind: 'learn10', progress: 8, goal: 10, setId: 'viagem-a2' });
    const j2 = computeJourney(demo.activities, { level: 'A2', cycleThemes: { '0-0': 'casa-a2' } });
    expect(j2.current).toMatchObject({ setId: 'casa-a2', progress: 0 });
  });

  test('missões especiais da fase 1: sobreviver 5 e cronometrado 8', () => {
    const base: Activity[] = [
      act('vocab_learn', h(addDays(NOW, -1), 9), { setId: 'viagem-a2', learned: 10 }),
      act('vocab_review', h(addDays(NOW, -1), 9)),
      act('game', h(addDays(NOW, -1), 9)),
      act('reading', h(addDays(NOW, -1), 9)),
      act('conversation', h(addDays(NOW, -1), 9), { turns: 5 }),
      act('message', h(addDays(NOW, -1), 9)),
      act('game', h(NOW, 9), { mode: 'sobrevivencia', score: 4 }),
    ];
    expect(computeJourney(base, { level: 'A2', cycleThemes: {} }).current?.kind).toBe('survive5');
    const j = computeJourney([...base, act('game', h(NOW, 9), { mode: 'sobrevivencia', score: 5 })], { level: 'A2', cycleThemes: {} });
    expect(j.current?.kind).toBe('review');
  });

  test('desafio da semana (seg–dom) e pérolas', () => {
    const mon = new Date('2026-11-30T10:00:00');
    const acts = [
      act('reading', h(mon, 9)), act('conversation', h(mon, 10), { turns: 5 }),
      act('reading', h(addDays(mon, 1), 9)), act('exercise', h(addDays(mon, 1), 10)),
      act('game', h(addDays(mon, 2), 9)), act('game', h(addDays(mon, 2), 10)), act('game', h(addDays(mon, 2), 11)),
      act('conversation', h(addDays(mon, 3), 10), { turns: 6 }),
    ];
    const c = weeklyChallenge(acts, NOW);
    expect(c).toMatchObject({ from: '2026-11-30', to: '2026-12-06', done: 3, complete: true });
    expect(pearls(acts, NOW)).toBe(1);
    expect(weeklyChallenge(acts.slice(0, 4), NOW).done).toBe(1);
  });
});

describe('Meu plano e rotina', () => {
  test('rotina padrão confirmada: Seg–Sex, 30 min, descanso no fim de semana', () => {
    const r = defaultRoutine();
    expect(r.map((d) => d.map((b) => b.kind).join())).toEqual(['', 'Listening', 'Speaking', 'Reading', 'Writing', 'Watch', '']);
  });

  test('hoje: missão + blocos; dia fecha com tudo feito', () => {
    const d = buildDemoData(NOW);
    const j = computeJourney(d.activities, d.settings);
    let p = todayPlan(d.activities, d.routine, j, NOW);
    expect(p).toMatchObject({ total: 2, completed: 0, minutesLeft: 38, closed: false });
    expect(p.blocks[0].block.kind).toBe('Watch');
    const acts = [
      ...d.activities,
      act('routine_block', h(NOW, 9), { blockId: 'b-sex', category: 'input' }),
      act('vocab_learn', h(NOW, 9), { setId: 'viagem-a2', learned: 2 }),
    ];
    const j2 = computeJourney(acts, d.settings);
    p = todayPlan(acts, d.routine, j2, NOW);
    expect(p.closed).toBe(true);
    expect(closedDays(acts, d.routine, j2).has(dayKey(NOW))).toBe(true);
  });

  test('mudança de rotina vale a partir de amanhã', () => {
    const state = { current: defaultRoutine() };
    const next = defaultRoutine();
    next[5] = [];
    const s = scheduleRoutine(state, next, NOW);
    expect(blocksOn(s, NOW)).toHaveLength(1);
    expect(blocksOn(s, addDays(NOW, 7))).toHaveLength(0);
  });
});

describe('Progresso e conquistas', () => {
  test('sequência, recorde, tempo e equilíbrio do período', () => {
    const acts = [
      act('reading', h(addDays(NOW, -1), 9), {}, 8),
      act('conversation', h(addDays(NOW, -1), 10), { turns: 5 }, 2),
      act('game', h(addDays(NOW, -2), 9), {}, 3),
      act('game', h(addDays(NOW, -10), 9), {}, 3),
      act('game', h(addDays(NOW, -11), 9), {}, 3),
      act('game', h(addDays(NOW, -12), 9), {}, 3),
    ];
    expect(streak(acts, NOW)).toBe(2);
    expect(longestStreak(acts)).toBe(3);
    const w = periodStats(acts, 'semana', NOW);
    expect(w).toMatchObject({ minutes: 13, days: 2, input: 11, producao: 2 });
  });

  test('conquistas: primeira partida, coruja e "que bom te ver"', () => {
    const acts = [act('game', h(addDays(NOW, -10), 23)), act('reading', h(NOW, 9))];
    const a = evaluateAchievements({ activities: acts, missionsDone: 0, closedDays: 0 });
    const byId = Object.fromEntries(a.map((x) => [x.id, x.unlocked]));
    expect(byId).toMatchObject({ 'primeira-partida': true, coruja: true, 'que-bom-te-ver': true, 'primeiro-mergulho': false });
    expect(a).toHaveLength(14);
  });
});

describe('Jogos, exercícios e correção', () => {
  test('sobrevivência termina na 3ª vida perdida e conta rodadas sobrevividas', () => {
    const set = getSet('viagem-a2')!;
    const rounds = makeRounds(set.words, 20, 1);
    let s = startGame('sobrevivencia');
    for (let i = 0; i < 6; i++) s = answerRound(s, rounds[i], rounds[i].word.translation, 20);
    for (let i = 6; i < 9; i++) s = answerRound(s, rounds[i], 'errado', 20);
    expect(s.over).toBe(true);
    expect(finalScore(s)).toBe(8);
    expect(s.mistakes).toHaveLength(3);
  });

  test('erros da partida viram anotações na Caixa, sem duplicar', () => {
    const d = emptyUserData(NOW);
    const r = unwrap(A.finishGame(d, { gameId: 'g1', mode: 'partida', score: 8, rounds: 10, mistakes: ['viagem-a2-1', 'viagem-a2-9'], seconds: 90 }, NOW));
    expect(r.value).toBe(2);
    expect(r.next.notes.map((n) => [n.type, n.front])).toEqual([['expressao', 'to miss a flight'], ['vocabulario', 'suitcase']]);
    const again = unwrap(A.finishGame(r.next, { gameId: 'g1', mode: 'partida', score: 8, rounds: 10, mistakes: ['viagem-a2-1'], seconds: 90 }, NOW));
    expect(again.next).toBe(r.next);
  });

  test('exercício a partir da Caixa: correção vira "corrija a frase"', () => {
    const demo = buildDemoData(NOW);
    expect(itemFor(demo.notes[0])).toMatchObject({ prompt: 'Corrija a frase: "I have went"', expected: 'I have gone' });
    expect(buildExercise(demo.notes, [], 1)).toHaveLength(4);
  });

  test('entregar exercício exige todas as respostas e vale +25 XP', () => {
    const demo = buildDemoData(NOW);
    let d = unwrap(A.createExercise(demo, buildExercise(demo.notes, [], 1), NOW)).next;
    const id = d.exercises[0].id;
    expect('error' in A.deliverExercise(d, id, NOW)).toBe(true);
    d.exercises[0].items.forEach((_, i) => {
      d = unwrap(A.saveExerciseAnswer(d, id, i, 'resposta')).next;
    });
    const before = snapshot(d, NOW).xp;
    d = unwrap(A.deliverExercise(d, id, NOW)).next;
    expect(snapshot(d, NOW).xp - before).toBeGreaterThanOrEqual(25);
  });

  test('correção simples do modo demonstração', () => {
    expect(correct('i have went to the beach')).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ fixed: 'I' }),
        expect.objectContaining({ original: 'have went', fixed: 'have gone' }),
      ]),
    );
    expect(correct('She has two cats.')).toEqual([]);
  });
});

describe('ações: idempotência', () => {
  test('sessão de vocabulário e bloco da rotina não contam duas vezes', () => {
    let d = emptyUserData(NOW);
    const s = { sessionId: 's1', kind: 'learn' as const, setId: 'viagem-a2', learned: 10, correct: 9, total: 10, minutes: 8 };
    d = unwrap(A.finishVocabSession(d, s, NOW)).next;
    expect(unwrap(A.finishVocabSession(d, s, NOW)).next).toBe(d);
    d = unwrap(A.completeBlock(d, 'b-sex', 'input', 30, NOW)).next;
    expect(unwrap(A.completeBlock(d, 'b-sex', 'input', 30, NOW)).next).toBe(d);
  });
});
