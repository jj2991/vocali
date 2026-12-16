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

/** Ponto de gramática: a explicação de cada questão é montada a partir dele (ver en/patterns.ts). */
export interface Pattern {
  level: Level;
  /** Nome curto do ponto de gramática (aparece no resultado). */
  topic: string;
  /** Regra geral, no idioma da prova. */
  rule: string;
  /** Explicação de cada opção (chave em minúsculas), para padrões de conjunto fechado. */
  why?: Record<string, string>;
  /** Textos para a certa, a 1ª errada e a 2ª errada. Use {c}, {a} e {b}. */
  roles?: [string, string, string];
}

/** Uma palavra ou expressão do dia. */
export interface Word {
  term: string;
  /** Pronúncia em IPA. */
  ipa: string;
  /** Tradução em português. */
  pt: string;
  example: string;
  examplePt: string;
}
