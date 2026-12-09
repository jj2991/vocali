import { useState } from 'react';
import { Switch } from 'react-native';

import type { MascotPresence } from '@/domain/types';
import { updateSettings } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Banner, Button, Card, Chip, ErrorBox, Field, Row, Screen, Txt } from '@/ui';
import { MenuRow, SectionTitle } from '@/ui/extra';

const PRESENCE: { v: MascotPresence; label: string }[] = [
  { v: 'bem-presente', label: 'Bem presente' },
  { v: 'no-meio', label: 'No meio' },
  { v: 'discreto', label: 'Discreta' },
];
const LANGUAGES = ['Inglês', 'Espanhol', 'Francês', 'Italiano', 'Alemão'];

export default function Profile() {
  const { user, data, apply, renameUser } = useApp();
  const [name, setName] = useState(user?.name ?? '');
    const [msg, setMsg] = useState<string>();
  const [error, setError] = useState<string>();
  const s = data.settings;
  const set = async (patch: Parameters<typeof updateSettings>[1]) => {
    const r = await apply((d) => updateSettings(d, patch));
    setError(r.ok ? undefined : r.error);
  };

  return (
    <Screen>
      {msg ? <Banner text={msg} /> : null}
      {error ? <ErrorBox message={error} /> : null}
      <Card>
        <Field label="Nome" value={name} onChangeText={setName} testID="perfil-nome" autoComplete="name" />
        <Button title="Salvar nome" testID="perfil-salvar-nome" disabled={!name.trim() || name.trim() === user?.name} onPress={async () => {
          const r = await renameUser(name);
          if (r.ok) { setMsg('Nome atualizado.'); setError(undefined); } else setError(r.error);
        }} />
      </Card>

      <SectionTitle title="Estudo" />
      <Txt variant="label">Idioma que você estuda</Txt>
      <Row wrap>{LANGUAGES.map((l) => <Chip key={l} label={l} selected={s.language === l} onPress={() => set({ language: l })} />)}</Row>
      <Txt variant="small">O conteúdo de demonstração é de inglês. Os outros idiomas dependem de conteúdo próprio ou de IA.</Txt>
      <MenuRow icon="school-outline" title={`Nível: ${s.level}`} subtitle="Ver e ajustar" href="/nivel" />
      <Txt variant="label">Presença da Lumi</Txt>
      <Row wrap>{PRESENCE.map((p) => <Chip key={p.v} label={p.label} selected={s.mascotPresence === p.v} testID={`presenca-${p.v}`} onPress={() => set({ mascotPresence: p.v })} />)}</Row>

      <SectionTitle title="Lembretes e sons" />
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt style={{ flex: 1 }}>Lembrete diário</Txt>
        <Switch value={s.reminderEnabled} onValueChange={(v) => set({ reminderEnabled: v })} accessibilityLabel="Lembrete diário" testID="perfil-lembrete" />
      </Row>
      {s.reminderEnabled ? (
        <>
          <Row wrap>{[7, 12, 19, 21].map((h) => <Chip key={h} label={`${h}h`} selected={s.reminderHour === h} onPress={() => set({ reminderHour: h })} />)}</Row>
          <Txt variant="small">Preferência salva. O envio de notificações no aparelho ainda não está ligado (veja melhorias futuras).</Txt>
        </>
      ) : null}
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt style={{ flex: 1 }}>Sons</Txt>
        <Switch value={s.sounds} onValueChange={(v) => set({ sounds: v })} accessibilityLabel="Sons" />
      </Row>

    </Screen>
  );
}
