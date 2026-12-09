import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { deliverExercise, saveExerciseAnswer } from '@/state/actions';
import type { Result } from '@/state/actions';
import type { UserData } from '@/domain/types';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Banner, Button, Card, EmptyState, ErrorBox, Field, Screen, Txt } from '@/ui';

export default function ExerciseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, apply } = useApp();
  const { colors } = useTheme();
  const ex = data.exercises.find((e) => e.id === id);
  const [answers, setAnswers] = useState<string[]>(() => ex?.items.map((i) => i.answer ?? '') ?? []);
  const [error, setError] = useState<string>();
  const [savedDraft, setSavedDraft] = useState(false);

  if (!ex) return <Screen><EmptyState title="Exercício não encontrado" message="Ele pode ter sido apagado." /></Screen>;
  const delivered = !!ex.deliveredAt;

  const saveAll = (d: UserData): Result => {
    let cur = d;
    for (let i = 0; i < answers.length; i++) {
      const r = saveExerciseAnswer(cur, ex.id, i, answers[i]);
      if ('error' in r) return r;
      cur = r.next;
    }
    return { next: cur, value: undefined };
  };

  return (
    <Screen
      footer={
        delivered ? (
          <Button title="Voltar aos exercícios" onPress={() => router.back()} />
        ) : (
          <Button
            title="Entregar"
            testID="exercicio-entregar"
            onPress={async () => {
              const r = await apply((d, t) => {
                const s = saveAll(d);
                return 'error' in s ? s : deliverExercise(s.next, ex.id, t);
              });
              setError(r.ok ? undefined : r.error);
            }}
          />
        )
      }>
      {delivered ? <Banner text="Entregue! Compare suas respostas com o que você anotou." /> : null}
      {savedDraft && !delivered ? <Banner text="Rascunho salvo." /> : null}
      {ex.items.map((it, i) => (
        <Card key={i}>
          <Txt variant="label">{i + 1}. {it.prompt}</Txt>
          {it.hint && !delivered ? <Txt variant="small">Dica: {it.hint}</Txt> : null}
          {delivered ? (
            <>
              <Txt testID={`resposta-${i}`}>Você: {it.answer}</Txt>
              {it.expected ? <Txt style={{ color: colors.success }}>Sua anotação: {it.expected}</Txt> : null}
            </>
          ) : (
            <Field
              label="Sua resposta"
              value={answers[i]}
              multiline
              testID={`exercicio-item-${i}`}
              onChangeText={(v) => setAnswers(answers.map((a, j) => (j === i ? v : a)))}
            />
          )}
        </Card>
      ))}
      {error ? <ErrorBox message={error} /> : null}
      {!delivered ? (
        <Button
          kind="secondary"
          title="Salvar rascunho"
          testID="exercicio-rascunho"
          onPress={async () => {
            const r = await apply((d) => saveAll(d));
            setError(r.ok ? undefined : r.error);
            setSavedDraft(r.ok);
          }}
        />
      ) : null}
    </Screen>
  );
}
