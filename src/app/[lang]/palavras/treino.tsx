import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { radius, space } from '@/config/brand';
import { rng, shuffle } from '@/domain/proficiency';
import { useCourse } from '@/state/CourseProvider';
import { useStudy } from '@/state/StudyProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, ProgressBar, Row, Screen, Txt } from '@/ui';

/** Treino rápido: para cada palavra do pacote, escolher a tradução certa entre 4. */
export default function WordsQuiz() {
  const { packet: p } = useLocalSearchParams<{ packet: string }>();
  const n = Number(p) || 0;
  const { learnAll, recordQuiz } = useStudy();
  const { packet, speak } = useCourse();
  const { colors } = useTheme();
  const questions = useMemo(() => {
    const words = packet(n);
    const rand = rng(Date.now() % 2 ** 31);
    return shuffle(words, rand).map((w) => ({ word: w, options: shuffle([w.pt, ...shuffle(words.filter((x) => x.term !== w.term), rand).slice(0, 3).map((x) => x.pt)], rand) }));
  }, [n, packet]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState<string[]>([]);
  const done = i >= questions.length;

  if (done) {
    return (
      <Screen>
        <Card style={{ alignItems: 'center' }}>
          <Txt variant="small">RESULTADO DO TREINO</Txt>
          <Txt testID="treino-placar" variant="display">
            {right.length}/{questions.length}
          </Txt>
          <Txt variant="muted" style={{ textAlign: 'center' }}>
            {right.length === questions.length ? 'Perfeito! Todas marcadas como aprendidas.' : 'As que você acertou foram marcadas como aprendidas. Revise as outras e tente de novo.'}
          </Txt>
        </Card>
        <Button testID="treino-voltar" title="Voltar às palavras" onPress={() => router.back()} />
      </Screen>
    );
  }

  const q = questions[i];
  const next = async () => {
    const ok = picked === q.word.pt;
    const nextRight = ok ? [...right, q.word.term] : right;
    setRight(nextRight);
    setPicked(null);
    if (i + 1 >= questions.length) {
      await learnAll(n, nextRight);
      await recordQuiz(n, nextRight.length);
    }
    setI(i + 1);
  };

  return (
    <Screen footer={<Button testID="treino-continuar" title={i + 1 === questions.length ? 'Ver resultado' : 'Continuar'} disabled={picked == null} onPress={next} />}>
      <Txt variant="label">
        {i + 1} de {questions.length}
      </Txt>
      <ProgressBar value={i} max={questions.length} />
      <Card style={{ alignItems: 'center', paddingVertical: space.xl }}>
        <Txt variant="small">O que significa</Txt>
        <Row>
          <Txt testID="treino-termo" variant="title" style={{ textAlign: 'center' }}>
            {q.word.term}
          </Txt>
        </Row>
        <Pressable accessibilityRole="button" accessibilityLabel="Ouvir" onPress={() => speak(q.word.term)}>
          <Txt variant="small" style={{ color: colors.primary2 }}>{q.word.ipa ? `/${q.word.ipa}/ · ` : ''}ouvir</Txt>
        </Pressable>
      </Card>
      <View style={{ gap: space.sm }}>
        {q.options.map((o) => {
          const show = picked != null;
          const isRight = o === q.word.pt;
          const isPicked = o === picked;
          const border = show && isRight ? colors.success : show && isPicked ? colors.danger : colors.border;
          return (
            <Pressable
              key={o}
              accessibilityRole="button"
              disabled={show}
              onPress={() => setPicked(o)}
              style={{ padding: space.md, minHeight: 54, justifyContent: 'center', borderRadius: radius.md, backgroundColor: colors.card, borderWidth: show && (isRight || isPicked) ? 2 : StyleSheet.hairlineWidth * 2, borderColor: border }}>
              <Txt>{o}</Txt>
            </Pressable>
          );
        })}
      </View>
      {picked != null ? (
        <Card>
          <Txt style={{ fontWeight: '700', color: picked === q.word.pt ? colors.success : colors.danger }}>{picked === q.word.pt ? 'Certo!' : `Resposta: ${q.word.pt}`}</Txt>
          <Txt style={{ fontStyle: 'italic' }}>“{q.word.example}”</Txt>
          <Txt variant="small">{q.word.examplePt}</Txt>
        </Card>
      ) : null}
    </Screen>
  );
}
