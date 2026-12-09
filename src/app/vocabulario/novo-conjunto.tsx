import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { LEVEL_INFO, LEVELS, SETS, THEMES, type Level } from '@/content/catalog';
import { addToShelf, setCycleTheme } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Button, Card, Chip, ErrorBox, Row, Screen, Txt } from '@/ui';
import { DemoNotice } from '@/ui/extra';

/** Escolha de tema + nível. Temas sem conteúdo local precisariam de IA (backend próprio). */
export default function NewSet() {
  const { ciclo } = useLocalSearchParams<{ ciclo?: string }>();
  const { data, apply } = useApp();
  const [level, setLevel] = useState<Level>(data.settings.level);
  const [error, setError] = useState<string>();
  const ready = SETS.filter((s) => s.level === level);
  const readyThemes = new Set(ready.map((s) => s.theme));
  const others = THEMES.filter((t) => !readyThemes.has(t));

  const choose = async (setId: string) => {
    const r = await apply((d) => {
      if (ciclo) {
        const [p, c] = ciclo.split('-').map(Number);
        return setCycleTheme(d, p, c, setId);
      }
      return addToShelf(d, setId);
    });
    if (!r.ok) return setError(r.error);
    router.back();
  };

  return (
    <Screen>
      <Txt variant="muted">{ciclo ? 'Escolha o tema deste ciclo. As missões de vocabulário passam a usar este conjunto.' : 'Escolha um tema e o nível. O conjunto vai para a sua estante.'}</Txt>
      <Txt variant="label">Nível</Txt>
      <Row wrap>
        {LEVELS.map((l) => (
          <Chip key={l} label={`${l} · ${LEVEL_INFO[l].name}`} selected={l === level} testID={`nivel-${l}`} onPress={() => setLevel(l)} />
        ))}
      </Row>
      {error ? <ErrorBox message={error} /> : null}
      <Txt variant="label">Prontos para estudar</Txt>
      {ready.length === 0 ? <Txt variant="muted">Ainda não há conjuntos prontos neste nível.</Txt> : null}
      {ready.map((s) => {
        const onShelf = data.shelf.includes(s.id);
        return (
          <Card key={s.id}>
            <Txt variant="heading">{s.theme}</Txt>
            <Txt variant="small">{s.words.length} palavras · {s.words.slice(0, 3).map((w) => w.term).join(', ')}…</Txt>
            <Button
              testID={`escolher-${s.id}`}
              kind={onShelf && !ciclo ? 'secondary' : 'primary'}
              title={ciclo ? 'Usar neste ciclo' : onShelf ? '✓ Já está na estante' : 'Pôr na estante'}
              disabled={onShelf && !ciclo}
              onPress={() => choose(s.id)}
            />
          </Card>
        );
      })}
      <Txt variant="label">Outros temas</Txt>
      <DemoNotice text="Na referência, a IA monta o conjunto de qualquer tema. Aqui esses temas ficam disponíveis quando houver um backend de IA próprio." />
      <Row wrap>
        {others.map((t) => (
          <Chip key={t} label={`${t} · requer IA`} />
        ))}
      </Row>
    </Screen>
  );
}
