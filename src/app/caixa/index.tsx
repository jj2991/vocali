import { router } from 'expo-router';
import { useState } from 'react';

import { filterNotes, notesDue, NOTE_TYPES, type InboxTab } from '@/domain/inbox';
import { STAGE_LABEL, stageOf } from '@/domain/srs';
import type { NoteType } from '@/domain/types';
import { archiveNote, deleteNote } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, EmptyState, ErrorBox, Field, Row, Screen, Txt } from '@/ui';
import { showAlert } from '@/ui/dialog';

const SOURCE: Record<string, string> = { manual: 'anotada por você', vocabulario: 'do vocabulário', jogo: 'de um jogo', leitura: 'de uma leitura', conversa: 'de uma conversa', demo: 'exemplo' };

export default function Inbox() {
  const { data, apply, now } = useApp();
  const [tab, setTab] = useState<InboxTab>('acervo');
  const [type, setType] = useState<NoteType | 'todos'>('todos');
  const [q, setQ] = useState('');
  const [error, setError] = useState<string>();
  const list = filterNotes(data.notes, tab, type, q);
  const due = notesDue(data.notes, now()).length;
  const act = async (fn: Parameters<typeof apply>[0]) => {
    const r = await apply(fn);
    setError(r.ok ? undefined : r.error);
  };

  return (
    <Screen fab>
      <Txt variant="muted">Tudo o que você descobre estudando vem para cá. É daqui que saem os seus exercícios, e o que você anotou volta para revisão na hora certa.</Txt>
      <Button title={due ? `Revisar ${due} ${due === 1 ? 'anotação' : 'anotações'}` : 'Nada para revisar agora'} testID="caixa-revisar" disabled={!due} onPress={() => router.push('/caixa/revisar')} />
      <Row wrap>
        <Chip label={`Acervo (${data.notes.filter((n) => !n.archived).length})`} selected={tab === 'acervo'} testID="caixa-acervo" onPress={() => setTab('acervo')} />
        <Chip label={`Arquivados (${data.notes.filter((n) => n.archived).length})`} selected={tab === 'arquivados'} testID="caixa-arquivados" onPress={() => setTab('arquivados')} />
      </Row>
      <Row wrap>
        <Chip label="Todos" selected={type === 'todos'} onPress={() => setType('todos')} />
        {(Object.keys(NOTE_TYPES) as NoteType[]).map((t) => (
          <Chip key={t} label={NOTE_TYPES[t].label} selected={type === t} testID={`filtro-${t}`} onPress={() => setType(t)} />
        ))}
      </Row>
      <Field label="Buscar" value={q} onChangeText={setQ} placeholder="Palavra, expressão…" returnKeyType="search" autoCapitalize="none" testID="caixa-busca" />
      {error ? <ErrorBox message={error} /> : null}
      {list.length === 0 ? (
        <EmptyState
          title={data.notes.length === 0 ? 'Sua Caixa está vazia' : 'Nada encontrado'}
          message={data.notes.length === 0 ? 'Anote uma palavra, expressão, regra, correção ou dúvida. Use o botão Anotar.' : 'Tente outro filtro ou busca.'}
        />
      ) : null}
      {list.map((n) => (
        <Card key={n.id}>
          <Txt variant="small" style={{ fontWeight: '700' }}>{NOTE_TYPES[n.type].label.toUpperCase()} · {STAGE_LABEL[stageOf(n.srs)]} · {SOURCE[n.source]}</Txt>
          <Txt variant="heading" testID={`nota-${n.front}`}>{n.front}</Txt>
          {n.back ? <Txt variant="muted">{n.back}</Txt> : null}
          <Row wrap>
            <Button kind="ghost" title="Editar" onPress={() => router.push({ pathname: '/caixa/nova', params: { id: n.id } })} />
            <Button kind="ghost" title={n.archived ? 'Desarquivar' : 'Arquivar'} testID={`arquivar-${n.id}`} onPress={() => act((d) => archiveNote(d, n.id, !n.archived))} />
            <Button
              kind="danger"
              title="Excluir"
              testID={`excluir-${n.id}`}
              onPress={() =>
                showAlert('Excluir anotação?', `"${n.front}" sai da Caixa e das revisões. Isso não pode ser desfeito.`, [
                  { text: 'Cancelar', style: 'cancel' },
                  { text: 'Excluir', style: 'destructive', onPress: () => act((d) => deleteNote(d, n.id)) },
                ])
              }
            />
          </Row>
        </Card>
      ))}
    </Screen>
  );
}
