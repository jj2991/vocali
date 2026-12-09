import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

import { answerRound, finalScore, GAME_MODES, makeRounds, MIN_DECK, startGame, timeUp, type GameMode, type GameState } from '@/domain/games';
import { shelfSets, studiedWords } from '@/domain/vocab';
import { newId } from '@/lib/id';
import { finishGame } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useConfirmLeave } from '@/ui/useConfirmLeave';
import { Button, Card, EmptyState, ErrorBox, ProgressBar, Row, Screen, Txt } from '@/ui';

export default function GameScreen() {
  const [run, setRun] = useState(0);
  return <GameMatch key={run} onAgain={() => setRun((r) => r + 1)} />;
}

function GameMatch({ onAgain }: { onAgain: () => void }) {
  const { modo } = useLocalSearchParams<{ modo?: string }>();
  const mode: GameMode = modo && modo in GAME_MODES ? (modo as GameMode) : 'partida';
  const info = GAME_MODES[mode];
  const { data, apply, now } = useApp();
  const gameId = useRef(newId('g')).current;
  const startedAt = useRef(now().getTime()).current;
  const [rounds] = useState(() => makeRounds(studiedWords(shelfSets(data.shelf), data.words), info.rounds ?? 200, Date.now() % 1000));
  const [state, setState] = useState<GameState>(() => startGame(mode));
  const [left, setLeft] = useState(info.seconds ?? 0);
  const [result, setResult] = useState<{ added: number } | null>(null);
  const [error, setError] = useState<string>();
  const [flash, setFlash] = useState<string>();

  useEffect(() => {
    if (!info.seconds || state.over) return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [info.seconds, state.over]);
  useEffect(() => {
    if (info.seconds && left <= 0 && !state.over) setState((s) => timeUp(s));
  }, [left, info.seconds, state.over]);

  const save = async (s: GameState) => {
    const r = await apply((d, t) =>
      finishGame(d, { gameId, mode, score: finalScore(s), rounds: s.index, mistakes: s.mistakes, seconds: Math.round((t.getTime() - startedAt) / 1000) }, t),
    );
    if (!r.ok) return setError(r.error);
    setError(undefined);
    setResult({ added: r.value });
  };

  useEffect(() => {
    if (state.over && !result && !error) save(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.over]);

  useConfirmLeave(state.index > 0 && !state.over, 'Sair da partida?', 'A partida não será registrada.', 'Continuar jogando');

  if (rounds.length === 0 || studiedWords(shelfSets(data.shelf), data.words).length < MIN_DECK && state.index === 0)
    return (
      <Screen>
        <EmptyState title="Baralho pequeno demais" message={`Aprenda pelo menos ${MIN_DECK} palavras para jogar.`} action={<Button title="Ir para o Vocabulário" onPress={() => router.replace('/vocabulario')} />} />
      </Screen>
    );

  if (state.over)
    return (
      <Screen>
        <Txt variant="title" testID="partida-fim">{mode === 'sobrevivencia' ? `Você sobreviveu a ${finalScore(state)} rodadas` : `${finalScore(state)} acertos`}</Txt>
        <Txt variant="muted">
          {result
            ? result.added
              ? `${result.added} ${result.added === 1 ? 'palavra errada foi' : 'palavras erradas foram'} para a sua Caixa.`
              : 'Nenhuma palavra nova para a Caixa.'
            : 'Salvando…'}
        </Txt>
        {error ? <ErrorBox message={error} onRetry={() => save(state)} /> : null}
        <Button title="Jogar de novo" testID="partida-de-novo" disabled={!result} onPress={onAgain} />
        <Button kind="secondary" title="Voltar" disabled={!result && !error} onPress={() => router.back()} />
      </Screen>
    );

  const round = rounds[state.index % rounds.length];
  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt variant="label">{info.title}</Txt>
        <Txt variant="label" testID="partida-placar">
          {mode === 'partida' ? `${state.index + 1}/${info.rounds}` : mode === 'cronometrado' ? `${left}s` : '♥'.repeat(Math.max(0, state.lives))} · {state.score} pts
        </Txt>
      </Row>
      {mode === 'partida' ? <ProgressBar value={state.index} max={info.rounds!} label="Rodadas" /> : null}
      {mode === 'cronometrado' ? <ProgressBar value={left} max={info.seconds!} label="Tempo restante" /> : null}
      <Card>
        <Txt variant="display" testID="partida-termo">{round.word.term}</Txt>
        <Txt variant="small">{round.word.pos}</Txt>
      </Card>
      {round.choices.map((c, i) => (
        <Button
          key={c}
          kind="secondary"
          title={c}
          testID={`partida-opcao-${i}`}
          onPress={() => {
            setFlash(c === round.word.translation ? 'Acertou!' : `Era: ${round.word.translation}`);
            setState((s) => answerRound(s, round, c, info.rounds ?? Infinity));
          }}
        />
      ))}
      {flash ? <Txt variant="muted">{flash}</Txt> : null}
    </Screen>
  );
}
