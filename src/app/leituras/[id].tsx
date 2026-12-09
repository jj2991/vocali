import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { getSet } from '@/content/catalog';
import { getReading } from '@/content/readings';
import { findNoteDuplicate } from '@/domain/inbox';
import { addNote, answerReading } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, EmptyState, ErrorBox, Row, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';

export default function ReadingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, apply } = useApp();
  const { colors } = useTheme();
  const record = data.readings.find((r) => r.id === id);
  const reading = record ? getReading(record.readingId) : undefined;
  const [path, setPath] = useState<string[]>(['start']);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [error, setError] = useState<string>();

  if (!record || !reading) return <Screen><EmptyState title="Leitura não encontrada" message="Ela pode ter sido apagada." /></Screen>;

  const answered = !!record.answeredAt;
  const storyEnd = reading.nodes ? !reading.nodes.find((n) => n.id === path[path.length - 1])?.choices?.length : true;
  const set = getSet(reading.setId);

  const check = async () => {
    if (Object.keys(answers).length < reading.questions.length) return setError('Responda todas as perguntas.');
    const correct = reading.questions.filter((q, i) => answers[i] === q.answer).length;
    const r = await apply((d, t) => answerReading(d, record.id, correct, reading.questions.length, t));
    setError(r.ok ? undefined : r.error);
  };

  return (
    <Screen fab>
      <Stack.Screen options={{ title: reading.title }} />
      <Txt variant="title">{reading.title}</Txt>
      {reading.body ? (
        <Card>
          {reading.body.split('\n').map((line, i) => (
            <Txt key={i} style={{ lineHeight: 26 }}>{line}</Txt>
          ))}
        </Card>
      ) : null}
      {reading.nodes
        ? path.map((nid, depth) => {
            const node = reading.nodes!.find((n) => n.id === nid);
            if (!node) return null;
            const last = depth === path.length - 1;
            return (
              <Card key={`${nid}-${depth}`}>
                <Txt style={{ lineHeight: 26 }}>{node.text}</Txt>
                {last && node.choices?.map((c) => (
                  <Button key={c.to} kind="secondary" title={c.label} testID={`historia-${c.to}`} onPress={() => setPath([...path, c.to])} />
                ))}
              </Card>
            );
          })
        : null}

      {storyEnd ? (
        <>
          <SectionTitle title="Perguntas" />
          {reading.questions.map((q, i) => (
            <Card key={i}>
              <Txt variant="label">{q.q}</Txt>
              {q.options.map((o, j) => {
                const chosen = answered ? undefined : answers[i] === j;
                const right = answered && j === q.answer;
                return (
                  <Button
                    key={o}
                    kind={chosen || right ? 'primary' : 'secondary'}
                    title={`${right ? '✓ ' : ''}${o}`}
                    disabled={answered}
                    testID={`pergunta-${i}-${j}`}
                    onPress={() => setAnswers({ ...answers, [i]: j })}
                  />
                );
              })}
            </Card>
          ))}
          {answered ? (
            <Txt variant="heading" style={{ color: colors.success }} testID="leitura-resultado">{record.correct} de {record.total} certas</Txt>
          ) : (
            <Button title="Conferir respostas" testID="leitura-conferir" onPress={check} />
          )}
        </>
      ) : null}
      {error ? <ErrorBox message={error} /> : null}

      <SectionTitle title="Palavras do texto" />
      {reading.words.map((term) => {
        const w = set?.words.find((x) => x.term === term);
        if (!w) return null;
        const draft = { type: w.pos === 'expressão' ? ('expressao' as const) : ('vocabulario' as const), front: w.term, back: w.translation };
        const inBox = !!findNoteDuplicate(draft, data.notes);
        return (
          <Row key={term} style={{ justifyContent: 'space-between' }}>
            <Txt style={{ flex: 1 }}>{w.term} · <Txt variant="muted">{w.translation}</Txt></Txt>
            <Button kind="ghost" title={inBox ? '✓ Na Caixa' : 'Guardar'} disabled={inBox} onPress={async () => {
              const r = await apply((d, t) => addNote(d, draft, t, 'leitura'));
              setError(r.ok ? undefined : r.error);
            }} />
          </Row>
        );
      })}
    </Screen>
  );
}
