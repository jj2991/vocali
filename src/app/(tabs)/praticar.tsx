import { notesDue } from '@/domain/inbox';
import { dailyCard } from '@/domain/vocab';
import { useApp } from '@/state/AppProvider';
import { Screen, Txt } from '@/ui';
import { MenuRow, SectionTitle } from '@/ui/extra';

/** Ferramentas avulsas (na referência ficam no menu lateral). */
export default function Practice() {
  const { data, now } = useApp();
  const t = now();
  const card = dailyCard(data.shelf, data.words, t);
  const due = notesDue(data.notes, t).length;
  return (
    <Screen fab>
      <Txt variant="muted">A Jornada escolhe a próxima missão para você. Aqui você pratica por conta própria.</Txt>
      <SectionTitle title="Absorver (input)" />
      <MenuRow icon="book-outline" title="Vocabulário" subtitle={card.kind === 'revisar' ? `${card.due} para revisar` : 'Conjuntos por tema e nível'} href="/vocabulario" testID="praticar-vocabulario" />
      <MenuRow icon="game-controller-outline" title="Jogos do dia" subtitle="Partidas de 1 a 3 minutos" href="/jogos" testID="praticar-jogos" />
      <MenuRow icon="newspaper-outline" title="Leituras" subtitle="Textos, diálogos e histórias" href="/leituras" testID="praticar-leituras" />
      <SectionTitle title="Produzir" />
      <MenuRow icon="chatbubbles-outline" title="Conversar com IA" subtitle="Cenários e temas livres" href="/conversar" testID="praticar-conversar" />
      <MenuRow icon="create-outline" title="Exercícios" subtitle="Feitos a partir da sua Caixa" href="/exercicios" testID="praticar-exercicios" />
      <MenuRow icon="people-outline" title="Comunidade" subtitle="Troque mensagens com outros alunos" href="/comunidade" testID="praticar-comunidade" />
      <SectionTitle title="Guardar" />
      <MenuRow icon="file-tray-full-outline" title="Caixa de Descobertas" subtitle={due ? `${due} para revisar · ${data.notes.filter((n) => !n.archived).length} anotações` : `${data.notes.filter((n) => !n.archived).length} anotações`} href="/caixa" testID="praticar-caixa" />
      <MenuRow icon="journal-outline" title="Caderno" subtitle="Páginas livres por matéria" href="/caderno" testID="praticar-caderno" />
    </Screen>
  );
}
