/**
 * Exercícios feitos a partir da Caixa de Descobertas. CONFIRMADO: "feitos sob medida a partir do que
 * você anotou"; entregar dá +25 XP. MODO DEMONSTRAÇÃO: sem IA, cada anotação vira um enunciado por modelo;
 * a resposta é comparada pela própria pessoa com o que ela anotou.
 */
import { seededShuffle } from '../lib/text';
import type { ExerciseItem, Note } from './types';

export const EXERCISE_SIZE = 5;

export function itemFor(note: Note): ExerciseItem {
  switch (note.type) {
    case 'vocabulario':
      return { noteId: note.id, prompt: `Escreva uma frase sua usando "${note.front}".`, hint: note.back, expected: note.back };
    case 'expressao':
      return { noteId: note.id, prompt: `Crie uma situação em que você diria "${note.front}".`, hint: note.back, expected: note.back };
    case 'gramatica':
      return { noteId: note.id, prompt: `Escreva dois exemplos que mostrem: ${note.front}.`, expected: note.back };
    case 'correcao': {
      const [wrong, right] = note.front.split(/→|->/).map((s) => s.trim().replace(/^"|"$/g, ''));
      return right
        ? { noteId: note.id, prompt: `Corrija a frase: "${wrong}"`, expected: right, hint: note.back }
        : { noteId: note.id, prompt: `Escreva a forma certa: ${note.front}`, expected: note.back };
    }
    case 'duvida':
      return { noteId: note.id, prompt: `Explique com as suas palavras e dê um exemplo: ${note.front}`, expected: note.back };
  }
}

/** Escolhe até 5 anotações, priorizando correções e as mais antigas sem exercício. */
export function buildExercise(notes: Note[], usedNoteIds: string[], seed: number): ExerciseItem[] {
  const active = notes.filter((n) => !n.archived);
  const fresh = active.filter((n) => !usedNoteIds.includes(n.id));
  const pool = (fresh.length ? fresh : active).sort((a, b) => {
    if (a.type === 'correcao' && b.type !== 'correcao') return -1;
    if (b.type === 'correcao' && a.type !== 'correcao') return 1;
    return a.createdAt.localeCompare(b.createdAt);
  });
  return seededShuffle(pool.slice(0, EXERCISE_SIZE), seed).map(itemFor);
}
