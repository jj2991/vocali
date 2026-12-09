import { router } from 'expo-router';
import { useState } from 'react';

import { buildExercise } from '@/domain/exercises';
import { createExercise } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, EmptyState, ErrorBox, Screen, Txt } from '@/ui';
import { DemoNotice, SectionTitle } from '@/ui/extra';

export default function Exercises() {
  const { data, apply } = useApp();
  const [error, setError] = useState<string>();
  const active = data.notes.filter((n) => !n.archived).length;
  const pending = data.exercises.find((e) => !e.deliveredAt);

  const generate = async () => {
    const used = data.exercises.flatMap((e) => e.items.map((i) => i.noteId));
    const r = await apply((d, t) => createExercise(d, buildExercise(d.notes, used, t.getTime() % 997), t));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    router.push({ pathname: '/exercicios/[id]', params: { id: r.value } });
  };

  return (
    <Screen fab>
      <Txt variant="muted">Exercícios feitos sob medida a partir do que você anotou na Caixa de Descobertas. Entregar vale +25 XP.</Txt>
      <DemoNotice text="Sem IA, cada anotação vira um enunciado por modelo e você compara sua resposta com o que anotou. Com um backend de IA, a correção passa a ser automática." />
      {active === 0 ? (
        <EmptyState title="Sua Caixa está vazia" message="Anote algo na Caixa de Descobertas para gerar o primeiro exercício." action={<Button title="Anotar" onPress={() => router.push('/caixa/nova')} />} />
      ) : pending ? (
        <Card>
          <Txt variant="heading">Você tem um exercício em andamento</Txt>
          <Button title="Continuar" testID="exercicio-continuar" onPress={() => router.push({ pathname: '/exercicios/[id]', params: { id: pending.id } })} />
        </Card>
      ) : (
        <Button title="Gerar exercício" testID="exercicio-gerar" onPress={generate} />
      )}
      {error ? <ErrorBox message={error} /> : null}
      <SectionTitle title="Entregues" />
      {data.exercises.filter((e) => e.deliveredAt).length === 0 ? <Txt variant="muted">Nenhum ainda.</Txt> : null}
      {data.exercises
        .filter((e) => e.deliveredAt)
        .map((e) => (
          <Card key={e.id} onPress={() => router.push({ pathname: '/exercicios/[id]', params: { id: e.id } })} accessibilityLabel="Ver exercício entregue">
            <Txt variant="label">{new Date(e.deliveredAt!).toLocaleDateString('pt-BR')} · {e.items.length} itens</Txt>
          </Card>
        ))}
    </Screen>
  );
}
