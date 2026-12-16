/** Confere o banco de questões de todos os temas de todos os idiomas: formato, gabarito, explicações e quantidade. */
import { COURSES } from '@/content/courses';
import { LEVELS } from '@/content/types';
import { buildTest, distinctTests, explain, parseBank, TOTAL_QUESTIONS } from '@/domain/proficiency';

const cases = COURSES.flatMap((c) => c.themes.map((t) => [`${c.id}/${t.id}`, c, t] as const));

describe.each(cases)('tema %s', (_id, course, theme) => {
  const bank = parseBank(theme, course.patterns);
  const PATTERNS = course.patterns;

  test('cada questão tem 3 alternativas diferentes, lacuna e explicações', () => {
    const problems: string[] = [];
    for (const it of bank) {
      const opts = [it.correct, ...it.wrong];
      if (opts.some((o) => !o)) problems.push(`alternativa vazia: ${it.prompt}`);
      if (new Set(opts.map((o) => o.toLowerCase())).size !== 3) problems.push(`alternativas repetidas: ${it.prompt}`);
      if (it.section !== 'R' && !it.prompt.includes('___')) problems.push(`sem lacuna: ${it.prompt}`);
      const ex = explain(it, course);
      if (!ex.correct) problems.push(`sem explicação da certa: ${it.prompt}`);
      for (const w of ex.wrong) if (!w.why) problems.push(`sem explicação para "${w.option}": ${it.prompt}`);
      const p = PATTERNS[it.pattern];
      if (p?.why && !p.why[it.correct.toLowerCase()]) problems.push(`sem regra para a certa "${it.correct}": ${it.prompt}`);
    }
    expect(problems).toEqual([]);
  });

  test('não há questões repetidas', () => {
    const ids = bank.map((b) => b.id);
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dup.map((d) => bank.find((b) => b.id === d)?.prompt)).toEqual([]);
  });

  test('dá para montar pelo menos 10 provas sem repetir questões', () => {
    for (const l of LEVELS) expect([l, bank.filter((b) => b.section === l).length >= 100]).toEqual([l, true]);
    expect(distinctTests(bank)).toBeGreaterThanOrEqual(10);
    let used: string[] = [];
    const seen = new Set<string>();
    for (let n = 0; n < 10; n++) {
      const t = buildTest(bank, used, 1000 + n);
      expect(t.questions).toHaveLength(TOTAL_QUESTIONS);
      for (const q of t.questions) {
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
        expect(q.options[q.answer]).toBe(bank.find((b) => b.id === q.id)!.correct);
      }
      used = t.used;
    }
  });
});
