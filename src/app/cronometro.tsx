import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

import { recordTimer } from '@/state/actions';
import { useApp } from '@/state/AppProvider';
import { Banner, Button, Card, Chip, ErrorBox, Row, Screen, Txt } from '@/ui';

const PRESETS = [5, 15, 25, 30, 45, 60];

export default function Timer() {
  const { minutos } = useLocalSearchParams<{ minutos?: string }>();
  const { apply, now } = useApp();
  const [minutes, setMinutes] = useState(() => (minutos && Number(minutos) > 0 ? Number(minutos) : 25));
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const [saved, setSaved] = useState<number>();
  const [error, setError] = useState<string>();
  const startedAt = useRef<number | null>(null);
  const elapsedBefore = useRef(0);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      const elapsed = elapsedBefore.current + Math.floor((Date.now() - (startedAt.current ?? Date.now())) / 1000);
      setLeft(Math.max(0, minutes * 60 - elapsed));
    }, 500);
    return () => clearInterval(t);
  }, [running, minutes]);

  useEffect(() => {
    if (running && left === 0) setRunning(false);
  }, [left, running]);

  const studied = Math.round((minutes * 60 - left) / 60);
  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');

  const save = async () => {
    const r = await apply((d, t) => recordTimer(d, Math.max(1, studied), t));
    if (!r.ok) return setError(r.error);
    setError(undefined);
    setSaved(Math.max(1, studied));
  };

  return (
    <Screen>
      <Txt variant="muted">Estude com o idioma fora do app (podcast, série, livro) e registre o tempo. Ele entra no seu Progresso.</Txt>
      <Row wrap>
        {PRESETS.map((p) => (
          <Chip key={p} label={`${p} min`} selected={p === minutes} onPress={() => {
            if (running) return;
            setMinutes(p);
            setLeft(p * 60);
            elapsedBefore.current = 0;
            setSaved(undefined);
          }} />
        ))}
      </Row>
      <Card style={{ alignItems: 'center' }}>
        <Txt variant="display" testID="cronometro-tempo" accessibilityLabel={`${mm} minutos e ${ss} segundos restantes`}>{mm}:{ss}</Txt>
      </Card>
      {saved ? <Banner text={`${saved} min registrados. Bom trabalho!`} /> : null}
      {error ? <ErrorBox message={error} /> : null}
      <Row>
        {running ? (
          <Button kind="secondary" title="Pausar" onPress={() => {
            elapsedBefore.current += Math.floor((Date.now() - (startedAt.current ?? Date.now())) / 1000);
            setRunning(false);
          }} />
        ) : (
          <Button title={left < minutes * 60 && left > 0 ? 'Continuar' : 'Iniciar'} testID="cronometro-iniciar" disabled={left === 0 || !!saved} onPress={() => {
            startedAt.current = Date.now();
            setRunning(true);
          }} />
        )}
        <Button kind="secondary" title="Registrar tempo" testID="cronometro-registrar" disabled={running || studied < 1 || !!saved} onPress={save} />
      </Row>
      <Button kind="ghost" title="Fechar" onPress={() => router.back()} />
      <Txt variant="small">Hoje: {now().toLocaleDateString('pt-BR')}</Txt>
    </Screen>
  );
}
