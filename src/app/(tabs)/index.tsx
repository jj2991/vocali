import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { getSet } from '@/content/catalog';
import { space } from '@/config/brand';
import { MISSION_INFO, missionsOfCycle, PHASES, WORLD } from '@/domain/journey';
import { missionHref } from '@/features/journey/missionHref';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Button, Card, Chip, ProgressBar, Row, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';

/** Jornada: fases → ciclos (tema) → 8 missões; uma por vez. */
export default function Journey() {
  const { data, snap, now } = useApp();
  const { colors } = useTheme();
  const j = snap.journey;
  const cur = j.current;
  const phase = cur?.phase ?? PHASES.length - 1;
  const [openCycle, setOpenCycle] = useState<number | null>(null);
  const phaseMissions = j.missions.filter((m) => m.phase === phase);
  const phaseDone = phaseMissions.filter((m) => m.doneAt).length;

  return (
    <Screen fab>
      <View style={{ gap: 2 }}>
        <Txt variant="small" style={{ letterSpacing: 1 }}>SUA JORNADA · {data.settings.language.toUpperCase()}</Txt>
        <Txt variant="title">{WORLD.name}</Txt>
        <Txt variant="muted">
          Nível {data.settings.level} · fase {phase + 1} de {PHASES.length} · ciclo {(cur?.cycle ?? 3) + 1} de 4
        </Txt>
      </View>

      {cur ? (
        <Card style={{ borderColor: colors.primary, borderWidth: 2 }}>
          <Txt variant="small" style={{ color: colors.primary, fontWeight: '700' }}>AGORA</Txt>
          <Txt variant="heading" testID="jornada-agora">{MISSION_INFO[cur.kind].title}</Txt>
          <Txt variant="muted">
            {cur.goal ? `${cur.progress ?? 0} de ${cur.goal} · ` : ''}
            {MISSION_INFO[cur.kind].minutes} min · {getSet(cur.setId)?.theme}
          </Txt>
          {cur.goal ? <ProgressBar value={cur.progress ?? 0} max={cur.goal} label="Progresso da missão" /> : null}
          <Button title="Começar" icon="▶" testID="jornada-comecar" onPress={() => router.push(missionHref(cur, data, now()))} />
          {(() => {
            const next = j.missions[j.missions.indexOf(cur) + 1];
            return next ? <Txt variant="small">A seguir · {MISSION_INFO[next.kind].title}</Txt> : null;
          })()}
        </Card>
      ) : (
        <Card>
          <Txt variant="heading">Etapa concluída!</Txt>
          <Txt variant="muted">A próxima etapa, {WORLD.next.name} ({WORLD.next.level}), abre quando o seu nível subir.</Txt>
        </Card>
      )}

      <SectionTitle title={`Fase ${phase + 1} de ${PHASES.length} · ${PHASES[phase].name}`} />
      <Txt variant="muted" testID="jornada-fase">
        {phaseDone} de {phaseMissions.length} feitas · faltam {phaseMissions.length - phaseDone} para o marco “{PHASES[phase].milestone}”.
      </Txt>
      <ProgressBar value={phaseDone} max={phaseMissions.length} label="Progresso da fase" />

      {[0, 1, 2, 3].map((c) => {
        const ms = missionsOfCycle(j, phase, c);
        const done = ms.filter((m) => m.doneAt).length;
        const isNow = cur?.phase === phase && cur.cycle === c;
        const open = openCycle === c || (openCycle === null && isNow);
        const setId = ms[0].setId;
        return (
          <Card key={c} onPress={() => setOpenCycle(open ? -1 : c)} accessibilityLabel={`Ciclo ${c + 1}`}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt variant="small" style={{ fontWeight: '700' }}>CICLO {c + 1}{isNow ? ' · O DE AGORA' : done === 8 ? ' · FEITO' : ' · DEPOIS'}</Txt>
              <Txt variant="small">{done} de 8</Txt>
            </Row>
            <Txt variant="heading">{getSet(setId)?.theme}</Txt>
            {open ? (
              <View style={{ gap: space.xs }}>
                {ms.map((m) => (
                  <Row key={m.index}>
                    <Ionicons
                      name={m.doneAt ? 'checkmark-circle' : m === cur ? 'play-circle' : 'ellipse-outline'}
                      size={18}
                      color={m.doneAt ? colors.success : m === cur ? colors.primary : colors.textMuted}
                    />
                    <Txt style={{ flex: 1 }}>{MISSION_INFO[m.kind].title}</Txt>
                  </Row>
                ))}
                {!done ? (
                  <Button kind="ghost" title="Trocar tema" testID={`trocar-tema-${c}`} onPress={() => router.push({ pathname: '/vocabulario/novo-conjunto', params: { ciclo: `${phase}-${c}` } })} />
                ) : null}
              </View>
            ) : null}
          </Card>
        );
      })}

      <SectionTitle title="Praticar por conta" />
      <Row wrap>
        <Chip label="Palavras novas" onPress={() => router.push('/vocabulario')} />
        <Chip label="Jogar" onPress={() => router.push('/jogos')} />
        <Chip label="Leitura" onPress={() => router.push('/leituras')} />
      </Row>

      <Card testID="desafio-semana">
        <Txt variant="small" style={{ fontWeight: '700' }}>ESTA SEMANA · DESAFIO</Txt>
        <Txt variant="muted">{snap.challenge.done} de 3 feitas · fecha no domingo</Txt>
        {snap.challenge.items.map((i) => (
          <Row key={i.label} style={{ justifyContent: 'space-between' }}>
            <Txt>{i.label}</Txt>
            <Txt variant="small">{i.value} de {i.goal}</Txt>
          </Row>
        ))}
      </Card>

      <Card onPress={() => router.push('/lumi')} accessibilityLabel="Ver a Lumi">
        <Row style={{ justifyContent: 'space-between' }}>
          <Txt variant="heading">Lumi · {snap.stage.stage.name}</Txt>
          <Txt variant="label" style={{ color: colors.accent }}>{snap.xp} XP</Txt>
        </Row>
        <Txt variant="small">Meta do dia: {snap.goal.current}/{snap.goal.xp} XP{snap.stage.next ? ` · ${snap.stage.toNext} XP até ${snap.stage.next.name}` : ''}</Txt>
        <ProgressBar value={snap.goal.current} max={snap.goal.xp} label="Meta do dia" />
      </Card>

      <SectionTitle title={`Marcos · ${j.milestones.length}`} />
      {j.milestones.length ? (
        j.milestones.map((m) => <Txt key={m.phase}>✦ {m.name}</Txt>)
      ) : (
        <Txt variant="muted">Ainda vazio. O primeiro marco entra quando a fase de agora fechar.</Txt>
      )}
      <Button kind="ghost" title="Como funciona" onPress={() => router.push('/tutorial')} />
    </Screen>
  );
}
