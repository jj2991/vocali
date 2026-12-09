import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { getSet, LEVEL_INFO } from '@/content/catalog';
import { findNoteDuplicate } from '@/domain/inbox';
import { STAGE_LABEL, stageOf } from '@/domain/srs';
import { addNote } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, EmptyState, ErrorBox, Row, Screen, Txt } from '@/ui';

export default function SetWords() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, apply } = useApp();
  const [error, setError] = useState<string>();
  const set = getSet(id);
  if (!set) return <Screen><EmptyState title="Conjunto não encontrado" message="Ele pode ter sido removido do catálogo." /></Screen>;

  return (
    <Screen fab>
      <Stack.Screen options={{ title: set.theme }} />
      <Txt variant="muted">{set.level} · {LEVEL_INFO[set.level].name} · {set.words.length} palavras</Txt>
      {error ? <ErrorBox message={error} /> : null}
      {set.words.map((w) => {
        const st = stageOf(data.words[w.id]);
        const draft = { type: w.pos === 'expressão' ? ('expressao' as const) : ('vocabulario' as const), front: w.term, back: w.translation };
        const inBox = !!findNoteDuplicate(draft, data.notes);
        return (
          <Card key={w.id}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt variant="heading" style={{ flex: 1 }}>{w.term}</Txt>
              <Chip label={STAGE_LABEL[st]} selected={st === 'dominada'} />
            </Row>
            <Txt>{w.translation} <Txt variant="small">· {w.pos}</Txt></Txt>
            <Txt variant="muted" style={{ fontStyle: 'italic' }}>{w.example}</Txt>
            <Button
              kind="ghost"
              testID={`guardar-${w.id}`}
              title={inBox ? '✓ Está na Caixa' : 'Guardar na Caixa'}
              disabled={inBox}
              onPress={async () => {
                const r = await apply((d, t) => addNote(d, draft, t, 'vocabulario'));
                setError(r.ok ? undefined : r.error);
              }}
            />
          </Card>
        );
      })}
    </Screen>
  );
}
