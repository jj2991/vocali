import { Share } from 'react-native';

import { BRAND } from '@/config/brand';
import { useApp } from '@/state/AppProvider';
import { Button, Card, EmptyState, Screen, Txt } from '@/ui';
import { DemoNotice } from '@/ui/extra';

export default function Teachers() {
  const { user } = useApp();
  const code = (user?.id ?? 'demo').slice(-6).toUpperCase();
  return (
    <Screen>
      <Txt variant="muted">Convide seu professor para acompanhar seu progresso e sugerir tarefas.</Txt>
      <DemoNotice text="Sem backend próprio o convite não conecta ninguém de verdade. O código é só um exemplo do fluxo." />
      <Card>
        <Txt variant="label">Seu código de convite</Txt>
        <Txt variant="title" testID="professor-codigo">{code}</Txt>
        <Button title="Compartilhar convite" onPress={() => Share.share({ message: `Acompanhe meus estudos no ${BRAND.name}. Código: ${code}` }).catch(() => {})} />
      </Card>
      <EmptyState title="Nenhum professor conectado" message="Quando alguém aceitar o convite, aparece aqui." />
    </Screen>
  );
}
