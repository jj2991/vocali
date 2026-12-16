import { router } from 'expo-router';

import { useCourse, WORDS_PER_PACKET } from '@/state/CourseProvider';
import { useStudy } from '@/state/StudyProvider';
import { Button } from '@/ui';
import { WordCard } from './WordCard';

/** As 10 palavras de um pacote, com o botão de treino. */
export function DayWords({ packetIndex }: { packetIndex: number }) {
  const { words, toggleLearned } = useStudy();
  const { course, packet } = useCourse();
  const list = packet(packetIndex);
  const learned = words.learned[packetIndex] ?? [];
  return (
    <>
      {list.map((w, i) => (
        <WordCard key={w.term} word={w} index={i} learned={learned.includes(w.term)} onToggle={() => toggleLearned(packetIndex, w.term)} />
      ))}
      <Button testID="treinar" title={`Treinar estas ${WORDS_PER_PACKET}`} onPress={() => router.push({ pathname: '/[lang]/palavras/treino', params: { lang: course.id, packet: String(packetIndex) } })} />
    </>
  );
}
