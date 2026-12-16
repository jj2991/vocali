/**
 * Palavras e expressões do dia: pacotes de 10, na ordem do arquivo (do mais simples ao mais avançado).
 * Cada linha: termo|IPA (pronúncia americana)|tradução|exemplo em inglês|tradução do exemplo
 * A coluna IPA é preenchida pelo script docs/preencher-ipa.py (dicionário CMU); deixe vazia ao acrescentar.
 */
import { RAW } from './data';

export interface Word {
  term: string;
  ipa: string;
  pt: string;
  example: string;
  examplePt: string;
}

export const WORDS: Word[] = RAW.trim()
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => {
    const [term, ipa, pt, example, examplePt] = l.split('|').map((x) => x.trim());
    return { term, ipa, pt, example, examplePt };
  });

export const WORDS_PER_PACKET = 10;
export const PACKETS = Math.floor(WORDS.length / WORDS_PER_PACKET);

export function packet(n: number): Word[] {
  const i = ((n % PACKETS) + PACKETS) % PACKETS;
  return WORDS.slice(i * WORDS_PER_PACKET, (i + 1) * WORDS_PER_PACKET);
}
