/** Idiomas disponíveis no app, na ordem da tela inicial. Para acrescentar um idioma, registre o curso aqui. */
import type { Course } from './course';
import { ENGLISH } from './en';
import { SPANISH } from './es';

export const COURSES: Course[] = [ENGLISH, SPANISH];

export const courseById = (id: string | undefined) => COURSES.find((c) => c.id === id);
