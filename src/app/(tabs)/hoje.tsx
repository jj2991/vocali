import { router } from 'expo-router';
import { useState } from 'react';

import { MISSION_INFO } from '@/domain/journey';
import { BLOCK_INFO } from '@/domain/routine';
import { missionHref } from '@/features/journey/missionHref';
import { completeBlock } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, Chip, ErrorBox, ProgressBar, Row, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';
import { showAlert } from '@/ui/dialog';

const TIPS = [
  'Hoje é dia de absorver. Se sobrar fôlego, 5 minutos de fala ou escrita ajudam a fixar.',
  'Produzir é o que mais fixa: tente dizer em voz alta uma frase nova.',
  'Errou? Anote na Caixa. É dela que saem os seus exercícios.',
];

export default function Today() {
  const { user, data, snap, apply, now } = useApp();
  const { colors } = useTheme();
  const [error, setError] = useState<string>();
  const t = now();
  const p = snap.today;
  const greeting = t.getHours() < 12 ? 'Bom dia' : t.getHours() < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <Screen fab>
      <Txt variant="small" style={{ letterSpacing: 1 }}>
        {t.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}
      </Txt>
      <Row wrap>
        <Chip label="Hoje" selected />
        <Chip label="Semana" testID="hoje-semana" onPress={() => router.push('/semana')} />
      </Row>
      <Txt variant="muted">
        {p.closed ? 'Dia fechado. Tudo feito por hoje!' : 'Seu plano está pronto. Comece pelo que está marcado Agora: o dia fecha quando tudo estiver feito.'}
      </Txt>
      <Txt variant="label" testID="hoje-contagem">
        {p.completed} de {p.total} concluídas{p.minutesLeft ? ` · faltam ${p.minutesLeft} min` : ''}
      </Txt>
      <ProgressBar value={p.completed} max={p.total} label="Plano do dia" />

      {p.mission ? (
        <Card style={{ borderColor: colors.primary, borderWidth: 2 }}>
          <Txt variant="small" style={{ color: colors.primary, fontWeight: '700' }}>{p.missionDoneToday ? 'PRÓXIMA MISSÃO' : 'AGORA'}</Txt>
          <Txt variant="heading">{MISSION_INFO[p.mission.kind].title}</Txt>
          <Txt variant="muted">
            {p.mission.goal ? `${p.mission.progress ?? 0} de ${p.mission.goal} · ` : ''}
            {snap.journey.missions.filter((m) => m.phase === p.mission!.phase && !m.doneAt).length} para o marco · {MISSION_INFO[p.mission.kind].minutes} min
          </Txt>
          <Button title="Começar" icon="▶" testID="hoje-comecar" onPress={() => router.push(missionHref(p.mission!, data, now()))} />
          <Button kind="ghost" title="Ver na Jornada" onPress={() => router.navigate('/')} />
        </Card>
      ) : null}

      <SectionTitle title={`Sua rotina de hoje · ${p.blocks.filter((b) => b.done).length} de ${p.blocks.length}`} />
      {p.blocks.length === 0 ? <Txt variant="muted">Dia de descanso, e isso faz parte do plano.</Txt> : null}
      {p.blocks.map(({ block, done }) => (
        <Card key={block.id}>
          <Txt variant="small" style={{ fontWeight: '700' }}>{block.kind} · {BLOCK_INFO[block.kind].label}</Txt>
          <Txt>{block.title}</Txt>
          <Txt variant="small">{block.minutes} min</Txt>
          {done ? (
            <Txt style={{ color: colors.success }} testID={`bloco-feito-${block.id}`}>✓ Concluído</Txt>
          ) : (
            <Row>
              <Button kind="secondary" title="Começar" onPress={() => router.push({ pathname: '/cronometro', params: { minutos: String(block.minutes) } })} />
              <Button
                title="Concluir"
                testID={`bloco-concluir-${block.id}`}
                onPress={async () => {
                  const r = await apply((d, n) => completeBlock(d, block.id, BLOCK_INFO[block.kind].category, block.minutes, n));
                  if (!r.ok) setError(r.error);
                }}
              />
            </Row>
          )}
        </Card>
      ))}
      {error ? <ErrorBox message={error} /> : null}

      <Card>
        <Txt variant="small" style={{ fontWeight: '700' }}>DICA</Txt>
        <Txt variant="muted">{TIPS[t.getDate() % TIPS.length]}</Txt>
        <Button kind="ghost" title="O que é input?" onPress={() => showAlert('Input e produção', 'Input é o que você absorve (ouvir, ler, assistir). Produção é o que você cria (falar, escrever). Um dia com os dois é um dia equilibrado.')} />
      </Card>

      {data.settings.mascotPresence !== 'discreto' ? (
        <Card onPress={() => router.push('/lumi')} accessibilityLabel="Abrir a tela da Lumi">
          <Txt variant="heading">
            {greeting}, {user?.name.split(' ')[0]}!
          </Txt>
          <Txt variant="muted">Lumi · {snap.stage.stage.name} · {snap.xp} XP</Txt>
          <ProgressBar value={snap.goal.current} max={snap.goal.xp} label="Meta do dia" />
          <Txt variant="small">{snap.goal.current}/{snap.goal.xp} XP hoje</Txt>
        </Card>
      ) : null}
    </Screen>
  );
}
