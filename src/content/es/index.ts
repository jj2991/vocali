/** Curso de español (variante de América Latina: ustedes, vocabulario y ejemplos latinoamericanos). */
import type { Course } from '../course';
import { parseWords } from '../course';
import { PATTERNS } from './patterns';
import { COCINA } from './themes/cocina';
import { SALUD } from './themes/salud';
import { TECNOLOGIA } from './themes/tecnologia';
import { TRABAJO } from './themes/trabajo';
import { VIAJES } from './themes/viajes';
import { VIDA_DIARIA } from './themes/vida-diaria';
import { RAW_WORDS } from './words';

export const SPANISH: Course = {
  id: 'es',
  name: 'Espanhol',
  nativeName: 'Español',
  variant: 'da América Latina',
  hello: '¡Hola!',
  flags: ['mx', 'ar', 'co'],
  accent: ['#0E4C7A', '#2F8FE0'],
  speech: 'es-MX',
  storagePrefix: 'es:',
  themes: [TRABAJO, VIAJES, COCINA, TECNOLOGIA, SALUD, VIDA_DIARIA],
  patterns: PATTERNS,
  words: parseWords(RAW_WORDS),
  review: {
    language: 'espanhol',
    readingTopic: 'Comprensión de lectura',
    whyCorrect: (o) => `Por qué "${o}" es correcta`,
    whyOthers: 'Por qué las otras opciones no sirven',
  },
};
