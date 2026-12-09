import { router } from 'expo-router';

import { GAME_MODES, MIN_DECK, type GameMode } from '@/domain/games';
import { shelfSets, studiedWords } from '@/domain/vocab';
import { useApp } from '@/state/AppProvider';
import { Button, Card, EmptyState, Screen, Txt } from '@/ui';

export default function Games() {
  const { data } = useApp();
  const deck = studiedWords(shelfSets(data.shelf), data.words);
  const played = data.activities.filter((a) => a.type === 'game').slice(-5).reverse();

  return (
    <Screen fab>
      <Txt variant="muted">Partidas de 1 a 3 minutos com as palavras que você já viu. Errar aqui enche a sua Caixa: cada erro vira uma anotação para revisar.</Txt>
      {deck.length < MIN_DECK ? (
        <EmptyState
          title="Baralho pequeno demais"
          message={`Aprenda pelo menos ${MIN_DECK} palavras no Vocabulário para liberar os jogos.`}
          action={<Button title="Ir para o Vocabulário" onPress={() => router.push('/vocabulario')} />}
        />
      ) : (
        <Txt variant="small">Baralho: {deck.length} palavras da sua estante.</Txt>
      )}
      {(Object.keys(GAME_MODES) as GameMode[]).map((m) => (
        <Card key={m}>
          <Txt variant="heading">{GAME_MODES[m].title}</Txt>
          <Txt variant="muted">{GAME_MODES[m].description}</Txt>
          <Button title="Jogar" testID={`jogar-${m}`} disabled={deck.length < MIN_DECK} onPress={() => router.push({ pathname: '/jogos/partida', params: { modo: m } })} />
        </Card>
      ))}
      {played.length ? <Txt variant="heading">Últimas partidas</Txt> : null}
      {played.map((a) => (
        <Txt key={a.id} variant="small">
          {new Date(a.at).toLocaleDateString('pt-BR')} · {GAME_MODES[(a.meta?.mode as GameMode) ?? 'partida']?.title ?? 'Partida'} · {String(a.meta?.score ?? 0)} pontos
        </Txt>
      ))}
    </Screen>
  );
}
