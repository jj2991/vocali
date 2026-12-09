import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';

import { NOTE_LIMITS, NOTE_TYPES } from '@/domain/inbox';
import type { NoteType } from '@/domain/types';
import { addNote, editNote } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Banner, Button, Chip, ErrorBox, Field, Row, Screen, Txt } from '@/ui';

export default function NewNote() {
  const { id, tipo } = useLocalSearchParams<{ id?: string; tipo?: string }>();
  const { data, apply } = useApp();
  const editing = id ? data.notes.find((n) => n.id === id) : undefined;
  const [type, setType] = useState<NoteType>(editing?.type ?? (tipo && tipo in NOTE_TYPES ? (tipo as NoteType) : 'vocabulario'));
  const [front, setFront] = useState(editing?.front ?? '');
  const [back, setBack] = useState(editing?.back ?? '');
  const [error, setError] = useState<string>();
  const [savedCount, setSavedCount] = useState(0);
  const backRef = useRef<TextInputInstance>(null);
  const frontRef = useRef<TextInputInstance>(null);
  const info = NOTE_TYPES[type];

  const save = async (keepOpen: boolean) => {
    const draft = { type, front, back };
    const r = await apply((d, t) => (editing ? editNote(d, editing.id, draft, t) : addNote(d, draft, t)));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    if (keepOpen) {
      setFront('');
      setBack('');
      setSavedCount((c) => c + 1);
      frontRef.current?.focus();
    } else router.back();
  };

  return (
    <Screen
      footer={
        <Row>
          {!editing ? (
            <Button kind="secondary" title="Anotar e continuar" testID="nota-continuar" onPress={() => save(true)} />
          ) : null}
          <Button title={editing ? 'Salvar' : 'Anotar'} testID="nota-salvar" onPress={() => save(false)} />
        </Row>
      }>
      <Stack.Screen options={{ title: editing ? 'Editar anotação' : 'Nova anotação' }} />
      {savedCount ? <Banner text={`${savedCount} ${savedCount === 1 ? 'anotação guardada' : 'anotações guardadas'}. Pode anotar a próxima.`} /> : null}
      <Txt variant="label">O que você quer guardar?</Txt>
      <Row wrap>
        {(Object.keys(NOTE_TYPES) as NoteType[]).map((t) => (
          <Chip key={t} label={NOTE_TYPES[t].label} selected={type === t} testID={`tipo-${t}`} onPress={() => setType(t)} />
        ))}
      </Row>
      <Txt variant="muted">{info.help}</Txt>
      <Field
        ref={frontRef}
        label={info.frontLabel}
        value={front}
        onChangeText={setFront}
        placeholder={info.frontPlaceholder}
        maxLength={NOTE_LIMITS.front}
        autoCapitalize="none"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => backRef.current?.focus()}
        testID="nota-frente"
        autoFocus={!editing}
      />
      <Field
        ref={backRef}
        label={`${info.backLabel} (opcional)`}
        value={back}
        onChangeText={setBack}
        placeholder={info.backPlaceholder}
        maxLength={NOTE_LIMITS.back}
        multiline
        testID="nota-verso"
        hint={`${back.length}/${NOTE_LIMITS.back}`}
      />
      {error ? <ErrorBox message={error} /> : null}
    </Screen>
  );
}
