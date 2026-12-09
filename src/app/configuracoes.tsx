import { useState } from 'react';
import { Switch } from 'react-native';

import { BRAND } from '@/config/brand';
import { isBackendConfigured, isGoogleConfigured } from '@/config/integrations';
import { ThemeSwitcher } from '@/features/settings/ThemeSwitcher';
import { updateSettings } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Banner, Button, Card, ErrorBox, Row, Screen, Txt } from '@/ui';
import { SectionTitle } from '@/ui/extra';
import { showAlert } from '@/ui/dialog';

export default function Settings() {
  const { data, apply, restoreDemoData, clearAllData } = useApp();
  const [error, setError] = useState<string>();
  const [msg, setMsg] = useState<string>();
  const s = data.settings;
  const set = async (patch: Parameters<typeof updateSettings>[1]) => {
    const r = await apply((d) => updateSettings(d, patch));
    setError(r.ok ? undefined : r.error);
  };
  const confirm = (title: string, body: string, run: () => Promise<{ ok: boolean; error?: string }>, done: string) =>
    showAlert(title, body, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Confirmar', style: 'destructive', onPress: async () => {
        const r = await run();
        if (r.ok) { setMsg(done); setError(undefined); } else setError(r.error);
      } },
    ]);

  return (
    <Screen>
      {msg ? <Banner text={msg} /> : null}
      {error ? <ErrorBox message={error} /> : null}
      <SectionTitle title="Aparência" />
      <ThemeSwitcher />
      <SectionTitle title="Avisos" />
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt style={{ flex: 1 }}>Lembretes por e-mail</Txt>
        <Switch value={s.emailReminders} onValueChange={(v) => set({ emailReminders: v })} accessibilityLabel="Lembretes por e-mail" />
      </Row>
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt style={{ flex: 1 }}>Avisos da comunidade</Txt>
        <Switch value={s.communityAlerts} onValueChange={(v) => set({ communityAlerts: v })} accessibilityLabel="Avisos da comunidade" />
      </Row>
      <Txt variant="small">Preferências salvas. O envio depende de um backend próprio.</Txt>
      <SectionTitle title="Integrações" />
      <Card>
        <Txt>Entrar com Google: {isGoogleConfigured ? 'configurado' : 'não configurado'}</Txt>
        <Txt>Backend próprio (IA, comunidade, e-mail): {isBackendConfigured ? 'configurado' : 'não configurado'}</Txt>
      </Card>
      <SectionTitle title="Dados" />
      <Button kind="secondary" title="Restaurar dados de exemplo" testID="config-restaurar" onPress={() => confirm('Restaurar exemplo?', 'Seus dados de estudo serão trocados pelos dados fictícios de exemplo.', restoreDemoData, 'Dados de exemplo restaurados.')} />
      <Button kind="danger" title="Apagar meus dados de estudo" testID="config-apagar" onPress={() => confirm('Apagar tudo?', 'Estante, Caixa, histórico e XP serão apagados neste aparelho. A conta continua.', clearAllData, 'Dados apagados.')} />
      <Txt variant="small">{BRAND.name} · versão 0.2 · dados guardados só neste aparelho</Txt>
    </Screen>
  );
}
