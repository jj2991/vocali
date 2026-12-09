import type { Href } from 'expo-router';

import { notesDue } from '@/domain/inbox';
import type { Mission } from '@/domain/journey';
import type { UserData } from '@/domain/types';

/** Para onde cada missão leva (cada missão abre uma ferramenta diferente). */
export function missionHref(m: Mission, data: UserData, now: Date): Href {
  switch (m.kind) {
    case 'learn10':
      return { pathname: '/vocabulario/sessao', params: { tipo: 'learn', set: m.setId } };
    case 'fix':
      return { pathname: '/vocabulario/sessao', params: { tipo: 'review', set: m.setId } };
    case 'game':
      return '/jogos';
    case 'survive5':
      return { pathname: '/jogos/partida', params: { modo: 'sobrevivencia' } };
    case 'timed8':
      return { pathname: '/jogos/partida', params: { modo: 'cronometrado' } };
    case 'reading':
      return '/leituras';
    case 'conversation5':
      return '/conversar';
    case 'message':
      return '/comunidade';
    case 'exercise':
      return '/exercicios';
    case 'review':
      return notesDue(data.notes, now).length ? '/caixa/revisar' : { pathname: '/vocabulario/sessao', params: { tipo: 'review' } };
  }
}
