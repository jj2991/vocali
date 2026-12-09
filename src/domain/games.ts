/**
 * Jogos do dia. CONFIRMADO: partidas de 1 a 3 minutos no seu nível; "errar aqui enche a sua Caixa";
 * modos citados na Jornada: partida, sobreviver a 5 rodadas, Cronometrado (acertar 8).
 * ADAPTAÇÃO: na referência a IA monta um baralho de 40 cartas por tema; aqui o baralho vem dos
 * conjuntos da sua estante (sem IA). HIPÓTESE: cada erro vira uma anotação de Vocabulário na Caixa.
 */
import type { Word } from '../content/catalog';
import { seededShuffle } from '../lib/text';
import { choicesFor } from './vocab';

export type GameMode = 'partida' | 'cronometrado' | 'sobrevivencia';

export const GAME_MODES: Record<GameMode, { title: string; description: string; rounds?: number; seconds?: number; lives?: number }> = {
  partida: { title: 'Partida', description: '10 rodadas: escolha a tradução certa.', rounds: 10 },
  cronometrado: { title: 'Cronometrado', description: '60 segundos: acerte o máximo que puder.', seconds: 60 },
  sobrevivencia: { title: 'Sobrevivência', description: 'Três vidas. Quantas rodadas você aguenta?', lives: 3 },
};

export const MIN_DECK = 4;

export interface Round {
  word: Word;
  choices: string[];
}

/** Gera rodadas a partir do baralho, repetindo-o embaralhado quando acabar. */
export function makeRounds(deck: Word[], count: number, seed: number): Round[] {
  if (!deck.length) return [];
  const out: Round[] = [];
  let pass = 0;
  while (out.length < count) {
    for (const w of seededShuffle(deck, seed + pass * 31)) {
      if (out.length >= count) break;
      out.push({ word: w, choices: choicesFor(w, seed + out.length) });
    }
    pass += 1;
  }
  return out;
}

export interface GameState {
  mode: GameMode;
  index: number;
  score: number;
  lives: number;
  mistakes: string[];
  over: boolean;
}

export function startGame(mode: GameMode): GameState {
  return { mode, index: 0, score: 0, lives: GAME_MODES[mode].lives ?? Infinity, mistakes: [], over: false };
}

export function answerRound(s: GameState, round: Round, choice: string, totalRounds: number): GameState {
  if (s.over) return s;
  const right = choice === round.word.translation;
  const lives = right ? s.lives : s.lives - 1;
  const index = s.index + 1;
  const mistakes = right || s.mistakes.includes(round.word.id) ? s.mistakes : [...s.mistakes, round.word.id];
  const over = lives <= 0 || (s.mode === 'partida' && index >= totalRounds);
  return { ...s, index, score: s.score + (right ? 1 : 0), lives, mistakes, over };
}

export function timeUp(s: GameState): GameState {
  return { ...s, over: true };
}

/** Pontuação que conta para as missões: acertos (Partida/Cronometrado) ou rodadas sobrevividas. */
export function finalScore(s: GameState): number {
  return s.mode === 'sobrevivencia' ? s.index - (s.lives <= 0 ? 1 : 0) : s.score;
}
