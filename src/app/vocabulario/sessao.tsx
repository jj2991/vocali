import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';

import { findWord, getSet } from '@/content/catalog';
import { answer, currentId, isFinished, startSession, type SessionProgress } from '@/domain/session';
import { choicesFor, learnQueue, reviewQueue, shelfSets, studiedWords, SESSION_SIZE } from '@/domain/vocab';
import { newId } from '@/lib/id';
import { addNote, answerWord, finishVocabSession } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { useConfirmLeave } from '@/ui/useConfirmLeave';
import { Button, Card, EmptyState, ErrorBox, ProgressBar, Row, Screen, Txt } from '@/ui';

export default function VocabSession() {
  const { tipo, set, todas } = useLocalSearchParams<{ tipo?: string; set?: string; todas?: string }>();
  const kind: 'learn' | 'review' = tipo === 'learn' ? 'learn' : 'review';
  const { data, apply, now } = useApp();
  const { colors } = useTheme();
  const sessionId = useRef(newId('s')).current;
  const startedAt = useRef(now()).current;

  // A fila é montada uma vez, ao abrir (respostas não mudam a fila no meio da sessão).
  const [progress, setProgress] = useState<SessionProgress>(() => {
    const t = now();
    const s = set ? getSet(set) : undefined;
    let ids: string[];
    if (kind === 'learn') ids = s ? learnQueue(s, data.words).map((w) => w.id) : [];
    else if (s && todas) ids = studiedWords([s], data.words).slice(0, SESSION_SIZE).map((w) => w.id);
    else ids = reviewQueue(s ? [s] : shelfSets(data.shelf), data.words, t).map((w) => w.id);
    return startSession(ids);
  });
  const [picked, setPicked] = useState<string>();
  const [error, setError] = useState<string>();
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const inProgress = progress.answered > 0 && !finished;
  useConfirmLeave(inProgress, 'Sair da sessão?', 'As respostas que você já deu ficam salvas.', 'Continuar estudando');

  const total = progress.queue.length;
  const id = currentId(progress);
  const entry = id ? findWord(id) : undefined;

  if (total === 0) {
    return (
      <Screen>
        <EmptyState
          title={kind === 'learn' ? 'Sem palavras novas aqui' : 'Nada para revisar agora'}
          message={kind === 'learn' ? 'Você já viu todas as palavras deste conjunto. Use "Fixar" ou escolha um novo conjunto.' : 'Volte mais tarde: as palavras aparecem para revisão na hora certa.'}
          action={<Button title="Voltar ao vocabulário" onPress={() => router.replace('/vocabulario')} />}
        />
      </Screen>
    );
  }

  const finish = async (pr: SessionProgress = progress) => {
    const unique = Object.keys(pr.firstRating);
    const correct = unique.filter((k) => pr.firstRating[k] !== 'errei').length;
    const s = set ? getSet(set) : undefined;
    const r = await apply((d, t) => {
      const setDone = kind === 'learn' && s ? learnQueue(s, d.words, 1).length === 0 : false;
      return finishVocabSession(
        d,
        {
          sessionId,
          kind,
          setId: set,
          learned: kind === 'learn' ? unique.length : 0,
          correct,
          total: unique.length,
          minutes: Math.max(1, Math.round((t.getTime() - startedAt.getTime()) / 60000)),
          setDone,
        },
        t,
      );
    });
    if (!r.ok) return setError(r.error);
    setError(undefined);
    setFinished(true);
  };

  if (finished) {
    const unique = Object.keys(progress.firstRating);
    const wrong = unique.filter((k) => progress.firstRating[k] === 'errei');
    return (
      <Screen>
        <Txt variant="title" testID="sessao-resultado">Sessão concluída!</Txt>
        <Txt variant="muted">
          {unique.length - wrong.length} de {unique.length} de primeira. {kind === 'learn' ? 'As palavras voltam para revisão na hora certa.' : 'As próximas revisões já foram agendadas.'}
        </Txt>
        {wrong.length ? <Txt variant="heading">Para reforçar</Txt> : null}
        {wrong.map((w) => {
          const word = findWord(w)?.word;
          if (!word) return null;
          const done = saved.has(w);
          return (
            <Card key={w}>
              <Txt variant="label">{word.term}</Txt>
              <Txt variant="muted">{word.translation}</Txt>
              <Button
                kind="secondary"
                title={done ? '✓ Na Caixa' : 'Guardar na Caixa'}
                disabled={done}
                onPress={async () => {
                  const r = await apply((d, t) => addNote(d, { type: word.pos === 'expressão' ? 'expressao' : 'vocabulario', front: word.term, back: word.translation }, t, 'vocabulario'));
                  if (r.ok) setSaved(new Set(saved).add(w));
                  else setError(r.error);
                }}
              />
            </Card>
          );
        })}
        {error ? <ErrorBox message={error} /> : null}
        <Button title="Voltar para a Jornada" testID="sessao-voltar" onPress={() => router.navigate('/')} />
        <Button kind="secondary" title="Ver vocabulário" onPress={() => router.replace('/vocabulario')} />
      </Screen>
    );
  }

  if (isFinished(progress)) {
    return (
      <Screen>
        <Txt variant="title">Quase lá</Txt>
        <Txt variant="muted">Suas respostas estão salvas. Falta registrar a sessão na Jornada.</Txt>
        {error ? <ErrorBox message={error} /> : null}
        <Button title="Tentar novamente" testID="sessao-concluir" onPress={() => finish()} />
      </Screen>
    );
  }

  if (!entry) return <Screen><ErrorBox message="Palavra não encontrada." /></Screen>;
  const word = entry.word;
  const choices = choicesFor(word, progress.index + total);

  const choose = async (c: string) => {
    if (picked) return;
    const right = c === word.translation;
    // A primeira resposta de cada palavra é a que agenda a revisão.
    if (!progress.firstRating[word.id]) {
      const r = await apply((d, t) => answerWord(d, word.id, right, t));
      if (!r.ok) return setError(r.error);
    }
    setError(undefined);
    setPicked(c);
  };

  const next = async () => {
    const right = picked === word.translation;
    const np = answer(progress, right ? 'bom' : 'errei');
    setProgress(np);
    setPicked(undefined);
    if (isFinished(np)) await finish(np);
  };

  return (
    <Screen
      footer={
        picked ? (
          <Button title={progress.index + 1 >= progress.queue.length && !(picked !== word.translation && !progress.requeued[word.id]) ? 'Concluir' : 'Continuar'} testID="sessao-continuar" onPress={next} />
        ) : null
      }>
      <Txt variant="small">
        {kind === 'learn' ? 'Palavras novas' : 'Revisão'} · {Math.min(progress.index + 1, total)} de {total}
      </Txt>
      <ProgressBar value={progress.index} max={total} label="Andamento da sessão" />
      <Card>
        <Txt variant="display" testID="sessao-termo">{word.term}</Txt>
        <Txt variant="small">{word.pos}</Txt>
        <Txt variant="muted" style={{ fontStyle: 'italic' }}>{word.example}</Txt>
      </Card>
      <Txt variant="label">O que significa?</Txt>
      {choices.map((c, i) => {
        const isRight = c === word.translation;
        const show = !!picked && (isRight || c === picked);
        return (
          <Button
            key={c}
            kind={show ? (isRight ? 'primary' : 'danger') : 'secondary'}
            title={`${show ? (isRight ? '✓ ' : '✗ ') : ''}${c}`}
            testID={`opcao-${i}`}
            disabled={!!picked && !show}
            onPress={() => choose(c)}
          />
        );
      })}
      {picked ? (
        <Row>
          <Txt style={{ color: picked === word.translation ? colors.success : colors.danger, fontWeight: '700' }} testID="sessao-feedback">
            {picked === word.translation ? 'Isso!' : `Resposta: ${word.translation}`}
          </Txt>
        </Row>
      ) : null}
      {error ? <ErrorBox message={error} /> : null}
    </Screen>
  );
}
