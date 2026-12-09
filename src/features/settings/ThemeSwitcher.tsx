import type { ThemePreference } from '@/domain/types';
import { useTheme } from '@/state/ThemeProvider';
import { Chip, Row } from '@/ui';

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'sistema', label: 'Sistema' },
  { value: 'claro', label: 'Claro' },
  { value: 'escuro', label: 'Escuro' },
];

/** Troca de tema: aparece no login e em Configurações. */
export function ThemeSwitcher() {
  const { preference, setPreference } = useTheme();
  return (
    <Row wrap>
      {OPTIONS.map((o) => (
        <Chip key={o.value} testID={`tema-${o.value}`} label={o.label} selected={preference === o.value} onPress={() => setPreference(o.value)} />
      ))}
    </Row>
  );
}
