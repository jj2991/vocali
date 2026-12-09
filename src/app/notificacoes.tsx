import { useEffect } from 'react';

import { markAchievementsSeen } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Card, EmptyState, Screen, Txt } from '@/ui';

export default function Notifications() {
  const { data, snap, apply } = useApp();
  const unlocked = snap.achievements.filter((a) => a.unlocked);
  const unseen = unlocked.filter((a) => !data.seenAchievements.includes(a.id)).map((a) => a.id);

  useEffect(() => {
    if (unseen.length) apply((d) => markAchievementsSeen(d, unseen));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const items = [
    ...unlocked.map((a) => ({ id: a.id, title: `Conquista: ${a.name}`, body: a.description, isNew: unseen.includes(a.id) })),
    ...snap.journey.milestones.map((m) => ({ id: `m-${m.phase}`, title: `Marco alcançado: ${m.name}`, body: new Date(m.at).toLocaleDateString('pt-BR'), isNew: false })),
  ];
  return (
    <Screen>
      {items.length === 0 ? <EmptyState title="Nada por aqui" message="Conquistas e marcos da Jornada aparecem aqui." /> : null}
      {items.map((i) => (
        <Card key={i.id}>
          <Txt variant="label">{i.isNew ? '● ' : ''}{i.title}</Txt>
          <Txt variant="small">{i.body}</Txt>
        </Card>
      ))}
    </Screen>
  );
}
