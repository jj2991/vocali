import { router } from 'expo-router';

import { streak, totalLearned } from '@/domain/study';
import { DayWords } from '@/features/words/DayWords';
import { useCourse, WORDS_PER_PACKET } from '@/state/CourseProvider';
import { useStudy } from '@/state/StudyProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Card, ProgressBar, Row, Screen, Txt } from '@/ui';
import { MenuRow, SectionTitle } from '@/ui/extra';

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

export default function WordsToday() {
  const { words, today } = useStudy();
  const { colors } = useTheme();
  const { course } = useCourse();
  const dayIndex = words.days.length - 1;
  const day = words.days[dayIndex];
  if (!day) return null;
  const learned = (words.learned[day.packet] ?? []).length;
  const seq = streak(words, today);
  const previous = words.days.slice(0, -1).map((d, i) => ({ ...d, n: i + 1 })).reverse();

  return (
    <Screen>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <Txt testID="palavras-dia" variant="heading">Dia {dayIndex + 1}</Txt>
          <Txt variant="small">{fmt(day.date)}</Txt>
        </Row>
        <Txt testID="palavras-progresso" variant="muted">
          {learned === WORDS_PER_PACKET ? 'Você aprendeu as 10 de hoje! Amanhã chegam palavras novas.' : `${learned} de ${WORDS_PER_PACKET} aprendidas hoje`}
        </Txt>
        <ProgressBar value={learned} max={WORDS_PER_PACKET} label="Palavras aprendidas hoje" />
        <Txt variant="small" style={{ color: colors.primary2 }}>
          {seq > 0 ? `${seq} ${seq === 1 ? 'dia completo seguido' : 'dias completos seguidos'} · ` : ''}
          {totalLearned(words)} aprendidas no total
        </Txt>
      </Card>
      <Txt variant="small">Toque na palavra para ver a tradução e um exemplo; no alto-falante, para ouvir. Marque o círculo quando aprender (ou acerte no treino).</Txt>
      <DayWords packetIndex={day.packet} />
      {previous.length ? <SectionTitle title="Dias anteriores" /> : null}
      {previous.map((d) => (
        <MenuRow
          key={d.date}
          testID={`dia-${d.n}`}
          icon="calendar-outline"
          title={`Dia ${d.n}`}
          subtitle={`${fmt(d.date)} · ${(words.learned[d.packet] ?? []).length}/${WORDS_PER_PACKET} aprendidas`}
          onPress={() => router.push({ pathname: '/[lang]/palavras/dia/[n]', params: { lang: course.id, n: String(d.n) } })}
        />
      ))}
    </Screen>
  );
}
