/**
 * Identidade visual. Troque o nome provisório e as cores aqui; as telas leem tudo deste arquivo.
 * Estilo: iOS moderno com "glass" (cartões translúcidos com desfoque sobre um fundo em degradê).
 */
export const BRAND = {
  name: 'Vocali',
  tagline: 'Seu vocabulário, no seu ritmo.',
} as const;

export const palette = {
  light: {
    bg: '#EEF3FA',
    /** Degradê do fundo (de cima para baixo) que aparece por trás do vidro. */
    grad1: '#D9E6F8',
    grad2: '#F2F5FA',
    grad3: '#DDE6F7',
    /** Superfície de vidro (translúcida) e versão sólida para campos e diálogos. */
    card: 'rgba(255,255,255,0.62)',
    cardSolid: '#FFFFFF',
    cardAlt: 'rgba(118,128,150,0.14)',
    text: '#0A1628',
    textMuted: '#55627A',
    /** Borda clara do vidro e separador fino. */
    border: 'rgba(255,255,255,0.78)',
    separator: 'rgba(30,45,80,0.14)',
    /** Azul navy (principal), azul royal (degradê) e azul céu (destaque). */
    primary: '#1B3A6B',
    primary2: '#3B6FD8',
    primaryText: '#FFFFFF',
    accent: '#2F8FE0',
    danger: '#E5372B',
    success: '#22A355',
    warning: '#B26A00',
    chip: 'rgba(59,111,216,0.12)',
    shadow: '#0A1F44',
    /** Camada extra sobre o desfoque (no escuro, puxa o vidro para o azul) e fundo atrás de diálogos. */
    glassTint: 'rgba(255,255,255,0)',
    scrim: 'rgba(10,22,40,0.30)',
  },
  dark: {
    /** Escuro em azul-marinho profundo (sem preto): fundo, degradê e vidro em tons de navy. */
    bg: '#0A1630',
    grad1: '#16306A',
    grad2: '#0A1630',
    grad3: '#12285C',
    card: 'rgba(24,48,100,0.50)',
    cardSolid: '#13284F',
    cardAlt: 'rgba(126,168,255,0.14)',
    text: '#EEF3FC',
    textMuted: '#A6B5D3',
    border: 'rgba(160,190,255,0.16)',
    separator: 'rgba(160,190,255,0.14)',
    primary: '#7EA8FF',
    primary2: '#4F7FE8',
    primaryText: '#06122B',
    accent: '#5CC8FF',
    danger: '#FF6B60',
    success: '#5ED38A',
    warning: '#F5C26B',
    chip: 'rgba(126,168,255,0.16)',
    shadow: '#030A1C',
    glassTint: 'rgba(14,31,63,0.45)',
    scrim: 'rgba(3,10,28,0.60)',
  },
} as const;

export type Palette = { [K in keyof (typeof palette)['light']]: string };

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 10, md: 14, lg: 22, xl: 28, pill: 999 } as const;

/** Intensidade do desfoque do vidro (0–100). */
export const glass = { blur: 40, barBlur: 60 } as const;
