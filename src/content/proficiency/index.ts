/** Temas disponíveis no teste de proficiência. Para criar um tema novo, copie um arquivo de themes/ e acrescente aqui. */
import { COTIDIANO } from './themes/cotidiano';
import { CULINARIA } from './themes/culinaria';
import { SAUDE } from './themes/saude';
import { TECNOLOGIA } from './themes/tecnologia';
import { TRABALHO } from './themes/trabalho';
import { VIAGENS } from './themes/viagens';
import type { ThemeBank } from './types';

export const THEMES: ThemeBank[] = [TRABALHO, VIAGENS, CULINARIA, TECNOLOGIA, SAUDE, COTIDIANO];

export const themeById = (id: string) => THEMES.find((t) => t.id === id);
