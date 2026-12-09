import { router } from 'expo-router';
import { useState } from 'react';

import { NOTE_TYPES } from '@/domain/inbox';
import { BALANCE_TARGET, periodStats, type Period } from '@/domain/progress';
import { stageOf, STAGE_LABEL } from '@/domain/srs';
import type { NoteType } from '@/domain/types';
import { totalsByStage } from '@/domain/vocab';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, ProgressBar, Row, Screen, Stat, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';

export default function Progress() {
  const { data, snap, now } = useApp();
  const [period, setPeriod] = useState<Period>('semana');
  const s = periodStats(data.activities, period, now());
  const target = BALANCE_TARGET[data.settings.level] ?? [80, 20];
  const measured = s.input + s.producao;
  const inputPct = measured ? Math.round((s.input / measured) * 100) : 0;
  const words = totalsByStage(data.words);
  const notes = data.notes.filter((n) => !n.archived);

  return (
    <Screen fab>
      <Row wrap>
        <Chip label="Esta semana" selected={period === 'semana'} testID="progresso-semana" onPress={() => setPeriod('semana')} />
        <Chip label="Este mês" selected={period === 'mes'} testID="progresso-mes" onPress={() => setPeriod('mes')} />
      </Row>
      <Row wrap>
        <Stat label="minutos de estudo" value={s.minutes} />
        <Stat label="dias com estudo" value={s.days} />
      </Row>
      <Row wrap>
        <Stat label="dias seguidos" value={snap.streak} />
        <Stat label="recorde" value={snap.record} />
      </Row>

      <Card>
        <Txt variant="heading">Equilíbrio</Txt>
        <Txt variant="muted">
          {measured ? `${inputPct}% absorvendo · ${100 - inputPct}% produzindo.` : 'Ainda sem atividades medidas neste período.'} Alvo para {data.settings.level}: {target[0]}/{target[1]}.
        </Txt>
        <ProgressBar value={inputPct} max={100} label="Parte de input" />
      </Card>

      <Card>
        <Txt variant="heading">Por área</Txt>
        {s.byArea.length === 0 ? <Txt variant="muted" testID="progresso-vazio">Nada registrado ainda. Comece pela Jornada.</Txt> : null}
        {s.byArea.map((a) => (
          <Row key={a.area} style={{ justifyContent: 'space-between' }}>
            <Txt>{a.area}</Txt>
            <Txt variant="label" testID={`area-${a.area}`}>{a.minutes} min</Txt>
          </Row>
        ))}
      </Card>

      <Card>
        <Txt variant="heading">Desafio da semana · {snap.challenge.done}/{snap.challenge.items.length}</Txt>
        {snap.challenge.items.map((i) => (
          <Txt key={i.label}>{i.value >= i.goal ? '✓' : '○'} {i.label} ({i.value}/{i.goal})</Txt>
        ))}
      </Card>

      <SectionTitle title="Retrato do que você sabe" />
      <Card>
        <Txt variant="label">Palavras</Txt>
        <Txt variant="muted" testID="retrato-palavras">
          {STAGE_LABEL.aprendendo}: {words.aprendendo} · {STAGE_LABEL.dominada}: {words.dominada}
        </Txt>
        <Txt variant="label">Caixa de Descobertas</Txt>
        {(Object.keys(NOTE_TYPES) as NoteType[]).map((t) => {
          const list = notes.filter((n) => n.type === t);
          if (!list.length) return null;
          const dom = list.filter((n) => stageOf(n.srs) === 'dominada').length;
          return <Txt key={t} variant="muted">{NOTE_TYPES[t].label}: {list.length} ({dom} dominadas)</Txt>;
        })}
        {notes.length === 0 ? <Txt variant="muted">Nenhuma anotação ainda.</Txt> : null}
      </Card>
      <Button kind="secondary" title="Ver XP e conquistas" onPress={() => router.push('/lumi')} />
    </Screen>
  );
}
