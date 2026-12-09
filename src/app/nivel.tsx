import { router } from 'expo-router';
import { useState } from 'react';

import { LEVEL_INFO, LEVELS } from '@/content/catalog';
import { updateSettings } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { useTheme } from '@/state/ThemeProvider';
import { Card, ErrorBox, Screen, Txt } from '@/ui';

export default function LevelScreen() {
  const { data, apply } = useApp();
  const { colors } = useTheme();
  const [error, setError] = useState<string>();
  return (
    <Screen>
      <Txt variant="muted">Seu nível define os conjuntos sugeridos, as leituras e o equilíbrio entre absorver e produzir. Escolha o que mais parece com você hoje.</Txt>
      {error ? <ErrorBox message={error} /> : null}
      {LEVELS.map((l) => {
        const sel = data.settings.level === l;
        return (
          <Card
            key={l}
            style={sel ? { borderColor: colors.primary, borderWidth: 2 } : undefined}
            accessibilityLabel={`${l} ${LEVEL_INFO[l].name}${sel ? ', selecionado' : ''}`}
            onPress={async () => {
              const r = await apply((d) => updateSettings(d, { level: l }));
              if (!r.ok) return setError(r.error);
              router.back();
            }}>
            <Txt variant="heading" testID={`nivel-opcao-${l}`}>{l} · {LEVEL_INFO[l].name}{sel ? '  ✓' : ''}</Txt>
            <Txt variant="muted">{LEVEL_INFO[l].description}</Txt>
          </Card>
        );
      })}
    </Screen>
  );
}
