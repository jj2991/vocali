/**
 * Caixa de Descobertas. Confirmado: 5 tipos com rótulos e exemplos próprios, segundo campo opcional,
 * Acervo/Arquivados, filtro por tipo, "Guardar na Caixa" a partir do vocabulário.
 * Inferido: revisão das anotações com repetição espaçada ("o que você anotou volta na hora certa").
 */
import { normalize } from '../lib/text';
import { isDue, newSrsState } from './srs';
import type { Note, NoteSource, NoteType } from './types';

export const NOTE_TYPES: Record<
  NoteType,
  { label: string; help: string; frontLabel: string; frontPlaceholder: string; backLabel: string; backPlaceholder: string }
> = {
  vocabulario: {
    label: 'Vocabulário',
    help: 'Uma palavra nova que apareceu.',
    frontLabel: 'A palavra',
    frontPlaceholder: 'commute',
    backLabel: 'O que significa',
    backPlaceholder: 'trajeto casa/trabalho',
  },
  expressao: {
    label: 'Expressão',
    help: 'Um conjunto de palavras que só funciona junto.',
    frontLabel: 'A expressão',
    frontPlaceholder: 'to be worth it',
    backLabel: 'O que significa e quando se usa',
    backPlaceholder: 'valer a pena (depois de algo trabalhoso)',
  },
  gramatica: {
    label: 'Gramática',
    help: 'Uma regra ou estrutura que você estudou.',
    frontLabel: 'O ponto de gramática',
    frontPlaceholder: 'present perfect com "already" e "yet"',
    backLabel: 'A regra, com as suas palavras',
    backPlaceholder: 'already antes do verbo; yet no fim da frase',
  },
  correcao: {
    label: 'Correção',
    help: 'Um erro seu que foi corrigido. O tipo mais valioso.',
    frontLabel: 'O que você disse → o certo',
    frontPlaceholder: '"I have went" → "I have gone"',
    backLabel: 'Por que estava errado',
    backPlaceholder: 'o particípio de "go" é "gone"',
  },
  duvida: {
    label: 'Dúvida',
    help: 'Algo que você não entendeu e quer praticar.',
    frontLabel: 'A dúvida',
    frontPlaceholder: 'quando usar "since" e quando usar "for"?',
    backLabel: 'O que você já entendeu até aqui',
    backPlaceholder: 'since é data; for é duração',
  },
};

export const NOTE_LIMITS = { front: 160, back: 400 } as const;

export interface NoteDraft {
  type: NoteType;
  front: string;
  back?: string;
}

export function validateNote(d: NoteDraft, notes: Note[], ignoreId?: string): string | null {
  const f = d.front.trim();
  if (!f) return `Preencha "${NOTE_TYPES[d.type].frontLabel}".`;
  if (f.length > NOTE_LIMITS.front) return `Use no máximo ${NOTE_LIMITS.front} caracteres.`;
  if ((d.back ?? '').length > NOTE_LIMITS.back) return `Use no máximo ${NOTE_LIMITS.back} caracteres na explicação.`;
  if (findNoteDuplicate(d, notes, ignoreId)) return 'Esta anotação já está na sua Caixa.';
  return null;
}

export function findNoteDuplicate(d: NoteDraft, notes: Note[], ignoreId?: string): Note | undefined {
  const key = normalize(d.front);
  return notes.find((n) => n.id !== ignoreId && n.type === d.type && normalize(n.front) === key);
}

export function createNote(d: NoteDraft, id: string, now: Date, source: NoteSource = 'manual'): Note {
  const iso = now.toISOString();
  return {
    id,
    type: d.type,
    front: d.front.trim(),
    back: d.back?.trim() || undefined,
    source,
    createdAt: iso,
    updatedAt: iso,
    archived: false,
    srs: newSrsState(now),
  };
}

export type InboxTab = 'acervo' | 'arquivados';

export function filterNotes(notes: Note[], tab: InboxTab, type: NoteType | 'todos', text = ''): Note[] {
  const q = normalize(text);
  return notes
    .filter((n) => (tab === 'arquivados' ? n.archived : !n.archived))
    .filter((n) => type === 'todos' || n.type === type)
    .filter((n) => !q || normalize(`${n.front} ${n.back ?? ''}`).includes(q))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Anotações para revisar agora (não arquivadas e vencidas). */
export function notesDue(notes: Note[], now: Date): Note[] {
  return notes.filter((n) => !n.archived && isDue(n.srs, now)).sort((a, b) => a.srs.dueAt.localeCompare(b.srs.dueAt));
}
