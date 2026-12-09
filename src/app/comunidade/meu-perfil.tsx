import { router } from 'expo-router';
import { useState } from 'react';

import { INTERESTS } from '@/content/community';
import { updateCommunityProfile } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Chip, ErrorBox, Field, Row, Screen, Txt } from '@/ui';
import { DemoNotice } from '@/ui/extra';

export default function MyCommunityProfile() {
  const { data, apply } = useApp();
  const [bio, setBio] = useState(data.community.bio);
  const [speaks, setSpeaks] = useState(data.community.speaks);
  const [interests, setInterests] = useState<string[]>(data.community.interests);
  const [error, setError] = useState<string>();

  const save = async (published: boolean) => {
    if (published && interests.length === 0) return setError('Escolha pelo menos um interesse.');
    const r = await apply((d) => updateCommunityProfile(d, { bio: bio.trim(), speaks: speaks.trim(), interests, published }));
    if (!r.ok) return setError(r.error);
    router.back();
  };

  return (
    <Screen footer={<Row><Button kind="secondary" title={data.community.published ? 'Despublicar' : 'Salvar rascunho'} onPress={() => save(false)} /><Button title="Publicar" testID="perfil-publicar" onPress={() => save(true)} /></Row>}>
      <DemoNotice text="Publicar aqui só marca o perfil neste aparelho. Ninguém mais vê enquanto não houver backend próprio." />
      <Field label="Idioma que você fala" value={speaks} onChangeText={setSpeaks} placeholder="Português" />
      <Field label="Sobre você (opcional)" value={bio} onChangeText={setBio} multiline maxLength={200} placeholder="O que você quer praticar?" />
      <Txt variant="label">Interesses</Txt>
      <Row wrap>
        {INTERESTS.map((i) => (
          <Chip key={i} label={i} selected={interests.includes(i)} onPress={() => setInterests(interests.includes(i) ? interests.filter((x) => x !== i) : [...interests, i])} />
        ))}
      </Row>
      {error ? <ErrorBox message={error} /> : null}
    </Screen>
  );
}
