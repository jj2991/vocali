import { router } from 'expo-router';
import { useState } from 'react';

import { BRAND } from '@/config/brand';
import { Button, Card, ProgressBar, Row, Screen, Txt } from '@/ui';

const STEPS = [
  { title: 'A Jornada escolhe por você', body: 'Cada ciclo tem missões em ordem: aprender palavras, fixar, ler, conversar, exercitar, jogar e revisar. Toque em Começar na missão marcada como Agora.' },
  { title: 'Seu plano do dia', body: 'Em Hoje ficam a missão e os blocos da sua rotina. O dia fecha quando tudo estiver feito, e isso vale XP.' },
  { title: 'Anote tudo na Caixa', body: 'O botão Anotar fica em quase todas as telas. Palavras, expressões, regras, correções e dúvidas voltam para revisão e viram exercícios.' },
  { title: 'Absorver e produzir', body: 'Ouvir e ler é input; falar e escrever é produção. Um dia com os dois é um dia equilibrado, e a Lumi brilha mais.' },
];

export default function Tutorial() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <Screen>
      <Txt variant="small">Como funciona o {BRAND.name} · {i + 1} de {STEPS.length}</Txt>
      <ProgressBar value={i + 1} max={STEPS.length} label="Passos do tutorial" />
      <Card>
        <Txt variant="title" testID="tutorial-titulo">{s.title}</Txt>
        <Txt variant="muted">{s.body}</Txt>
      </Card>
      <Row>
        {i > 0 ? <Button kind="secondary" title="Voltar" onPress={() => setI(i - 1)} /> : null}
        {i < STEPS.length - 1 ? <Button title="Próximo" testID="tutorial-proximo" onPress={() => setI(i + 1)} /> : <Button title="Começar" testID="tutorial-fim" onPress={() => router.back()} />}
      </Row>
    </Screen>
  );
}
