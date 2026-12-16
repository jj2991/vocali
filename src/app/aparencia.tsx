import { ThemeSwitcher } from '@/features/settings/ThemeSwitcher';
import { Screen, Txt } from '@/ui';

export default function Appearance() {
  return (
    <Screen>
      <Txt variant="muted">Escolha o tema do app. "Sistema" segue o modo claro ou escuro do aparelho.</Txt>
      <ThemeSwitcher />
    </Screen>
  );
}
