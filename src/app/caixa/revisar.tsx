import { router } from 'expo-router';
import { useState } from 'react';

import { notesDue, NOTE_TYPES } from '@/domain/inbox';
import { reviewNote } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, EmptyState, ErrorBox, ProgressBar, Row, Screen, Txt } from '@/ui';

export default function ReviewNotes() {
  const { data, apply, now } = useApp();
  const [queue] = useState(() => notesDue(data.notes, now()).map((n) => n.id));
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [remembered, setRemembered] = useState(0);
  const [error, setError] = useState<string>();

  if (queue.length === 0)
    return (
      <Screen>
        <EmptyState title="Nada para revisar" message="Suas anotações voltam aqui na hora certa." action={<Button title="Ir para a Caixa" onPress={() => router.replace('/caixa')} />} />
      </Screen>
    );

  if (index >= queue.length)
    return (
      <Screen>
        <Txt variant="title" testID="revisao-fim">Revisão concluída</Txt>
        <Txt variant="muted">Você lembrou {remembered} de {queue.length}. As que você esqueceu voltam logo.</Txt>
        <Button title="Voltar" onPress={() => router.back()} />
      </Screen>
    );

  const note = data.notes.find((n) => n.id === queue[index]);
  const go = async (ok: boolean) => {
    if (!note) return setIndex(index + 1);
    const r = await apply((d, t) => reviewNote(d, note.id, ok, t));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    if (ok) setRemembered((x) => x + 1);
    setShown(false);
    setIndex(index + 1);
  };

  return (
    <Screen>
      <Txt variant="small">{index + 1} de {queue.length}</Txt>
      <ProgressBar value={index} max={queue.length} label="Andamento da revisão" />
      {note ? (
        <Card>
          <Txt variant="small" style={{ fontWeight: '700' }}>{NOTE_TYPES[note.type].label.toUpperCase()}</Txt>
          <Txt variant="title">{note.front}</Txt>
          {shown ? <Txt variant="muted" testID="revisao-verso">{note.back || 'Sem explicação anotada.'}</Txt> : null}
        </Card>
      ) : (
        <Txt variant="muted">Esta anotação foi removida.</Txt>
      )}
      {error ? <ErrorBox message={error} /> : null}
      {!shown && note ? (
        <Button title="Mostrar" testID="revisao-mostrar" onPress={() => setShown(true)} />
      ) : (
        <Row>
          <Button kind="secondary" title="Não lembrei" testID="revisao-nao" onPress={() => go(false)} />
          <Button title="Lembrei" testID="revisao-sim" onPress={() => go(true)} />
        </Row>
      )}
    </Screen>
  );
}
