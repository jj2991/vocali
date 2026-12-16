import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { radius, space } from '@/config/brand';
import { LEVELS } from '@/content/types';
import { explain, parseBank, PASS_MARK, QUESTIONS_PER_LEVEL, READING_SLOTS, score, sectionLabel, type BankItem } from '@/domain/proficiency';
import { useCourse } from '@/state/CourseProvider';
import { useStudy } from '@/state/StudyProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, Chip, EmptyState, ProgressBar, Row, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';

type Filter = 'todas' | 'erradas' | 'certas';

export default function ResultScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { prova, startTest } = useStudy();
  const { course } = useCourse();
  const { colors } = useTheme();
  const [filter, setFilter] = useState<Filter>('todas');
  const run = prova.results.find((r) => r.id === id);
  const theme = run ? course.themes.find((t) => t.id === run.theme) : undefined;
  const items = useMemo(() => {
    const m = new Map<string, BankItem>();
    if (theme) for (const it of parseBank(theme, course.patterns)) m.set(it.id, it);
    return m;
  }, [theme, course.patterns]);

  if (!run) {
    return (
      <Screen>
        <EmptyState title="Resultado não encontrado" message="Ele pode ter sido apagado." action={<Button title="Voltar" onPress={() => router.back()} />} />
      </Screen>
    );
  }

  const s = score(run.questions, run.answers);
  const again = async () => {
    await startTest(run.theme);
    router.replace({ pathname: '/[lang]/teste/prova', params: { lang: course.id } });
  };
  const list = run.questions
    .map((q, i) => ({ q, i, a: run.answers[i], ok: run.answers[i] === q.answer }))
    .filter((x) => (filter === 'todas' ? true : filter === 'certas' ? x.ok : !x.ok));

  return (
    <Screen>
      <Card>
        <Txt variant="small" style={{ letterSpacing: 1 }}>
          {(theme?.title ?? run.theme).toUpperCase()} · PROVA {run.number}
        </Txt>
        <Txt testID="resultado-total" variant="display">
          {s.total}/{run.questions.length} · {s.percent}%
        </Txt>
        <Txt variant="muted">
          Gramática: {s.grammar}/{LEVELS.length * QUESTIONS_PER_LEVEL} · Leitura: {s.reading}/{READING_SLOTS} · Respondidas: {s.answered}/{run.questions.length}
        </Txt>
        <Row style={{ gap: space.sm, marginTop: space.xs }}>
          <Txt variant="label">Nível estimado (gramática):</Txt>
          <Txt testID="resultado-nivel" variant="heading" style={{ color: colors.primary2 }}>
            {s.level}
          </Txt>
        </Row>
        <Txt variant="small">
          Estimativa de treino: é preciso acertar pelo menos {PASS_MARK} de 10 em cada nível, em sequência a partir do A1.{run.early ? ' A prova foi encerrada antes do fim, o que pode subestimar o nível.' : ''}
        </Txt>
      </Card>

      <SectionTitle title="Desempenho por nível" />
      <Card>
        {LEVELS.map((l) => (
          <View key={l} style={{ gap: 4 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt variant="label">{l}</Txt>
              <Txt variant="small" style={{ color: s.byLevel[l] >= PASS_MARK ? colors.success : colors.textMuted }}>
                {s.byLevel[l]}/10
              </Txt>
            </Row>
            <ProgressBar value={s.byLevel[l]} max={10} label={`${l}: ${s.byLevel[l]} de 10`} />
          </View>
        ))}
      </Card>

      <Row style={{ gap: space.md }}>
        <View style={{ flex: 1 }}>
          <Button testID="nova-prova" title="Nova prova" onPress={again} />
        </View>
        <View style={{ flex: 1 }}>
          <Button kind="secondary" title="Início" onPress={() => router.dismissTo({ pathname: '/[lang]', params: { lang: course.id } })} />
        </View>
      </Row>

      <SectionTitle title={`Correção comentada (em ${course.review.language})`} />
      <Row wrap>
        {(['todas', 'erradas', 'certas'] as Filter[]).map((f) => (
          <Chip key={f} testID={`filtro-${f}`} label={f[0].toUpperCase() + f.slice(1)} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </Row>
      {list.map(({ q, i, a, ok }) => {
        const it = items.get(q.id);
        const ex = it ? explain(it, course) : null;
        const tone = ok ? colors.success : colors.danger;
        return (
          <View key={q.id} testID={`revisao-${i}`} style={{ backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg, gap: space.sm, borderWidth: StyleSheet.hairlineWidth * 2, borderColor: colors.border, borderLeftWidth: 4, borderLeftColor: tone }}>
            <Txt variant="small">
              {i + 1}. {q.section === 'R' ? 'Reading' : sectionLabel(q.section)}
              {ex ? ` · ${ex.topic}` : ''}
            </Txt>
            <Txt variant="label">{q.prompt}</Txt>
            <Txt style={{ color: tone }}>
              {ok ? '✓' : '✗'} Your answer: {a == null ? 'no answer' : q.options[a]}
            </Txt>
            {!ok ? <Txt style={{ fontWeight: '700' }}>Correct answer: {q.options[q.answer]}</Txt> : null}
            {ex ? (
              <View style={{ gap: 6, marginTop: 2 }}>
                <Txt variant="small" style={{ fontWeight: '700', color: colors.text }}>
                  {course.review.whyCorrect(q.options[q.answer])}
                </Txt>
                <Txt variant="muted">{ex.correct}</Txt>
                <Txt variant="small" style={{ fontWeight: '700', color: colors.text, marginTop: 4 }}>
                  {course.review.whyOthers}
                </Txt>
                {ex.wrong.map((w) => (
                  <Txt key={w.option} variant="muted">
                    • {q.section === 'R' ? `"${w.option}": ` : ''}
                    {w.why}
                  </Txt>
                ))}
              </View>
            ) : null}
          </View>
        );
      })}
    </Screen>
  );
}
