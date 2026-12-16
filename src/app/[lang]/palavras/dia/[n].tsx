import { Stack, useLocalSearchParams } from 'expo-router';

import { DayWords } from '@/features/words/DayWords';
import { useStudy } from '@/state/StudyProvider';
import { EmptyState, Screen } from '@/ui';

export default function PastDay() {
  const { n } = useLocalSearchParams<{ n: string }>();
  const { words } = useStudy();
  const day = words.days[Number(n) - 1];
  return (
    <Screen>
      <Stack.Screen options={{ title: `Dia ${n}` }} />
      {day ? <DayWords packetIndex={day.packet} /> : <EmptyState title="Dia não encontrado" message="Volte para a lista de dias." />}
    </Screen>
  );
}
