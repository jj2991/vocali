/**
 * Um curso = um idioma estudado. Tudo o que muda de um idioma para outro fica aqui:
 * temas da prova, pontos de gramática (com as explicações), palavras do dia, voz e textos
 * da correção. Para acrescentar um idioma, crie uma pasta como en/ ou es/ e registre o curso
 * em courses.ts.
 */
import type { Pattern, ThemeBank, Word } from './types';

export type CourseId = 'en' | 'es';
export type FlagId = 'us' | 'mx' | 'ar' | 'co';

export interface Course {
  id: CourseId;
  /** Nome em português ("Inglês"). */
  name: string;
  /** Nome no próprio idioma ("English"). */
  nativeName: string;
  /** Variante ensinada ("americano", "da América Latina"). */
  variant: string;
  /** Saudação curta no idioma, usada na tela inicial. */
  hello: string;
  /** Bandeiras mostradas na tela inicial (a primeira é a principal). */
  flags: FlagId[];
  /** Cor de destaque do cartão na tela inicial. */
  accent: [string, string];
  /** Voz do aparelho para o áudio. */
  speech: string;
  /** Prefixo das chaves gravadas no aparelho (inglês usa '' para manter os dados antigos). */
  storagePrefix: string;
  themes: ThemeBank[];
  patterns: Record<string, Pattern>;
  words: Word[];
  /** Textos da correção, no idioma da prova. */
  review: {
    /** Nome do idioma das explicações, em português ("inglês"). */
    language: string;
    readingTopic: string;
    whyCorrect: (option: string) => string;
    whyOthers: string;
  };
}

/** Lê as linhas `termo|IPA|tradução|exemplo|tradução do exemplo` das palavras do dia. */
export function parseWords(raw: string): Word[] {
  return raw
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const [term, ipa, pt, example, examplePt] = l.split('|').map((x) => x.trim());
      return { term, ipa, pt, example, examplePt };
    });
}
