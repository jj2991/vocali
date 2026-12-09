import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { space } from '@/config/brand';
import { addDays, dayKey } from '@/domain/dates';
import { blockDoneOn } from '@/domain/plan';
import { blocksOn, WEEKDAYS_SHORT } from '@/domain/routine';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, Chip, Row, Screen, Txt } from '@/ui';

/** Semana (domingo a sábado) e Mês, com os blocos da rotina projetados no calendário. */
export default function Week() {
  const { data, now } = useApp();
  const { colors } = useTheme();
  const [view, setView] = useState<'semana' | 'mes'>('semana');
  const t = now();
  const start = view === 'semana' ? addDays(new Date(t.getFullYear(), t.getMonth(), t.getDate()), -t.getDay()) : new Date(t.getFullYear(), t.getMonth(), 1);
  const length = view === 'semana' ? 7 : new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  const days = Array.from({ length }, (_, i) => addDays(start, i));
  const fmt = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

  return (
    <Screen>
      <Row wrap>
        <Chip label="Semana" selected={view === 'semana'} onPress={() => setView('semana')} />
        <Chip label="Mês" testID="semana-mes" selected={view === 'mes'} onPress={() => setView('mes')} />
      </Row>
      <Txt variant="label">{fmt(days[0])} – {fmt(days[days.length - 1])}</Txt>
      <Button kind="secondary" title="Editar rotina" testID="semana-editar" onPress={() => router.push('/rotina')} />
      <View style={{ gap: space.sm }}>
        {days.map((d) => {
          const blocks = blocksOn(data.routine, d);
          const done = blocks.filter((b) => blockDoneOn(data.activities, b.id, dayKey(d))).length;
          const isToday = dayKey(d) === dayKey(t);
          return (
            <Card key={dayKey(d)} style={isToday ? { borderColor: colors.primary, borderWidth: 2 } : undefined}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Txt variant="label">{WEEKDAYS_SHORT[d.getDay()]} {d.getDate()}</Txt>
                <Txt variant="small">{blocks.length ? `${done}/${blocks.length}` : 'descanso'}</Txt>
              </Row>
              {blocks.map((b) => (
                <Txt key={b.id} variant="small">{b.kind} · {b.minutes} min</Txt>
              ))}
            </Card>
          );
        })}
      </View>
      <Txt variant="small">Levar para a agenda do celular e pausar a semana ficam para uma próxima versão (veja docs/melhorias-futuras.md).</Txt>
    </Screen>
  );
}
