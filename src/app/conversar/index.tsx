import { router } from 'expo-router';
import { useState } from 'react';

import { SCENARIOS, TONES, topicScenario, type Scenario, type Tone } from '@/content/conversations';
import { startConversation } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, ErrorBox, Field, Row, Screen, Txt } from '@/ui';
import { DemoNotice, SectionTitle } from '@/ui/extra';

export default function Conversations() {
  const { data, apply } = useApp();
  const [tone, setTone] = useState<Tone>('normal');
  const [topic, setTopic] = useState('');
  const [error, setError] = useState<string>();

  const start = async (s: Scenario) => {
    const r = await apply((d, t) => startConversation(d, s.id, tone, s.lines[0], t));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    router.push({ pathname: '/conversar/[id]', params: { id: r.value } });
  };

  return (
    <Screen fab>
      <DemoNotice text="Sem backend de IA, as falas seguem um roteiro e a correção usa regras simples para erros comuns." />
      <Txt variant="muted">A IA começa a conversa. Responda com as suas palavras: ao final, você vê o que dá para melhorar e guarda as correções na Caixa.</Txt>
      <Txt variant="label">Tom</Txt>
      <Row wrap>
        {(Object.keys(TONES) as Tone[]).map((t) => (
          <Chip key={t} label={TONES[t].label} selected={t === tone} testID={`tom-${t}`} onPress={() => setTone(t)} />
        ))}
      </Row>
      <Txt variant="small">{TONES[tone].description}</Txt>
      {error ? <ErrorBox message={error} /> : null}
      <SectionTitle title="Cenários" />
      {SCENARIOS.map((s) => (
        <Card key={s.id} onPress={() => start(s)} accessibilityLabel={`Começar: ${s.title}`}>
          <Txt variant="label" testID={`cenario-${s.id}`}>{s.title}</Txt>
          <Txt variant="small">{s.description}</Txt>
        </Card>
      ))}
      <SectionTitle title="Ou escolha um tema" />
      <Field label="Tema" value={topic} onChangeText={setTopic} placeholder="ex.: meu trabalho, futebol, viagens" returnKeyType="go" onSubmitEditing={() => topic.trim() && start(topicScenario(topic))} />
      <Button kind="secondary" title="Conversar sobre este tema" disabled={!topic.trim()} onPress={() => start(topicScenario(topic))} />
      {data.conversations.length ? <SectionTitle title="Conversas anteriores" /> : null}
      {data.conversations.slice(0, 10).map((c) => (
        <Card key={c.id} onPress={() => router.push({ pathname: '/conversar/[id]', params: { id: c.id } })} accessibilityLabel="Abrir conversa">
          <Txt variant="label">{(SCENARIOS.find((s) => s.id === c.scenarioId)?.title ?? c.scenarioId.replace('tema:', ''))}</Txt>
          <Txt variant="small">{new Date(c.startedAt).toLocaleDateString('pt-BR')} · {c.turns.filter((t) => t.from === 'me').length} turnos · {c.finishedAt ? 'encerrada' : 'em andamento'}</Txt>
        </Card>
      ))}
    </Screen>
  );
}
