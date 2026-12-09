import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { deleteNotebookPage, saveNotebookPage } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, ErrorBox, Field, Row, Screen } from '@/ui';
import { showAlert } from '@/ui/dialog';

export default function NotebookPageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, apply } = useApp();
  const page = data.notebook.find((p) => p.id === id);
  const [title, setTitle] = useState(page?.title ?? '');
  const [subject, setSubject] = useState(page?.subject ?? '');
  const [body, setBody] = useState(page?.body ?? '');
  const [error, setError] = useState<string>();

  const save = async () => {
    const r = await apply((d, t) => saveNotebookPage(d, { id: page?.id, title, subject, body }, t));
    if (!r.ok) return setError(r.error);
    router.back();
  };

  return (
    <Screen
      footer={
        <Row>
          {page ? (
            <Button kind="danger" title="Excluir" onPress={() => showAlert('Excluir página?', 'Isso não pode ser desfeito.', [
              { text: 'Cancelar', style: 'cancel' },
              { text: 'Excluir', style: 'destructive', onPress: async () => {
                const r = await apply((d) => deleteNotebookPage(d, page.id));
                if (r.ok) router.back();
                else setError(r.error);
              } },
            ])} />
          ) : null}
          <Button title="Salvar" testID="pagina-salvar" onPress={save} />
        </Row>
      }>
      <Stack.Screen options={{ title: page ? page.title : 'Nova página' }} />
      <Field label="Título" value={title} onChangeText={setTitle} testID="pagina-titulo" returnKeyType="next" />
      <Field label="Matéria" value={subject} onChangeText={setSubject} placeholder="Geral" testID="pagina-materia" />
      <Field label="Conteúdo" value={body} onChangeText={setBody} multiline style={{ minHeight: 220 }} testID="pagina-corpo" />
      {error ? <ErrorBox message={error} /> : null}
    </Screen>
  );
}
