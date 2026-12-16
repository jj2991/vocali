/**
 * Idioma em estudo (vem do endereço: /en/..., /es/...). Dá às telas o conteúdo do curso,
 * os pacotes de palavras, a voz e o caminho das rotas dentro do idioma.
 */
import * as Speech from 'expo-speech';
import { createContext, useContext, useMemo, type ReactNode } from 'react';

import type { Course } from '../content/course';
import type { Word } from '../content/types';

export const WORDS_PER_PACKET = 10;

export interface CourseCtx {
  course: Course;
  /** Quantos pacotes de 10 palavras o curso tem. */
  packets: number;
  packet: (n: number) => Word[];
  /** Lê em voz alta com a voz do idioma (no navegador, a voz do sistema). */
  speak: (text: string) => void;
}

const Ctx = createContext<CourseCtx | null>(null);

export function packetsOf(words: Word[]) {
  return Math.floor(words.length / WORDS_PER_PACKET);
}

export function packetOf(words: Word[], n: number): Word[] {
  const total = packetsOf(words);
  const i = ((n % total) + total) % total;
  return words.slice(i * WORDS_PER_PACKET, (i + 1) * WORDS_PER_PACKET);
}

export function CourseProvider({ course, children }: { course: Course; children: ReactNode }) {
  const value = useMemo<CourseCtx>(
    () => ({
      course,
      packets: packetsOf(course.words),
      packet: (n) => packetOf(course.words, n),
      speak: (text) => {
        try {
          Speech.stop();
          Speech.speak(text, { language: course.speech, rate: 0.9 });
        } catch {
          // Sem voz disponível: ignora.
        }
      },
    }),
    [course],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCourse(): CourseCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useCourse fora do CourseProvider');
  return v;
}
