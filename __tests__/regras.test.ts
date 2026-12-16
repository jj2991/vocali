import { COURSES } from '@/content/courses';
import { ENGLISH } from '@/content/en';
import { packetsOf } from '@/state/CourseProvider';
import { score, type TestQuestion } from '@/domain/proficiency';
import { emptyWords, ensureToday, streak, toggleLearned } from '@/domain/study';

const PACKETS = packetsOf(ENGLISH.words);

test('nível estimado: último nível consecutivo com 7/10 ou mais', () => {
  const qs: TestQuestion[] = [];
  for (const l of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const) for (let i = 0; i < 10; i++) qs.push({ id: `${l}${i}`, section: l, prompt: '', options: ['a', 'b', 'c'], answer: 0 });
  for (let i = 0; i < 5; i++) qs.push({ id: `R${i}`, section: 'R', prompt: '', options: ['a', 'b', 'c'], answer: 0 });
  const answers = qs.map((q, i) => {
    const lvl = Math.floor(i / 10);
    if (q.section === 'R') return 0;
    // A1 10, A2 8, B1 6 (abaixo de 7), B2 10: o nível para em A2.
    const hits = [10, 8, 6, 10, 0, 0][lvl];
    return i % 10 < hits ? 0 : 1;
  });
  const s = score(qs, answers);
  expect(s.level).toBe('A2');
  expect(s.byLevel.B2).toBe(10);
  expect(s.reading).toBe(5);
  expect(s.total).toBe(10 + 8 + 6 + 10 + 5);
});

test('palavras do dia: cada novo dia recebe o pacote seguinte, sem pular', () => {
  let s = ensureToday(emptyWords(), '2026-01-01', PACKETS);
  s = ensureToday(s, '2026-01-01', PACKETS);
  expect(s.days).toHaveLength(1);
  s = ensureToday(s, '2026-01-05', PACKETS);
  expect(s.days.map((d) => d.packet)).toEqual([0, 1]);
});

test('sequência de dias completos', () => {
  let s = emptyWords();
  for (const [i, d] of ['2026-01-01', '2026-01-02', '2026-01-03'].entries()) {
    s = ensureToday(s, d, PACKETS);
    if (i !== 0) for (let k = 0; k < 10; k++) s = toggleLearned(s, i, `w${k}`);
  }
  expect(streak(s, '2026-01-03')).toBe(2);
  expect(streak(s, '2026-01-04')).toBe(2);
  expect(streak(s, '2026-01-05')).toBe(0);
});

test.each(COURSES.map((c) => [c.id, c] as const))('conteúdo das palavras (%s): sem repetição e com tradução, exemplo e pronúncia', (_id, course) => {
  const WORDS = course.words;
  const terms = WORDS.map((w) => w.term.toLowerCase());
  expect(terms.filter((t, i) => terms.indexOf(t) !== i)).toEqual([]);
  for (const w of WORDS) {
    expect([w.term, !!w.pt, !!w.example, !!w.examplePt]).toEqual([w.term, true, true, true]);
  }
  expect(WORDS.filter((w) => !w.ipa).map((w) => w.term)).toEqual([]);
  expect(WORDS.length % 10).toBe(0);
  expect(WORDS.length).toBeGreaterThanOrEqual(600);
});
