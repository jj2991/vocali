/** Tipos centrais do domínio (v2, alinhado ao levantamento da referência). */
import type { Level } from '../content/catalog';

export type { Level };

/* ---------- Repetição espaçada ---------- */
export interface SrsState {
  repetitions: number;
  intervalDays: number;
  ease: number;
  dueAt: string;
  lapses: number;
  lastReviewedAt?: string;
}
export type ReviewRating = 'errei' | 'dificil' | 'bom' | 'facil';

/* ---------- Caixa de Descobertas ---------- */
export type NoteType = 'vocabulario' | 'expressao' | 'gramatica' | 'correcao' | 'duvida';
export type NoteSource = 'manual' | 'vocabulario' | 'jogo' | 'leitura' | 'conversa' | 'demo';

export interface Note {
  id: string;
  type: NoteType;
  front: string;
  back?: string;
  source: NoteSource;
  createdAt: string;
  updatedAt: string;
  archived: boolean;
  srs: SrsState;
}

/* ---------- Atividades (alimentam XP, Jornada, Progresso e conquistas) ---------- */
export type ActivityType =
  | 'vocab_learn' // sessão de palavras novas concluída
  | 'vocab_review' // sessão de revisão/fixação concluída
  | 'game' // partida concluída
  | 'reading' // leitura respondida
  | 'conversation' // conversa com IA concluída
  | 'message' // mensagem enviada a um colega
  | 'exercise' // exercício entregue
  | 'note_added' // anotação na Caixa
  | 'note_reviewed' // revisão de anotação
  | 'routine_block' // bloco da rotina concluído
  | 'timer'; // cronômetro de estudo concluído

export interface Activity {
  id: string;
  type: ActivityType;
  at: string;
  /** Minutos estimados de estudo (para Progresso). */
  minutes: number;
  /** Dados específicos: setId, mode, score, turns, correct, total, blockKind... */
  meta?: Record<string, string | number | boolean>;
}

export interface XpEntry {
  id: string;
  at: string;
  amount: number;
  reason: string;
  /** Bônus não conta para a meta do dia (regra observada). */
  bonus?: boolean;
}

/* ---------- Rotina ---------- */
export type BlockKind = 'Listening' | 'Speaking' | 'Reading' | 'Writing' | 'Watch';
export interface RoutineBlock {
  id: string;
  kind: BlockKind;
  title: string;
  minutes: number;
}
/** Índice 0 = domingo. */
export type Routine = RoutineBlock[][];
export interface RoutineState {
  current: Routine;
  /** Rotina anterior, que ainda vale até `effectiveFrom` (exclusivo, AAAA-MM-DD). */
  previous?: Routine;
  effectiveFrom?: string;
}

/* ---------- Leituras, exercícios, conversas, comunidade, caderno ---------- */
export interface ReadingRecord {
  id: string;
  readingId: string;
  answeredAt?: string;
  correct?: number;
  total?: number;
  createdAt: string;
}

export interface ExerciseItem {
  noteId: string;
  prompt: string;
  hint?: string;
  expected?: string;
  answer?: string;
}
export interface Exercise {
  id: string;
  createdAt: string;
  deliveredAt?: string;
  items: ExerciseItem[];
}

export interface ChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  at: string;
}
export interface ChatThread {
  peerId: string;
  messages: ChatMessage[];
}

export interface ConversationRecord {
  id: string;
  scenarioId: string;
  tone: 'normal' | 'descontraida' | 'sem-filtro';
  startedAt: string;
  finishedAt?: string;
  turns: ChatMessage[];
}

export interface NotebookPage {
  id: string;
  title: string;
  subject: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

/* ---------- Perfil e preferências ---------- */
export type MascotPresence = 'bem-presente' | 'no-meio' | 'discreto';
export type DailyGoal = 'leve' | 'regular' | 'firme';
export type ThemePreference = 'sistema' | 'claro' | 'escuro';

export interface UserSettings {
  language: string;
  level: Level;
  dailyGoal: DailyGoal;
  mascotPresence: MascotPresence;
  reminderEnabled: boolean;
  reminderHour: number;
  sounds: boolean;
  emailReminders: boolean;
  communityAlerts: boolean;
  /** Ciclo atual: tema escolhido manualmente ("Trocar tema"). setId por índice de ciclo. */
  cycleThemes: Record<string, string>;
}

export interface CommunityProfile {
  published: boolean;
  bio: string;
  interests: string[];
  speaks: string;
}

export interface UserData {
  version: 2;
  createdAt: string;
  settings: UserSettings;
  /** Conjuntos na estante (ids do catálogo). */
  shelf: string[];
  /** Estado de memória de cada palavra estudada (por id da palavra). */
  words: Record<string, SrsState>;
  notes: Note[];
  activities: Activity[];
  routine: RoutineState;
  readings: ReadingRecord[];
  exercises: Exercise[];
  conversations: ConversationRecord[];
  chats: ChatThread[];
  community: CommunityProfile;
  notebook: NotebookPage[];
  /** Ids de conquistas já avisadas (para o sino). */
  seenAchievements: string[];
}

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'Inglês',
  level: 'A2',
  dailyGoal: 'regular',
  mascotPresence: 'no-meio',
  reminderEnabled: false,
  reminderHour: 19,
  sounds: true,
  emailReminders: true,
  communityAlerts: true,
  cycleThemes: {},
};

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}
