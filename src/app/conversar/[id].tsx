import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { REQUIRED_TURNS, SCENARIOS, topicScenario } from '@/content/conversations';
import { radius, space } from '@/config/brand';
import { correctAll } from '@/domain/conversation';
import { findNoteDuplicate } from '@/domain/inbox';
import { addConversationTurn, addNote, finishConversation } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Banner, Button, Card, EmptyState, ErrorBox, Field, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';

export default function ConversationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, apply } = useApp();
  const { colors } = useTheme();
  const [text, setText] = useState('');
  const [error, setError] = useState<string>();
  const c = data.conversations.find((x) => x.id === id);
  if (!c) return <Screen><EmptyState title="Conversa não encontrada" message="Ela pode ter sido apagada." /></Screen>;

  const scenario = SCENARIOS.find((s) => s.id === c.scenarioId) ?? topicScenario(c.scenarioId.replace(/^tema:/, ''));
  const mine = c.turns.filter((t) => t.from === 'me');
  const done = !!c.finishedAt;
  const corrections = done ? correctAll(mine.map((t) => t.text)) : [];

  const send = async () => {
    const reply = scenario.lines[mine.length + 1] ?? null;
    const r = await apply((d, t) => addConversationTurn(d, c.id, text, reply, t));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    setText('');
  };

  return (
    <Screen
      footer={
        done ? null : (
          <View style={{ gap: space.sm }}>
            <Field label="Sua resposta" value={text} onChangeText={setText} placeholder="Escreva em inglês…" testID="conversa-texto" returnKeyType="send" submitBehavior="submit" onSubmitEditing={() => text.trim() && send()} />
            <Button title="Enviar" testID="conversa-enviar" disabled={!text.trim()} onPress={send} />
          </View>
        )
      }>
      <Stack.Screen options={{ title: scenario.title }} />
      <Txt variant="small" testID="conversa-turnos">{mine.length} de {REQUIRED_TURNS} turnos{mine.length >= REQUIRED_TURNS ? ' · missão cumprida ao encerrar' : ''}</Txt>
      {c.turns.map((m) => (
        <View
          key={m.id}
          style={{
            alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
            maxWidth: '85%',
            backgroundColor: m.from === 'me' ? colors.primary : colors.card,
            borderRadius: radius.lg,
            padding: space.md,
            borderWidth: m.from === 'me' ? 0 : 1,
            borderColor: colors.border,
          }}>
          <Txt style={{ color: m.from === 'me' ? colors.primaryText : colors.text }}>{m.text}</Txt>
        </View>
      ))}
      {error ? <ErrorBox message={error} /> : null}
      {!done && mine.length > 0 ? (
        <Button
          kind={mine.length >= REQUIRED_TURNS ? 'primary' : 'ghost'}
          title={mine.length >= REQUIRED_TURNS ? 'Encerrar e ver correções' : 'Encerrar agora'}
          testID="conversa-encerrar"
          onPress={async () => {
            const r = await apply((d, t) => finishConversation(d, c.id, t));
            setError(r.ok ? undefined : r.error);
          }}
        />
      ) : null}
      {done ? (
        <>
          <Banner text={mine.length >= REQUIRED_TURNS ? 'Conversa encerrada. Boa!' : `Conversa encerrada com ${mine.length} turnos (a missão pede ${REQUIRED_TURNS}).`} />
          <SectionTitle title="Correções" />
          {corrections.length === 0 ? <Txt variant="muted" testID="conversa-sem-correcoes">Nada a corrigir pelas regras de demonstração.</Txt> : null}
          {corrections.map((k) => {
            const draft = { type: 'correcao' as const, front: `"${k.original}" → "${k.fixed}"`, back: k.why };
            const inBox = !!findNoteDuplicate(draft, data.notes);
            return (
              <Card key={draft.front}>
                <Txt variant="label">{draft.front}</Txt>
                <Txt variant="muted">{k.why}</Txt>
                <Button kind="secondary" title={inBox ? '✓ Na Caixa' : 'Guardar na Caixa'} disabled={inBox} testID={`guardar-correcao-${k.original}`} onPress={async () => {
                  const r = await apply((d, t) => addNote(d, draft, t, 'conversa'));
                  setError(r.ok ? undefined : r.error);
                }} />
              </Card>
            );
          })}
        </>
      ) : null}
    </Screen>
  );
}
