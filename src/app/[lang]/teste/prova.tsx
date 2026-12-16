import { router, usePreventRemove } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { radius, space } from '@/config/brand';
import { SECONDS_PER_QUESTION, sectionLabel } from '@/domain/proficiency';
import { useCourse } from '@/state/CourseProvider';
import { useStudy } from '@/state/StudyProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, EmptyState, Loading, ProgressBar, Row, Screen, Txt } from '@/ui';
import { showAlert } from '@/ui/dialog';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function TestRunScreen() {
  const { prova, answer, finishEarly } = useStudy();
  const { colors } = useTheme();
  const { course } = useCourse();
  const run = prova.current;
  const [choice, setChoice] = useState<number | null>(null);
  const [left, setLeft] = useState(SECONDS_PER_QUESTION);
  const [doneId, setDoneId] = useState<string | null>(null);
  /** Encerrando (última questão ou botão Encerrar): evita mostrar a tela vazia antes de abrir o resultado. */
  const [finishing, setFinishing] = useState(false);
  const choiceRef = useRef<number | null>(null);
  const lock = useRef(false);

  const pick = (i: number) => {
    choiceRef.current = i;
    setChoice(i);
  };

  const advance = useCallback(async () => {
    if (lock.current) return;
    lock.current = true;
    if (run && run.index >= run.questions.length - 1) setFinishing(true);
    const next = await answer(choiceRef.current);
    if (!next.current) setDoneId(next.results[0]?.id ?? null);
  }, [answer, run]);

  // Nova questão: limpa a escolha e reinicia a contagem regressiva.
  const key = run ? `${run.id}:${run.index}` : '';
  useEffect(() => {
    if (!key) return;
    choiceRef.current = null;
    setChoice(null);
    lock.current = false;
    const deadline = Date.now() + SECONDS_PER_QUESTION * 1000;
    setLeft(SECONDS_PER_QUESTION);
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) {
        clearInterval(id);
        advance();
      }
    }, 250);
    return () => clearInterval(id);
  }, [key, advance]);

  useEffect(() => {
    if (doneId) router.replace({ pathname: '/[lang]/teste/resultado/[id]', params: { lang: course.id, id: doneId } });
  }, [doneId]);

  const endNow = async () => {
    lock.current = true;
    setFinishing(true);
    const next = await finishEarly(choiceRef.current);
    setDoneId(next.results[0]?.id ?? null);
  };

  const confirmEnd = () =>
    showAlert('Encerrar a prova?', 'A alternativa marcada agora é registrada e as questões que faltam contam como sem resposta.', [
      { text: 'Continuar a prova', style: 'cancel' },
      { text: 'Encerrar e ver resultado', style: 'destructive', onPress: endNow },
    ]);

  // Voltar do Android ou gesto: pede confirmação e encerra a prova.
  usePreventRemove(!!run && !doneId, () => confirmEnd());

  if (!run) {
    if (finishing || doneId) return <Loading />;
    return (
      <Screen>
        <EmptyState title="Nenhuma prova em andamento" message="Escolha um tema na aba Teste para começar." action={<Button title="Voltar" onPress={() => router.back()} />} />
      </Screen>
    );
  }

  const q = run.questions[run.index];
  if (!q) return null;
  const theme = course.themes.find((t) => t.id === run.theme);
  const urgent = left <= 10;

  return (
    <Screen
      footer={
        <Row style={{ gap: space.md }}>
          <View style={{ flex: 1 }}>
            <Button testID="encerrar-prova" kind="ghost" title="Encerrar" onPress={confirmEnd} />
          </View>
          <View style={{ flex: 2 }}>
            <Button testID="proxima" title={run.index === run.questions.length - 1 ? 'Concluir' : 'Próxima'} disabled={choice == null} onPress={advance} />
          </View>
        </Row>
      }>
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt testID="prova-posicao" variant="label">
          Questão {run.index + 1} de {run.questions.length} · {q.section === 'R' ? 'Leitura' : `Nível ${sectionLabel(q.section)}`}
        </Txt>
        <Txt testID="prova-relogio" accessibilityLabel={`${left} segundos restantes`} style={{ fontSize: 24, fontWeight: '800', fontVariant: ['tabular-nums'], color: urgent ? colors.danger : colors.text }}>
          00:{String(left).padStart(2, '0')}
        </Txt>
      </Row>
      <ProgressBar value={run.index} max={run.questions.length} label="Progresso da prova" />
      <Txt variant="small">{theme?.title}</Txt>
      <Card>
        <Txt testID="prova-enunciado" style={{ fontSize: 19, lineHeight: 27, fontWeight: '600' }}>
          {q.prompt}
        </Txt>
      </Card>
      <View style={{ gap: space.sm }} accessibilityRole="radiogroup">
        {q.options.map((o, i) => {
          const on = choice === i;
          return (
            <Pressable
              key={`${key}:${i}`}
              testID={`opcao-${i}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => pick(i)}
              style={({ pressed }) => ({
                flexDirection: 'row',
                gap: space.md,
                alignItems: 'center',
                padding: space.md,
                minHeight: 56,
                borderRadius: radius.md,
                backgroundColor: on ? colors.chip : colors.card,
                borderWidth: on ? 2 : StyleSheet.hairlineWidth * 2,
                borderColor: on ? colors.primary2 : colors.border,
                opacity: pressed ? 0.85 : 1,
              })}>
              <View style={{ width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? colors.primary : colors.cardAlt }}>
                <Txt style={{ fontWeight: '700', color: on ? colors.primaryText : colors.text }}>{LETTERS[i]}</Txt>
              </View>
              <Txt testID={`opcao-texto-${i}`} style={{ flex: 1, fontSize: 17 }}>{o}</Txt>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
