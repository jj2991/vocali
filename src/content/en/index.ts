/** Curso de inglês (americano). */
import type { Course } from '../course';
import { parseWords } from '../course';
import { PATTERNS } from './patterns';
import { COTIDIANO } from './themes/cotidiano';
import { CULINARIA } from './themes/culinaria';
import { SAUDE } from './themes/saude';
import { TECNOLOGIA } from './themes/tecnologia';
import { TRABALHO } from './themes/trabalho';
import { VIAGENS } from './themes/viagens';
import { RAW_WORDS } from './words';

export const ENGLISH: Course = {
  id: 'en',
  name: 'Inglês',
  nativeName: 'English',
  variant: 'americano',
  hello: 'Hello!',
  flags: ['us'],
  accent: ['#1B3A6B', '#3B6FD8'],
  speech: 'en-US',
  storagePrefix: '',
  themes: [TRABALHO, VIAGENS, CULINARIA, TECNOLOGIA, SAUDE, COTIDIANO],
  patterns: PATTERNS,
  words: parseWords(RAW_WORDS),
  review: {
    language: 'inglês',
    readingTopic: 'Reading comprehension',
    whyCorrect: (o) => `Why "${o}" is correct`,
    whyOthers: "Why the other options don't work",
  },
};
