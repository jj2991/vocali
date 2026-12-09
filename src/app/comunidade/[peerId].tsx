import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { radius, space } from '@/config/brand';
import { PEERS } from '@/content/community';
import { sendMessage } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, Chip, EmptyState, ErrorBox, Field, Row, Screen, Txt } from '@/ui';

export default function PeerScreen() {
  const { peerId } = useLocalSearchParams<{ peerId: string }>();
  const { data, apply } = useApp();
  const { colors } = useTheme();
  const [text, setText] = useState('');
  const [error, setError] = useState<string>();
  const peer = PEERS.find((p) => p.id === peerId);
  if (!peer) return <Screen><EmptyState title="Aluno não encontrado" message="Este perfil não existe mais." /></Screen>;
  const thread = data.chats.find((c) => c.peerId === peer.id);

  const send = async () => {
    const r = await apply((d, t) => sendMessage(d, peer.id, text, t));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    setText('');
  };

  return (
    <Screen
      footer={
        <View style={{ gap: space.sm }}>
          <Field label={`Mensagem para ${peer.name}`} value={text} onChangeText={setText} testID="mensagem-texto" returnKeyType="send" submitBehavior="submit" onSubmitEditing={() => text.trim() && send()} />
          <Button title="Enviar" testID="mensagem-enviar" disabled={!text.trim()} onPress={send} />
        </View>
      }>
      <Stack.Screen options={{ title: peer.name }} />
      <Card>
        <Txt variant="heading">{peer.name}</Txt>
        <Txt variant="small">@{peer.handle} · fala {peer.speaks} · estuda {peer.studies}</Txt>
        {peer.bio ? <Txt variant="muted">{peer.bio}</Txt> : null}
        <Row wrap>{peer.interests.map((i) => <Chip key={i} label={i} />)}</Row>
      </Card>
      {!thread ? <Txt variant="muted">Diga oi! Escreva no idioma que vocês estão estudando.</Txt> : null}
      {thread?.messages.map((m) => (
        <View key={m.id} style={{ alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start', maxWidth: '85%', backgroundColor: m.from === 'me' ? colors.primary : colors.card, borderRadius: radius.lg, padding: space.md, borderWidth: m.from === 'me' ? 0 : 1, borderColor: colors.border }}>
          <Txt style={{ color: m.from === 'me' ? colors.primaryText : colors.text }}>{m.text}</Txt>
        </View>
      ))}
      {error ? <ErrorBox message={error} /> : null}
    </Screen>
  );
}
