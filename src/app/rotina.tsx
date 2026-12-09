import { router } from 'expo-router';
import { useState } from 'react';

import { BLOCK_INFO, WEEKDAYS, weeklyMinutes } from '@/domain/routine';
import type { BlockKind, Routine } from '@/domain/types';
import { newId } from '@/lib/id';
import { saveRoutine } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Banner, Button, Card, Chip, ErrorBox, Row, Screen, Txt } from '@/ui';
import { showAlert } from '@/ui/dialog';

const KINDS = Object.keys(BLOCK_INFO) as BlockKind[];
const MINUTES = [15, 30, 45];

/** Minha rotina: o molde da semana. Mudanças valem a partir de amanhã (confirmado). */
export default function RoutineEditor() {
  const { data, apply } = useApp();
  const [routine, setRoutine] = useState<Routine>(() => data.routine.current.map((d) => d.map((b) => ({ ...b }))));
  const [adding, setAdding] = useState<number | null>(null);
  const [error, setError] = useState<string>();
  const total = weeklyMinutes(routine);
  const blocks = routine.flat().length;

  const update = (day: number, fn: (list: Routine[number]) => Routine[number]) => setRoutine((r) => r.map((d, i) => (i === day ? fn(d) : d)));

  return (
    <Screen
      footer={
        <Button
          title="Salvar rotina"
          testID="rotina-salvar"
          onPress={async () => {
            const r = await apply((d, n) => saveRoutine(d, routine, n));
            if (!r.ok) return setError(r.error);
            showAlert('Rotina salva', 'As mudanças valem a partir de amanhã. O dia de hoje fica como está.');
            router.back();
          }}
        />
      }>
      <Banner text="Mudanças valem a partir de amanhã. O dia de hoje fica como está." />
      <Txt variant="muted">
        Nível {data.settings.level} · {blocks} blocos na semana · ~{Math.round(total / 7)} min/dia em média
      </Txt>
      {error ? <ErrorBox message={error} /> : null}
      {routine.map((list, day) => (
        <Card key={day}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Txt variant="heading">{WEEKDAYS[day]}</Txt>
            <Txt variant="small">{list.reduce((s, b) => s + b.minutes, 0)} min</Txt>
          </Row>
          {list.length === 0 ? <Txt variant="muted">Dia de descanso, e isso faz parte do plano.</Txt> : null}
          {list.map((b) => (
            <Card key={b.id} style={{ padding: 12 }}>
              <Txt variant="label">{b.kind}</Txt>
              <Txt variant="small">{b.title}</Txt>
              <Row wrap>
                {MINUTES.map((m) => (
                  <Chip key={m} label={`${m} min`} selected={b.minutes === m} onPress={() => update(day, (l) => l.map((x) => (x.id === b.id ? { ...x, minutes: m } : x)))} />
                ))}
                <Chip label="Remover" onPress={() => update(day, (l) => l.filter((x) => x.id !== b.id))} />
              </Row>
            </Card>
          ))}
          {adding === day ? (
            <Row wrap>
              {KINDS.map((k) => (
                <Chip
                  key={k}
                  testID={`rotina-add-${day}-${k}`}
                  label={k}
                  onPress={() => {
                    update(day, (l) => [...l, { id: newId('b'), kind: k, title: BLOCK_INFO[k].defaultTitle, minutes: 30 }]);
                    setAdding(null);
                  }}
                />
              ))}
            </Row>
          ) : (
            <Button kind="ghost" title="Adicionar bloco" testID={`rotina-adicionar-${day}`} onPress={() => setAdding(day)} />
          )}
        </Card>
      ))}
    </Screen>
  );
}
