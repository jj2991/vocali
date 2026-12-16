import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { radius, space } from '@/config/brand';
import { distinctTests, parseBank, score, SECONDS_PER_QUESTION, TOTAL_QUESTIONS } from '@/domain/proficiency';
import { useCourse } from '@/state/CourseProvider';
import { useStudy } from '@/state/StudyProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, ErrorBox, Row, Screen, Txt } from '@/ui';
import { SectionTitle, type IconName } from '@/ui/extra';
import { GlassFill, useGlassShadow } from '@/ui/glass';

const dateFmt = (iso: string) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });

export default function TestHome() {
  const { prova, startTest } = useStudy();
  const { course } = useCourse();
  const THEMES = course.themes;
  const { colors } = useTheme();
  const shadow = useGlassShadow();
  const [selected, setSelected] = useState(THEMES[0].id);
  const [error, setError] = useState<string>();
  const capacity = useMemo(() => Object.fromEntries(THEMES.map((t) => [t.id, distinctTests(parseBank(t, course.patterns))])), [THEMES, course.patterns]);

  const start = async () => {
    try {
      setError(undefined);
      await startTest(selected);
      router.push({ pathname: '/[lang]/teste/prova', params: { lang: course.id } });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não foi possível montar a prova.');
    }
  };

  return (
    <Screen>
      <Card>
        <Txt variant="small" style={{ letterSpacing: 1 }}>{course.name.toUpperCase()} {course.variant.toUpperCase()} · A1 A C2</Txt>
        <Txt variant="heading">{TOTAL_QUESTIONS} questões · 3 alternativas · {SECONDS_PER_QUESTION} s cada</Txt>
        <Txt variant="muted">
          10 questões por nível (A1, A2, B1, B2, C1 e C2) e 5 de leitura. Marque uma alternativa e toque em Próxima. Quando o tempo acaba, a alternativa marcada é registrada; sem marcação, a questão conta como errada. Não dá para voltar.
        </Txt>
        <Txt variant="small">No fim, você vê o nível estimado e a explicação, em {course.review.language}, de cada questão. É um treino, não uma certificação oficial.</Txt>
      </Card>

      <SectionTitle title="Escolha o tema" />
      <View style={{ gap: space.sm }}>
        {THEMES.map((t) => {
          const on = t.id === selected;
          const taken = prova.taken[t.id] ?? 0;
          const cap = capacity[t.id];
          const fresh = Math.max(0, cap - (taken % cap));
          return (
            <Pressable
              key={t.id}
              testID={`tema-${t.id}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              accessibilityLabel={`${t.title}. ${t.subtitle}`}
              onPress={() => setSelected(t.id)}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: space.md,
                padding: space.md,
                minHeight: 64,
                borderRadius: radius.lg,
                backgroundColor: colors.card,
                borderWidth: on ? 2 : StyleSheet.hairlineWidth * 2,
                borderColor: on ? colors.primary2 : colors.border,
                opacity: pressed ? 0.85 : 1,
                ...shadow,
              })}>
              <GlassFill radius={radius.lg} />
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: on ? colors.primary : colors.chip, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={t.icon as IconName} size={21} color={on ? colors.primaryText : colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Txt variant="label">{t.title}</Txt>
                <Txt variant="small">{t.subtitle}</Txt>
                <Txt variant="small" style={{ color: colors.primary2 }}>
                  {taken === 0 ? `${cap} provas diferentes` : `${taken} ${taken === 1 ? 'prova feita' : 'provas feitas'} · ${fresh} inéditas no ciclo`}
                </Txt>
              </View>
              <Ionicons name={on ? 'radio-button-on' : 'radio-button-off'} size={22} color={on ? colors.primary2 : colors.textMuted} />
            </Pressable>
          );
        })}
      </View>
      {error ? <ErrorBox message={error} /> : null}
      <Button testID="comecar-prova" title="Começar prova" onPress={start} />

      {prova.results.length ? <SectionTitle title="Seus resultados" /> : null}
      {prova.results.slice(0, 10).map((r) => {
        const s = score(r.questions, r.answers);
        const theme = THEMES.find((t) => t.id === r.theme);
        return (
          <Card key={r.id} testID={`resultado-${r.id}`} onPress={() => router.push({ pathname: '/[lang]/teste/resultado/[id]', params: { lang: course.id, id: r.id } })} accessibilityLabel={`Resultado: ${theme?.title}, nível ${s.level}`}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt variant="label">
                {theme?.title ?? r.theme} · prova {r.number}
              </Txt>
              <Txt variant="label" style={{ color: colors.primary2 }}>{s.level}</Txt>
            </Row>
            <Txt variant="small">
              {dateFmt(r.finishedAt ?? r.startedAt)} · {s.total}/{r.questions.length} ({s.percent}%){r.early ? ' · encerrada antes do fim' : ''}
            </Txt>
          </Card>
        );
      })}
    </Screen>
  );
}
