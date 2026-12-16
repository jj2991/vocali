/**
 * Guarda e grava no aparelho o estado das duas áreas (prova e palavras do dia).
 * Cada ação é uma função pura de domain/study.ts; aqui só aplicamos e gravamos.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import type { Course } from '../content/course';
import { dayKey } from '../domain/dates';
import { parseBank } from '../domain/proficiency';
import * as S from '../domain/study';
import { newId } from '../lib/id';
import { readJson, writeJson } from '../storage/kv';
import { packetsOf } from './CourseProvider';

/** Chaves gravadas no aparelho para cada curso (o inglês usa as chaves antigas, sem prefixo). */
export const studyKeys = (course: Pick<Course, 'storagePrefix'>) => ({ prova: `${course.storagePrefix}prova`, words: `${course.storagePrefix}palavras` });

interface StudyCtx {
  status: 'loading' | 'ready' | 'error';
  error?: string;
  retry: () => void;
  prova: S.ProvaState;
  words: S.WordsState;
  today: string;
  /** Sorteia uma prova nova do tema e a deixa em andamento. */
  startTest: (theme: string) => Promise<S.TestRun>;
  answer: (choice: number | null) => Promise<S.ProvaState>;
  finishEarly: (lastChoice: number | null) => Promise<S.ProvaState>;
  toggleLearned: (packet: number, term: string) => Promise<void>;
  learnAll: (packet: number, terms: string[]) => Promise<void>;
  recordQuiz: (packet: number, score: number) => Promise<void>;
  resetWords: () => Promise<void>;
  resetProva: () => Promise<void>;
}

const Ctx = createContext<StudyCtx | null>(null);

const systemClock = () => new Date();

export function StudyProvider({ course, children, clock = systemClock }: { course: Course; children: ReactNode; clock?: () => Date }) {
  const keys = useMemo(() => studyKeys(course), [course]);
  const PACKETS = packetsOf(course.words);
  const [status, setStatus] = useState<StudyCtx['status']>('loading');
  const [error, setError] = useState<string>();
  const [prova, setProva] = useState<S.ProvaState>(S.emptyProva);
  const [words, setWords] = useState<S.WordsState>(S.emptyWords);
  const [today, setToday] = useState(() => dayKey(clock()));
  const provaRef = useRef(prova);
  const wordsRef = useRef(words);

  const saveProva = useCallback(async (next: S.ProvaState) => {
    provaRef.current = next;
    setProva(next);
    await writeJson(keys.prova, next);
    return next;
  }, [keys]);
  const saveWords = useCallback(async (next: S.WordsState) => {
    wordsRef.current = next;
    setWords(next);
    await writeJson(keys.words, next);
  }, [keys]);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      let p = (await readJson<S.ProvaState>(keys.prova)) ?? S.emptyProva();
      // Prova que ficou aberta quando o app foi fechado: é encerrada com o que foi respondido.
      if (p.current) p = S.finishTest(p, clock(), true);
      const t = dayKey(clock());
      const w = S.ensureToday((await readJson<S.WordsState>(keys.words)) ?? S.emptyWords(), t, PACKETS);
      await saveProva(p);
      await saveWords(w);
      setToday(t);
      setStatus('ready');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não foi possível ler os dados do aparelho.');
      setStatus('error');
    }
  }, [clock, saveProva, saveWords, PACKETS]);

  useEffect(() => {
    load();
  }, [load]);

  // Virou o dia com o app aberto: entrega o pacote seguinte.
  useEffect(() => {
    if (status !== 'ready') return;
    const id = setInterval(() => {
      const t = dayKey(clock());
      if (t !== today) {
        setToday(t);
        saveWords(S.ensureToday(wordsRef.current, t, PACKETS)).catch(() => {});
      }
    }, 60_000);
    return () => clearInterval(id);
  }, [status, today, clock, saveWords, PACKETS]);

  const value = useMemo<StudyCtx>(
    () => ({
      status,
      error,
      retry: load,
      prova,
      words,
      today,
      startTest: async (themeId) => {
        const theme = course.themes.find((t) => t.id === themeId);
        if (!theme) throw new Error('Tema não encontrado.');
        const next = S.startTest(provaRef.current, themeId, parseBank(theme, course.patterns), Math.floor(Math.random() * 2 ** 31), clock(), newId('p'));
        await saveProva(next);
        return next.current!;
      },
      answer: (choice) => saveProva(S.answerCurrent(provaRef.current, choice, clock())),
      finishEarly: (lastChoice) => saveProva(S.finishTest(provaRef.current, clock(), true, lastChoice)),
      toggleLearned: (packet, term) => saveWords(S.toggleLearned(wordsRef.current, packet, term)),
      learnAll: (packet, terms) => saveWords(S.setLearned(wordsRef.current, packet, terms)),
      recordQuiz: (packet, score) => saveWords(S.recordQuiz(wordsRef.current, packet, score)),
      resetWords: () => saveWords(S.ensureToday(S.emptyWords(), dayKey(clock()), PACKETS)),
      resetProva: async () => {
        await saveProva(S.emptyProva());
      },
    }),
    [status, error, load, prova, words, today, clock, saveProva, saveWords, course, PACKETS],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStudy(): StudyCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStudy fora do StudyProvider');
  return v;
}
