export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];

/** Um tema da prova. As questões ficam em texto, uma por linha (ver themes/README no topo de cada arquivo). */
export interface ThemeBank {
  id: string;
  /** Nome em português (interface). */
  title: string;
  /** Descrição curta em português. */
  subtitle: string;
  /** Ícone (Ionicons). */
  icon: string;
  /** Linhas `padrão|frase com ___|certa|errada1|errada2[|nota]`. */
  grammar: string;
  /** Linhas `R1..R5|texto e pergunta|certa|errada1|errada2|por que a certa|por que errada1|por que errada2`. */
  reading: string;
}
