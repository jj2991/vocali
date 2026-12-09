/**
 * Correção simples (modo demonstração, sem IA): regras para erros comuns de quem fala português.
 * Cada correção pode virar uma anotação do tipo "Correção" na Caixa.
 */
export interface Correction {
  original: string;
  fixed: string;
  why: string;
}

const RULES: { re: RegExp; fix: (m: RegExpMatchArray) => string; why: string }[] = [
  { re: /\bi\b/g, fix: () => 'I', why: '"I" (eu) é sempre maiúsculo.' },
  { re: /\b(he|she|it) (don't|dont)\b/gi, fix: (m) => `${m[1]} doesn't`, why: 'Com he/she/it, use "doesn\'t".' },
  { re: /\b(he|she|it) have\b/gi, fix: (m) => `${m[1]} has`, why: 'Com he/she/it, o verbo "have" vira "has".' },
  { re: /\bpeople is\b/gi, fix: () => 'people are', why: '"People" é plural: use "are".' },
  { re: /\bhave went\b/gi, fix: () => 'have gone', why: 'O particípio de "go" é "gone".' },
  { re: /\bi am agree\b/gi, fix: () => 'I agree', why: '"Agree" já é verbo: não use "am".' },
  { re: /\bdepend of\b/gi, fix: () => 'depend on', why: 'A preposição certa é "on".' },
  { re: /\bmake a question\b/gi, fix: () => 'ask a question', why: 'Em inglês se diz "ask a question".' },
  { re: /\bi have (\d+) years\b/gi, fix: (m) => `I am ${m[1]} years old`, why: 'Idade se diz com "to be": "I am ... years old".' },
  { re: /\bexplain me\b/gi, fix: () => 'explain to me', why: '"Explain" pede "to" antes da pessoa.' },
  { re: /\bin the weekend\b/gi, fix: () => 'on the weekend', why: 'Use "on the weekend" (ou "at the weekend", no inglês britânico).' },
];

export function correct(sentence: string): Correction[] {
  const out: Correction[] = [];
  for (const r of RULES) {
    const matches = [...sentence.matchAll(r.re)];
    for (const m of matches) {
      const fixed = r.fix(m);
      if (fixed !== m[0]) out.push({ original: m[0], fixed, why: r.why });
    }
  }
  const t = sentence.trim();
  if (t && /^[a-z]/.test(t) && !/^i\b/.test(t))
    out.push({ original: t.split(' ')[0], fixed: t[0].toUpperCase() + t.split(' ')[0].slice(1), why: 'Comece a frase com letra maiúscula.' });
  // Remove repetidas
  return out.filter((c, i) => out.findIndex((x) => x.original === c.original && x.fixed === c.fixed) === i);
}

export function correctAll(sentences: string[]): Correction[] {
  const all = sentences.flatMap(correct);
  return all.filter((c, i) => all.findIndex((x) => x.original.toLowerCase() === c.original.toLowerCase() && x.fixed === c.fixed) === i);
}
