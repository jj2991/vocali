/**
 * Vocabulário por conjuntos (tema + nível), como na referência.
 * Confirmado: estante de conjuntos, "Aprender 10", "Ver as palavras", estágios nova/aprendendo/dominada,
 * sessão com termo + classe + exemplo + 4 opções. Inferido: o que acontece depois de responder.
 */
import { getSet, SETS, type VocabSet, type Word } from '../content/catalog';
import { seededShuffle } from '../lib/text';
import { isDue, stageOf, type Stage } from './srs';
import type { SrsState } from './types';

export const SESSION_SIZE = 10;

export interface SetProgress {
  total: number;
  nova: number;
  aprendendo: number;
  dominada: number;
  due: number;
}

export function setProgress(set: VocabSet, words: Record<string, SrsState>, now: Date): SetProgress {
  const p: SetProgress = { total: set.words.length, nova: 0, aprendendo: 0, dominada: 0, due: 0 };
  for (const w of set.words) {
    const st = words[w.id];
    p[stageOf(st)] += 1;
    if (st && stageOf(st) !== 'nova' && isDue(st, now)) p.due += 1;
  }
  return p;
}

export function shelfSets(shelf: string[]): VocabSet[] {
  return shelf.map(getSet).filter((s): s is VocabSet => !!s);
}

/** Palavras novas do conjunto, na ordem do catálogo. */
export function learnQueue(set: VocabSet, words: Record<string, SrsState>, size = SESSION_SIZE): Word[] {
  return set.words.filter((w) => stageOf(words[w.id]) === 'nova').slice(0, size);
}

/** Palavras vencidas da estante (ou de um conjunto), mais atrasadas primeiro. */
export function reviewQueue(sets: VocabSet[], words: Record<string, SrsState>, now: Date, size = SESSION_SIZE): Word[] {
  return sets
    .flatMap((s) => s.words)
    .filter((w) => {
      const st = words[w.id];
      return st && stageOf(st) !== 'nova' && isDue(st, now);
    })
    .sort((a, b) => words[a.id].dueAt.localeCompare(words[b.id].dueAt))
    .slice(0, size);
}

/** Palavras já vistas (para "fixar" e para os jogos), mais fracas primeiro. */
export function studiedWords(sets: VocabSet[], words: Record<string, SrsState>): Word[] {
  return sets
    .flatMap((s) => s.words)
    .filter((w) => stageOf(words[w.id]) !== 'nova')
    .sort((a, b) => words[a.id].dueAt.localeCompare(words[b.id].dueAt));
}

/** 4 opções de tradução: a correta + 3 do mesmo conjunto (ou do catálogo). */
export function choicesFor(word: Word, seed: number): string[] {
  const set = SETS.find((s) => s.words.some((w) => w.id === word.id));
  const pool = (set?.words ?? []).filter((w) => w.id !== word.id && w.translation !== word.translation);
  const extra = SETS.flatMap((s) => s.words).filter((w) => w.id !== word.id && w.translation !== word.translation);
  const distractors = seededShuffle(pool.length >= 3 ? pool : extra, seed).slice(0, 3).map((w) => w.translation);
  return seededShuffle([word.translation, ...distractors], seed + 7);
}

export interface DailyCard {
  kind: 'revisar' | 'aprender' | 'vazio' | 'concluido';
  due: number;
  /** Conjunto sugerido para aprender. */
  setId?: string;
  remaining?: number;
}

/** Card "Vocabulário do dia". */
export function dailyCard(shelf: string[], words: Record<string, SrsState>, now: Date): DailyCard {
  const sets = shelfSets(shelf);
  if (!sets.length) return { kind: 'vazio', due: 0 };
  const due = reviewQueue(sets, words, now, Infinity).length;
  if (due > 0) return { kind: 'revisar', due };
  const next = sets.find((s) => learnQueue(s, words, 1).length > 0);
  if (!next) return { kind: 'concluido', due: 0 };
  return { kind: 'aprender', due: 0, setId: next.id, remaining: setProgress(next, words, now).nova };
}

export function wordStage(words: Record<string, SrsState>, id: string): Stage {
  return stageOf(words[id]);
}

export function totalsByStage(words: Record<string, SrsState>): Record<Stage, number> {
  const t: Record<Stage, number> = { nova: 0, aprendendo: 0, dominada: 0 };
  for (const st of Object.values(words)) t[stageOf(st)] += 1;
  return t;
}
