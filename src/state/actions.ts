/**
 * Ações puras sobre os dados do usuário: (dados, argumentos, agora) → novos dados.
 * O AppProvider só grava e publica o resultado. Isso deixa as regras testáveis sem telas.
 */
import { findWord, getSet } from '../content/catalog';
import { PEERS } from '../content/community';
import { dayKey } from '../domain/dates';
import { createNote, findNoteDuplicate, validateNote, type NoteDraft } from '../domain/inbox';
import { scheduleRoutine } from '../domain/routine';
import { schedule } from '../domain/srs';
import { newSrsState } from '../domain/srs';
import type {
  Activity,
  ActivityType,
  ChatMessage,
  CommunityProfile,
  ConversationRecord,
  Exercise,
  ExerciseItem,
  Note,
  NoteSource,
  NotebookPage,
  Routine,
  UserData,
  UserSettings,
} from '../domain/types';
import { newId } from '../lib/id';

export type Result<T = void> = { next: UserData; value: T } | { error: string };

const ok = <T,>(next: UserData, value: T): Result<T> => ({ next, value });

function activity(type: ActivityType, now: Date, minutes: number, meta?: Activity['meta']): Activity {
  return { id: newId('a'), type, at: now.toISOString(), minutes, meta };
}
const withActivity = (d: UserData, a: Activity): UserData => ({ ...d, activities: [...d.activities, a] });

/* ---------- Estante de conjuntos ---------- */
export function addToShelf(d: UserData, setId: string): Result {
  if (!getSet(setId)) return { error: 'Conjunto não encontrado.' };
  if (d.shelf.includes(setId)) return ok(d, undefined);
  return ok({ ...d, shelf: [...d.shelf, setId] }, undefined);
}

/** Tirar da estante mantém o histórico das palavras (só some da estante). */
export function removeFromShelf(d: UserData, setId: string): Result {
  return ok({ ...d, shelf: d.shelf.filter((s) => s !== setId) }, undefined);
}

/* ---------- Sessões de vocabulário ---------- */
export function answerWord(d: UserData, wordId: string, correct: boolean, now: Date): Result {
  if (!findWord(wordId)) return { error: 'Palavra não encontrada.' };
  const cur = d.words[wordId] ?? newSrsState(now);
  return ok({ ...d, words: { ...d.words, [wordId]: schedule(cur, correct ? 'bom' : 'errei', now) } }, undefined);
}

export function finishVocabSession(
  d: UserData,
  s: { sessionId: string; kind: 'learn' | 'review'; setId?: string; learned: number; correct: number; total: number; minutes: number; setDone?: boolean },
  now: Date,
): Result {
  if (d.activities.some((a) => a.meta?.sessionId === s.sessionId)) return ok(d, undefined);
  const a = activity(s.kind === 'learn' ? 'vocab_learn' : 'vocab_review', now, s.minutes, {
    sessionId: s.sessionId,
    setId: s.setId ?? '',
    learned: s.learned,
    correct: s.correct,
    total: s.total,
    setDone: !!s.setDone,
  });
  return ok(withActivity(d, a), undefined);
}

/* ---------- Caixa de Descobertas ---------- */
export function addNote(d: UserData, draft: NoteDraft, now: Date, source: NoteSource = 'manual'): Result<Note> {
  const dup = findNoteDuplicate(draft, d.notes);
  if (dup && source !== 'manual') return ok(d, dup); // "Guardar na Caixa" repetido não duplica
  const err = validateNote(draft, d.notes);
  if (err) return { error: err };
  const note = createNote(draft, newId('n'), now, source);
  return ok(withActivity({ ...d, notes: [note, ...d.notes] }, activity('note_added', now, 1, { noteId: note.id })), note);
}

export function editNote(d: UserData, id: string, draft: NoteDraft, now: Date): Result<Note> {
  const n = d.notes.find((x) => x.id === id);
  if (!n) return { error: 'Anotação não encontrada.' };
  const err = validateNote(draft, d.notes, id);
  if (err) return { error: err };
  const edited = { ...n, type: draft.type, front: draft.front.trim(), back: draft.back?.trim() || undefined, updatedAt: now.toISOString() };
  return ok({ ...d, notes: d.notes.map((x) => (x.id === id ? edited : x)) }, edited);
}

export function archiveNote(d: UserData, id: string, archived: boolean): Result {
  return ok({ ...d, notes: d.notes.map((n) => (n.id === id ? { ...n, archived } : n)) }, undefined);
}

export function deleteNote(d: UserData, id: string): Result<Note> {
  const n = d.notes.find((x) => x.id === id);
  if (!n) return { error: 'Anotação já removida.' };
  return ok({ ...d, notes: d.notes.filter((x) => x.id !== id) }, n);
}

export function reviewNote(d: UserData, id: string, remembered: boolean, now: Date): Result {
  const n = d.notes.find((x) => x.id === id);
  if (!n) return { error: 'Anotação não encontrada.' };
  const updated = { ...n, srs: schedule(n.srs, remembered ? 'bom' : 'errei', now) };
  return ok(
    withActivity({ ...d, notes: d.notes.map((x) => (x.id === id ? updated : x)) }, activity('note_reviewed', now, 1, { noteId: id, remembered })),
    undefined,
  );
}

/* ---------- Jogos ---------- */
export function finishGame(d: UserData, g: { gameId: string; mode: string; score: number; rounds: number; mistakes: string[]; seconds: number }, now: Date): Result<number> {
  if (d.activities.some((a) => a.meta?.gameId === g.gameId)) return ok(d, 0);
  let next = withActivity(d, activity('game', now, Math.max(1, Math.round(g.seconds / 60)), { gameId: g.gameId, mode: g.mode, score: g.score, rounds: g.rounds }));
  let added = 0;
  for (const wordId of g.mistakes) {
    const w = findWord(wordId)?.word;
    if (!w) continue;
    const r = addNote(next, { type: w.pos === 'expressão' ? 'expressao' : 'vocabulario', front: w.term, back: w.translation }, now, 'jogo');
    if ('next' in r && r.next !== next) {
      next = r.next;
      added += 1;
    }
  }
  return ok(next, added);
}

/* ---------- Leituras ---------- */
export function startReading(d: UserData, readingId: string, now: Date): Result<string> {
  const id = newId('rd');
  return ok({ ...d, readings: [{ id, readingId, createdAt: now.toISOString() }, ...d.readings] }, id);
}

export function answerReading(d: UserData, recordId: string, correct: number, total: number, now: Date): Result {
  const r = d.readings.find((x) => x.id === recordId);
  if (!r) return { error: 'Leitura não encontrada.' };
  if (r.answeredAt) return ok(d, undefined);
  const updated = { ...r, answeredAt: now.toISOString(), correct, total };
  return ok(
    withActivity({ ...d, readings: d.readings.map((x) => (x.id === recordId ? updated : x)) }, activity('reading', now, 8, { readingId: r.readingId, correct, total })),
    undefined,
  );
}

/* ---------- Conversa com IA ---------- */
export function startConversation(d: UserData, scenarioId: string, tone: ConversationRecord['tone'], firstLine: string, now: Date): Result<string> {
  const id = newId('cv');
  const rec: ConversationRecord = { id, scenarioId, tone, startedAt: now.toISOString(), turns: [{ id: newId('m'), from: 'them', text: firstLine, at: now.toISOString() }] };
  return ok({ ...d, conversations: [rec, ...d.conversations] }, id);
}

export function addConversationTurn(d: UserData, id: string, text: string, reply: string | null, now: Date): Result {
  const c = d.conversations.find((x) => x.id === id);
  if (!c) return { error: 'Conversa não encontrada.' };
  if (c.finishedAt) return { error: 'Esta conversa já terminou.' };
  if (!text.trim()) return { error: 'Escreva sua resposta.' };
  const turns: ChatMessage[] = [...c.turns, { id: newId('m'), from: 'me', text: text.trim(), at: now.toISOString() }];
  if (reply) turns.push({ id: newId('m'), from: 'them', text: reply, at: now.toISOString() });
  return ok({ ...d, conversations: d.conversations.map((x) => (x.id === id ? { ...x, turns } : x)) }, undefined);
}

export function finishConversation(d: UserData, id: string, now: Date): Result {
  const c = d.conversations.find((x) => x.id === id);
  if (!c) return { error: 'Conversa não encontrada.' };
  if (c.finishedAt) return ok(d, undefined);
  const mine = c.turns.filter((t) => t.from === 'me').length;
  const minutes = Math.max(1, Math.round((now.getTime() - new Date(c.startedAt).getTime()) / 60000));
  const next = { ...d, conversations: d.conversations.map((x) => (x.id === id ? { ...x, finishedAt: now.toISOString() } : x)) };
  return ok(withActivity(next, activity('conversation', now, Math.min(minutes, 30), { conversationId: id, turns: mine })), undefined);
}

/* ---------- Comunidade ---------- */
export function sendMessage(d: UserData, peerId: string, text: string, now: Date): Result {
  const peer = PEERS.find((p) => p.id === peerId);
  if (!peer) return { error: 'Aluno não encontrado.' };
  if (!text.trim()) return { error: 'Escreva uma mensagem.' };
  const thread = d.chats.find((c) => c.peerId === peerId) ?? { peerId, messages: [] };
  const msgs: ChatMessage[] = [...thread.messages, { id: newId('m'), from: 'me', text: text.trim(), at: now.toISOString() }];
  if (!thread.messages.some((m) => m.from === 'them')) msgs.push({ id: newId('m'), from: 'them', text: peer.autoReply, at: new Date(now.getTime() + 1000).toISOString() });
  const chats = [{ peerId, messages: msgs }, ...d.chats.filter((c) => c.peerId !== peerId)];
  return ok(withActivity({ ...d, chats }, activity('message', now, 2, { peerId })), undefined);
}

export function updateCommunityProfile(d: UserData, p: Partial<CommunityProfile>): Result {
  return ok({ ...d, community: { ...d.community, ...p } }, undefined);
}

/* ---------- Exercícios ---------- */
export function createExercise(d: UserData, items: ExerciseItem[], now: Date): Result<string> {
  if (!items.length) return { error: 'Anote algo na Caixa de Descobertas para gerar o primeiro exercício.' };
  const ex: Exercise = { id: newId('ex'), createdAt: now.toISOString(), items };
  return ok({ ...d, exercises: [ex, ...d.exercises] }, ex.id);
}

export function saveExerciseAnswer(d: UserData, id: string, index: number, answer: string): Result {
  const ex = d.exercises.find((e) => e.id === id);
  if (!ex) return { error: 'Exercício não encontrado.' };
  if (ex.deliveredAt) return { error: 'Exercício já entregue.' };
  const items = ex.items.map((it, i) => (i === index ? { ...it, answer } : it));
  return ok({ ...d, exercises: d.exercises.map((e) => (e.id === id ? { ...e, items } : e)) }, undefined);
}

export function deliverExercise(d: UserData, id: string, now: Date): Result {
  const ex = d.exercises.find((e) => e.id === id);
  if (!ex) return { error: 'Exercício não encontrado.' };
  if (ex.deliveredAt) return ok(d, undefined);
  if (ex.items.some((it) => !it.answer?.trim())) return { error: 'Responda todos os itens antes de entregar.' };
  const next = { ...d, exercises: d.exercises.map((e) => (e.id === id ? { ...e, deliveredAt: now.toISOString() } : e)) };
  return ok(withActivity(next, activity('exercise', now, 10, { exerciseId: id, items: ex.items.length })), undefined);
}

/* ---------- Rotina, plano e jornada ---------- */
export function completeBlock(d: UserData, blockId: string, category: 'input' | 'producao', minutes: number, now: Date): Result {
  const day = dayKey(now);
  const already = d.activities.some((a) => a.type === 'routine_block' && a.meta?.blockId === blockId && dayKey(a.at) === day);
  if (already) return ok(d, undefined);
  return ok(withActivity(d, activity('routine_block', now, minutes, { blockId, category })), undefined);
}

export function saveRoutine(d: UserData, routine: Routine, now: Date): Result {
  if (routine.length !== 7) return { error: 'A rotina precisa ter 7 dias.' };
  return ok({ ...d, routine: scheduleRoutine(d.routine, routine, now) }, undefined);
}

export function setCycleTheme(d: UserData, phase: number, cycle: number, setId: string): Result {
  if (!getSet(setId)) return { error: 'Conjunto não encontrado.' };
  const shelf = d.shelf.includes(setId) ? d.shelf : [...d.shelf, setId];
  return ok({ ...d, shelf, settings: { ...d.settings, cycleThemes: { ...d.settings.cycleThemes, [`${phase}-${cycle}`]: setId } } }, undefined);
}

export function recordTimer(d: UserData, minutes: number, now: Date): Result {
  if (minutes <= 0) return { error: 'Tempo inválido.' };
  return ok(withActivity(d, activity('timer', now, minutes)), undefined);
}

/* ---------- Caderno ---------- */
export function saveNotebookPage(d: UserData, page: Partial<NotebookPage> & { title: string; body: string; subject: string }, now: Date): Result<string> {
  if (!page.title.trim()) return { error: 'Dê um título à página.' };
  if (page.id) {
    const exists = d.notebook.some((p) => p.id === page.id);
    if (!exists) return { error: 'Página não encontrada.' };
    return ok({ ...d, notebook: d.notebook.map((p) => (p.id === page.id ? { ...p, ...page, title: page.title.trim(), updatedAt: now.toISOString() } : p)) }, page.id);
  }
  const p: NotebookPage = { id: newId('pg'), title: page.title.trim(), subject: page.subject.trim() || 'Geral', body: page.body, createdAt: now.toISOString(), updatedAt: now.toISOString() };
  return ok({ ...d, notebook: [p, ...d.notebook] }, p.id);
}

export function deleteNotebookPage(d: UserData, id: string): Result {
  return ok({ ...d, notebook: d.notebook.filter((p) => p.id !== id) }, undefined);
}

/* ---------- Preferências ---------- */
export function updateSettings(d: UserData, patch: Partial<UserSettings>): Result {
  return ok({ ...d, settings: { ...d.settings, ...patch } }, undefined);
}

export function markAchievementsSeen(d: UserData, ids: string[]): Result {
  const seen = [...new Set([...d.seenAchievements, ...ids])];
  if (seen.length === d.seenAchievements.length) return ok(d, undefined);
  return ok({ ...d, seenAchievements: seen }, undefined);
}
