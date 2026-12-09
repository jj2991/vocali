import { router } from 'expo-router';
import { useState } from 'react';

import { normalize } from '@/lib/text';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, EmptyState, Field, Row, Screen, Txt } from '@/ui';

export default function Notebook() {
  const { data } = useApp();
  const [subject, setSubject] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const subjects = [...new Set(data.notebook.map((p) => p.subject))].sort();
  const pages = data.notebook
    .filter((p) => !subject || p.subject === subject)
    .filter((p) => !q || normalize(`${p.title} ${p.body}`).includes(normalize(q)))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <Screen>
      <Txt variant="muted">Páginas livres para resumos de aula, listas e rascunhos, organizadas por matéria.</Txt>
      <Button title="Nova página" testID="caderno-nova" onPress={() => router.push({ pathname: '/caderno/[id]', params: { id: 'nova' } })} />
      {subjects.length ? (
        <Row wrap>
          <Chip label="Todas" selected={!subject} onPress={() => setSubject(null)} />
          {subjects.map((s) => <Chip key={s} label={s} selected={subject === s} onPress={() => setSubject(s)} />)}
        </Row>
      ) : null}
      {data.notebook.length ? <Field label="Buscar" value={q} onChangeText={setQ} returnKeyType="search" /> : null}
      {data.notebook.length === 0 ? <EmptyState title="Caderno vazio" message="Crie a primeira página." /> : null}
      {pages.map((p) => (
        <Card key={p.id} onPress={() => router.push({ pathname: '/caderno/[id]', params: { id: p.id } })} accessibilityLabel={`Abrir ${p.title}`}>
          <Txt variant="label" testID={`pagina-${p.title}`}>{p.title}</Txt>
          <Txt variant="small">{p.subject} · {new Date(p.updatedAt).toLocaleDateString('pt-BR')}</Txt>
          {p.body ? <Txt variant="muted" numberOfLines={2}>{p.body}</Txt> : null}
        </Card>
      ))}
    </Screen>
  );
}
