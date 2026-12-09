import { router } from 'expo-router';
import { useState } from 'react';

import { INTERESTS, PEERS, WEEK_THEME } from '@/content/community';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, EmptyState, Row, Screen, Txt } from '@/ui';
import { DemoNotice } from '@/ui/extra';

export default function Community() {
  const { data } = useApp();
  const [tab, setTab] = useState<'alunos' | 'mensagens'>('alunos');
  const [interest, setInterest] = useState<string | null>(null);
  const peers = PEERS.filter((p) => !interest || p.interests.includes(interest));

  return (
    <Screen fab>
      <DemoNotice text="Os alunos daqui são fictícios e as mensagens ficam só neste aparelho. Com um backend próprio, a comunidade passa a ser real." />
      <Card>
        <Txt variant="small" style={{ fontWeight: '700' }}>TEMA DA SEMANA</Txt>
        <Txt variant="heading">{WEEK_THEME.title}</Txt>
        <Txt variant="muted">{WEEK_THEME.prompt}</Txt>
      </Card>
      <Row wrap>
        <Chip label="Alunos" selected={tab === 'alunos'} onPress={() => setTab('alunos')} />
        <Chip label={`Mensagens (${data.chats.length})`} selected={tab === 'mensagens'} testID="comunidade-mensagens" onPress={() => setTab('mensagens')} />
        <Chip label={data.community.published ? 'Meu perfil (publicado)' : 'Criar meu perfil'} testID="comunidade-meu-perfil" onPress={() => router.push('/comunidade/meu-perfil')} />
      </Row>
      {tab === 'alunos' ? (
        <>
          <Row wrap>
            <Chip label="Todos" selected={!interest} onPress={() => setInterest(null)} />
            {INTERESTS.map((i) => (
              <Chip key={i} label={i} selected={interest === i} onPress={() => setInterest(i)} />
            ))}
          </Row>
          {peers.length === 0 ? <EmptyState title="Ninguém com esse interesse" message="Tente outro filtro." /> : null}
          {peers.map((p) => (
            <Card key={p.id} onPress={() => router.push({ pathname: '/comunidade/[peerId]', params: { peerId: p.id } })} accessibilityLabel={`Ver perfil de ${p.name}`}>
              <Txt variant="label" testID={`aluno-${p.id}`}>{p.name}</Txt>
              <Txt variant="small">Fala {p.speaks} · estuda {p.studies} · {p.activeDaysAgo === 0 ? 'ativo hoje' : `ativo há ${p.activeDaysAgo} d`}</Txt>
              {p.bio ? <Txt variant="muted">{p.bio}</Txt> : null}
            </Card>
          ))}
        </>
      ) : data.chats.length === 0 ? (
        <EmptyState title="Nenhuma conversa" message="Abra o perfil de um aluno e mande uma mensagem." action={<Button kind="secondary" title="Ver alunos" onPress={() => setTab('alunos')} />} />
      ) : (
        data.chats.map((c) => {
          const p = PEERS.find((x) => x.id === c.peerId);
          const last = c.messages[c.messages.length - 1];
          return (
            <Card key={c.peerId} onPress={() => router.push({ pathname: '/comunidade/[peerId]', params: { peerId: c.peerId } })} accessibilityLabel={`Conversa com ${p?.name}`}>
              <Txt variant="label">{p?.name ?? 'Aluno'}</Txt>
              <Txt variant="small" numberOfLines={1}>{last?.from === 'me' ? 'Você: ' : ''}{last?.text}</Txt>
            </Card>
          );
        })
      )}
    </Screen>
  );
}
