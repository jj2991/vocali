import { router } from 'expo-router';
import { useState } from 'react';

import { getSet } from '@/content/catalog';
import { generateReading, getReading, READING_KINDS, type ReadingKind } from '@/content/readings';
import { startReading } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, EmptyState, ErrorBox, Row, Screen, Txt } from '@/ui';
import { DemoNotice, SectionTitle } from '@/ui/extra';

export default function Readings() {
  const { data, apply } = useApp();
  const [kind, setKind] = useState<ReadingKind>('texto');
  const [setId, setSetId] = useState<string | null>(null);
  const [error, setError] = useState<string>();
  const read = data.readings.map((r) => r.readingId);

  const generate = async () => {
    const reading = generateReading(kind, setId, read);
    if (!reading) return setError('Ainda não há leitura deste tipo para este conjunto. Tente outro tipo ou conjunto.');
    const r = await apply((d, t) => startReading(d, reading.id, t));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    router.push({ pathname: '/leituras/[id]', params: { id: r.value } });
  };

  return (
    <Screen fab>
      <DemoNotice text="Na referência, a IA escreve a leitura no seu nível. Aqui as leituras vêm de uma pequena biblioteca original, por conjunto." />
      <Txt variant="label">Tipo</Txt>
      <Row wrap>
        {(Object.keys(READING_KINDS) as ReadingKind[]).map((k) => (
          <Chip key={k} label={READING_KINDS[k].label} selected={k === kind} testID={`leitura-tipo-${k}`} onPress={() => setKind(k)} />
        ))}
      </Row>
      <Txt variant="muted">{READING_KINDS[kind].description}</Txt>
      <Txt variant="label">Sobre qual conjunto?</Txt>
      <Row wrap>
        <Chip label="Qualquer um" selected={setId === null} onPress={() => setSetId(null)} />
        {data.shelf.map((s) => (
          <Chip key={s} label={getSet(s)?.theme ?? s} selected={setId === s} onPress={() => setSetId(s)} />
        ))}
      </Row>
      {error ? <ErrorBox message={error} /> : null}
      <Button title="Gerar leitura" testID="leitura-gerar" onPress={generate} />

      <SectionTitle title="Suas leituras" />
      {data.readings.length === 0 ? <EmptyState title="Nenhuma leitura ainda" message="Gere a primeira acima. Ela fica guardada aqui." /> : null}
      {data.readings.map((r) => {
        const reading = getReading(r.readingId);
        return (
          <Card key={r.id} onPress={() => router.push({ pathname: '/leituras/[id]', params: { id: r.id } })} accessibilityLabel={`Abrir ${reading?.title}`}>
            <Txt variant="label">{reading?.title ?? 'Leitura removida'}</Txt>
            <Txt variant="small">
              {reading ? READING_KINDS[reading.kind].label : ''} · {r.answeredAt ? `${r.correct}/${r.total} acertos` : 'perguntas pendentes'}
            </Txt>
          </Card>
        );
      })}
    </Screen>
  );
}
