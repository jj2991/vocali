import { router } from 'expo-router';
import { useState } from 'react';

import { LEVEL_INFO } from '@/content/catalog';
import { STAGE_LABEL } from '@/domain/srs';
import { dailyCard, learnQueue, setProgress, shelfSets, totalsByStage } from '@/domain/vocab';
import { removeFromShelf } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, EmptyState, ErrorBox, ProgressBar, Row, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';
import { showAlert } from '@/ui/dialog';

export default function Vocabulary() {
  const { data, apply, now } = useApp();
  const [error, setError] = useState<string>();
  const t = now();
  const card = dailyCard(data.shelf, data.words, t);
  const sets = shelfSets(data.shelf);
  const totals = totalsByStage(data.words);

  return (
    <Screen fab>
      <Card>
        <Txt variant="small" style={{ fontWeight: '700' }}>VOCABULÁRIO DO DIA</Txt>
        {card.kind === 'vazio' ? (
          <Txt variant="muted">Coloque um conjunto na estante para começar.</Txt>
        ) : card.kind === 'revisar' ? (
          <>
            <Txt variant="heading" testID="vocab-dia">{card.due} {card.due === 1 ? 'palavra para revisar' : 'palavras para revisar'}</Txt>
            <Button title="Revisar agora" testID="vocab-revisar" onPress={() => router.push({ pathname: '/vocabulario/sessao', params: { tipo: 'review' } })} />
          </>
        ) : card.kind === 'aprender' ? (
          <>
            <Txt variant="heading" testID="vocab-dia">Nada para revisar. Que tal palavras novas?</Txt>
            <Button title="Aprender 10" testID="vocab-aprender-dia" onPress={() => router.push({ pathname: '/vocabulario/sessao', params: { tipo: 'learn', set: card.setId! } })} />
          </>
        ) : (
          <Txt variant="heading" testID="vocab-dia">Tudo em dia na sua estante.</Txt>
        )}
        <Txt variant="small">
          {STAGE_LABEL.aprendendo}: {totals.aprendendo} · {STAGE_LABEL.dominada}: {totals.dominada}
        </Txt>
      </Card>

      <SectionTitle title="Sua estante" action={<Button kind="ghost" title="+ Novo conjunto" testID="vocab-novo" onPress={() => router.push('/vocabulario/novo-conjunto')} />} />
      {error ? <ErrorBox message={error} /> : null}
      {sets.length === 0 ? (
        <EmptyState title="Estante vazia" message="Escolha um tema e um nível para montar seu primeiro conjunto." action={<Button title="Escolher conjunto" onPress={() => router.push('/vocabulario/novo-conjunto')} />} />
      ) : null}
      {sets.map((s) => {
        const p = setProgress(s, data.words, t);
        const hasNew = learnQueue(s, data.words, 1).length > 0;
        return (
          <Card key={s.id}>
            <Txt variant="heading">{s.theme}</Txt>
            <Txt variant="small">{s.level} · {LEVEL_INFO[s.level].name} · {p.total} palavras</Txt>
            <ProgressBar value={p.total - p.nova} max={p.total} label={`Progresso de ${s.theme}`} />
            <Txt variant="small" testID={`conjunto-progresso-${s.id}`}>
              {p.nova} novas · {p.aprendendo} aprendendo · {p.dominada} dominadas{p.due ? ` · ${p.due} para revisar` : ''}
            </Txt>
            <Row wrap>
              {hasNew ? (
                <Button title="Aprender 10" testID={`aprender-${s.id}`} onPress={() => router.push({ pathname: '/vocabulario/sessao', params: { tipo: 'learn', set: s.id } })} />
              ) : (
                <Button title="Fixar" kind="secondary" testID={`fixar-${s.id}`} onPress={() => router.push({ pathname: '/vocabulario/sessao', params: { tipo: 'review', set: s.id, todas: '1' } })} />
              )}
              <Button kind="secondary" title="Ver as palavras" testID={`ver-${s.id}`} onPress={() => router.push({ pathname: '/vocabulario/conjunto/[id]', params: { id: s.id } })} />
            </Row>
            <Button
              kind="ghost"
              title="Tirar da estante"
              onPress={() =>
                showAlert('Tirar da estante?', 'O conjunto sai da estante, mas o que você já estudou fica guardado.', [
                  { text: 'Cancelar', style: 'cancel' },
                  {
                    text: 'Tirar',
                    style: 'destructive',
                    onPress: async () => {
                      const r = await apply((d) => removeFromShelf(d, s.id));
                      setError(r.ok ? undefined : r.error);
                    },
                  },
                ])
              }
            />
          </Card>
        );
      })}
    </Screen>
  );
}
