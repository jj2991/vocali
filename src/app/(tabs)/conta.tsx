
import { BRAND } from '@/config/brand';
import { useApp } from '@/state/AppProvider';
import { Screen, Txt } from '@/ui';
import { MenuRow, SectionTitle } from '@/ui/extra';

export default function Account() {
  const { user, snap } = useApp();
  return (
    <Screen>
      <Txt variant="title">{user?.name}</Txt>
      <MenuRow icon="sparkles-outline" title="Lumi" subtitle={`${snap.stage.stage.name} · ${snap.xp} XP`} href="/lumi" testID="conta-lumi" />
      <SectionTitle title="Conta" />
      <MenuRow icon="person-outline" title="Meu perfil" subtitle="Nome, idioma, nível, lembretes" href="/perfil" testID="conta-perfil" />
      <MenuRow icon="school-outline" title="Meus professores" href="/professor" testID="conta-professor" />
      <MenuRow icon="journal-outline" title="Caderno" href="/caderno" />
      <MenuRow icon="calendar-outline" title="Minha rotina" href="/rotina" />
      <MenuRow icon="settings-outline" title="Configurações" subtitle="Tema, avisos e dados" href="/configuracoes" testID="conta-config" />
      <MenuRow icon="help-circle-outline" title={`Como funciona o ${BRAND.name}`} href="/tutorial" testID="conta-tutorial" />
    </Screen>
  );
}
