import { useState } from 'react';

import { dayKey, addDays } from '@/domain/dates';
import { GOALS, STAGES, XP_RULES } from '@/domain/xp';
import type { DailyGoal } from '@/domain/types';
import { updateSettings } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, Chip, ErrorBox, ProgressBar, Row, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';

const RULES: [string, number][] = [
  ['Tarefa do dia (missão ou rotina)', XP_RULES.task],
  ['Fechar o dia', XP_RULES.dayClosed],
  ['Dia equilibrado (absorver e produzir)', XP_RULES.balancedDay],
  ['Entregar exercício', XP_RULES.exercise],
  ['Partida dos jogos', XP_RULES.game],
  ['Sessão de vocabulário', XP_RULES.vocabSession],
  ['Anotar na Caixa', XP_RULES.noteAdded],
  ['Revisar anotação', XP_RULES.noteReviewed],
  ['Bater a meta do dia (bônus)', XP_RULES.goalBonus],
];

/** Mascote próprio (Lumi, um vagalume): estágios, meta diária, semana, conquistas e extrato de XP. */
export default function Lumi() {
  const { data, snap, apply, now } = useApp();
  const { colors } = useTheme();
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState<string>();
  const t = now();
  const st = snap.stage;
  const week = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
  const studied = new Set(data.activities.map((a) => dayKey(a.at)));
  const ledger = [...snap.ledger].reverse();

  return (
    <Screen>
      <Card style={{ alignItems: 'center' }}>
        <Txt variant="display">✦</Txt>
        <Txt variant="title" testID="lumi-estagio">{st.stage.name}</Txt>
        <Txt variant="muted">{st.stage.motto}</Txt>
        <Txt variant="heading" testID="lumi-xp">{snap.xp} XP</Txt>
        {st.next ? (
          <>
            <ProgressBar value={snap.xp - st.stage.from} max={st.next.from - st.stage.from} label="Até o próximo estágio" />
            <Txt variant="small">Faltam {st.toNext} XP para {st.next.name}</Txt>
          </>
        ) : (
          <Txt variant="small">Último estágio alcançado!</Txt>
        )}
      </Card>

      <Card>
        <Txt variant="heading">Meta do dia: {snap.goal.current}/{snap.goal.xp} XP</Txt>
        <ProgressBar value={snap.goal.current} max={snap.goal.xp} label="Meta do dia" />
        <Row wrap>
          {(Object.keys(GOALS) as DailyGoal[]).map((g) => (
            <Chip
              key={g}
              label={`${GOALS[g].label} · ${GOALS[g].xp}`}
              selected={data.settings.dailyGoal === g}
              testID={`meta-${g}`}
              onPress={async () => {
                const r = await apply((d) => updateSettings(d, { dailyGoal: g }));
                setError(r.ok ? undefined : r.error);
              }}
            />
          ))}
        </Row>
        <Txt variant="small">{GOALS[data.settings.dailyGoal].hint}. Bônus não contam para a meta.</Txt>
        {error ? <ErrorBox message={error} /> : null}
      </Card>

      <Card>
        <Txt variant="heading">Últimos 7 dias · {snap.streak} {snap.streak === 1 ? 'dia seguido' : 'dias seguidos'}</Txt>
        <Row style={{ justifyContent: 'space-between' }}>
          {week.map((d) => (
            <Txt key={dayKey(d)} style={{ color: studied.has(dayKey(d)) ? colors.primary : colors.textMuted, fontWeight: '700' }}>
              {studied.has(dayKey(d)) ? '●' : '○'}
            </Txt>
          ))}
        </Row>
        <Txt variant="small">Pérolas (semanas com desafio cumprido): {snap.pearls}</Txt>
      </Card>

      <SectionTitle title={`Conquistas · ${snap.achievements.filter((a) => a.unlocked).length}/${snap.achievements.length}`} />
      {snap.achievements.map((a) => (
        <Card key={a.id}>
          <Txt variant="label" style={{ color: a.unlocked ? colors.primary : colors.text }}>{a.unlocked ? '★ ' : ''}{a.secret && !a.unlocked ? 'Conquista secreta' : a.name}</Txt>
          <Txt variant="small">{a.secret && !a.unlocked ? 'Continue estudando para descobrir.' : a.description}</Txt>
          {!a.unlocked && a.goal > 1 ? <ProgressBar value={a.current} max={a.goal} label={a.name} /> : null}
        </Card>
      ))}

      <SectionTitle title="Como ganhar XP" />
      <Card>
        {RULES.map(([label, v]) => (
          <Row key={label} style={{ justifyContent: 'space-between' }}>
            <Txt style={{ flex: 1 }}>{label}</Txt>
            <Txt variant="label">+{v}</Txt>
          </Row>
        ))}
        <Txt variant="small">Estágios: {STAGES.map((s) => `${s.name} (${s.from})`).join(' · ')}</Txt>
      </Card>

      <SectionTitle title="Histórico de XP" />
      {(showAll ? ledger : ledger.slice(0, 10)).map((e) => (
        <Row key={e.id} style={{ justifyContent: 'space-between' }}>
          <Txt variant="small" style={{ flex: 1 }}>{new Date(e.at).toLocaleDateString('pt-BR')} · {e.reason}</Txt>
          <Txt variant="label">+{e.amount}</Txt>
        </Row>
      ))}
      {ledger.length > 10 && !showAll ? <Button kind="ghost" title="Ver tudo" onPress={() => setShowAll(true)} /> : null}
    </Screen>
  );
}
