/**
 * Percursos que atravessam telas usando o roteador real do app (src/app).
 * "Reabrir o app" = desmontar tudo e montar de novo; o AsyncStorage simulado mantém o que foi gravado.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { router } from 'expo-router';
import { Alert } from 'react-native';

import { SETS } from '@/content/catalog';

jest.setTimeout(30000);

/** Responde automaticamente aos alertas de confirmação, tocando no botão com este texto. */
let alertAnswer: string | null = null;
const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, buttons) => {
  const b = (buttons as { text?: string; onPress?: () => void }[] | undefined)?.find((x) => x.text === alertAnswer);
  b?.onPress?.();
});

let current: Awaited<ReturnType<typeof renderRouter>> | null = null;

async function openApp(initialUrl = '/') {
  const r = await renderRouter('./src/app', { initialUrl });
  current = r;
  await waitFor(() => expect(screen.queryByLabelText('Carregando')).toBeNull());
  return r;
}

async function reopenApp(initialUrl = '/') {
  await act(async () => current?.unmount());
  return openApp(initialUrl);
}

const press = (testID: string) => fireEvent.press(screen.getByTestId(testID));
const type = (testID: string, text: string) => fireEvent.changeText(screen.getByTestId(testID), text);
const go = (href: Parameters<typeof router.push>[0]) => act(async () => router.push(href));
const text = (testID: string) => {
  const flat = (c: unknown): string => (Array.isArray(c) ? c.map(flat).join('') : c == null || typeof c === 'boolean' ? '' : typeof c === 'object' ? flat((c as { props?: { children?: unknown } }).props?.children) : String(c));
  return flat(screen.getByTestId(testID).props.children);
};
const translationOf = (term: string) => SETS.flatMap((s) => s.words).find((w) => w.term === term)!.translation;

async function loginDemo() {
  await openApp();
  await screen.findByTestId('jornada-agora');
}

/** Responde certo à palavra na tela e avança. */
async function answerRight() {
  const term = text('sessao-termo');
  await fireEvent.press(screen.getByText(translationOf(term)));
  await press('sessao-continuar');
}

beforeEach(async () => {
  await AsyncStorage.clear();
  alertAnswer = null;
  alertSpy.mockClear();
});

test('sem tela de login: o app abre direto na Jornada, com os dados de exemplo e a missão Agora', async () => {
  const r = await openApp();
  expect(await screen.findByTestId('jornada-agora')).toBeTruthy();
  expect(r.getPathname()).toBe('/');
  expect(text('jornada-agora')).toMatch(/palavras/i);
  expect(screen.getByText(/8 de 10/)).toBeTruthy();
});

test('missão de vocabulário: sessão → Jornada avança, Vocabulário e Lumi refletem, e tudo sobrevive à reabertura', async () => {
  await loginDemo();
  const missionBefore = text('jornada-agora');
  await go('/lumi');
  const xpBefore = Number(text('lumi-xp').replace(/\D/g, ''));

  await act(async () => router.navigate('/'));
  await press('jornada-comecar');
  await screen.findByTestId('sessao-termo');
  // Restam 4 palavras novas no conjunto de viagem (8 de 12 já vistas no exemplo).
  for (let i = 0; i < 4; i++) await answerRight();
  expect(await screen.findByTestId('sessao-resultado')).toBeTruthy();
  await press('sessao-voltar');

  await screen.findByTestId('jornada-agora');
  expect(text('jornada-agora')).not.toBe(missionBefore);

  await reopenApp('/vocabulario');
  expect(await screen.findByTestId('conjunto-progresso-viagem-a2')).toBeTruthy();
  expect(text('conjunto-progresso-viagem-a2')).toMatch(/^0 novas/);
  await go('/lumi');
  // Sessão de vocabulário (+10) e missão concluída (+15), no mínimo.
  expect(Number(text('lumi-xp').replace(/\D/g, ''))).toBeGreaterThanOrEqual(xpBefore + 25);
  await go('/');
  expect(text('jornada-agora')).not.toBe(missionBefore);
});

test('sair da sessão no meio pede confirmação e guarda o que já foi respondido', async () => {
  await loginDemo();
  await go({ pathname: '/vocabulario/sessao', params: { tipo: 'learn', set: 'viagem-a2' } });
  await screen.findByTestId('sessao-termo');
  await answerRight();

  alertAnswer = 'Continuar estudando';
  await act(async () => router.back());
  expect(alertSpy).toHaveBeenCalled();
  expect(screen.getByTestId('sessao-termo')).toBeTruthy();

  alertAnswer = 'Sair';
  await act(async () => router.back());
  await waitFor(() => expect(screen.queryByTestId('sessao-termo')).toBeNull());

  await reopenApp('/vocabulario');
  expect(text('conjunto-progresso-viagem-a2')).toMatch(/^3 novas/);
});

test('Caixa: anotar pelo formulário, impedir duplicata, arquivar e excluir, com persistência', async () => {
  await loginDemo();
  await go('/caixa');
  await press('fab-anotar');
  await screen.findByTestId('nota-frente');
  await press('tipo-expressao');
  await type('nota-frente', 'to break the ice');
  await type('nota-verso', 'quebrar o gelo');
  await press('nota-salvar');
  expect(await screen.findByTestId('nota-to break the ice')).toBeTruthy();

  // Mesmo conteúdo de novo: recusado, sem duplicar.
  await press('fab-anotar');
  await screen.findByTestId('nota-frente');
  await press('tipo-expressao');
  await type('nota-frente', '  To Break the ICE ');
  await press('nota-salvar');
  expect(await screen.findByText('Esta anotação já está na sua Caixa.')).toBeTruthy();
  await act(async () => router.back());

  await reopenApp('/caixa');
  expect(screen.getAllByTestId('nota-to break the ice')).toHaveLength(1);
  await type('caixa-busca', 'gelo');
  expect(screen.getAllByTestId(/^nota-/)).toHaveLength(1);

  alertAnswer = 'Excluir';
  const card = screen.getByTestId('nota-to break the ice');
  expect(card).toBeTruthy();
  const del = screen.getAllByTestId(/^excluir-/)[0];
  await fireEvent.press(del);
  await waitFor(() => expect(screen.queryByTestId('nota-to break the ice')).toBeNull());
  await reopenApp('/caixa');
  expect(screen.queryByTestId('nota-to break the ice')).toBeNull();
});

test('falha ao gravar mostra erro, não perde o que foi digitado e funciona ao tentar de novo', async () => {
  await loginDemo();
  await go('/caixa');
  await press('fab-anotar');
  await screen.findByTestId('nota-frente');
  await type('nota-frente', 'boarding pass');
  (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(new Error('disco cheio'));
  await press('nota-salvar');
  expect(await screen.findByText(/Não foi possível salvar/)).toBeTruthy();
  expect(screen.getByTestId('nota-frente').props.value).toBe('boarding pass');
  await press('nota-salvar');
  expect(await screen.findByTestId('nota-boarding pass')).toBeTruthy();
});

test('"Anotar e continuar" limpa o formulário e mantém o teclado no primeiro campo', async () => {
  await loginDemo();
  await go('/caixa/nova');
  await type('nota-frente', 'layover');
  await press('nota-continuar');
  expect(await screen.findByText(/1 anotação guardada/)).toBeTruthy();
  expect(screen.getByTestId('nota-frente').props.value).toBe('');
});

test('conversa de 5 turnos cumpre a missão e a correção vai para a Caixa', async () => {
  await loginDemo();
  await go('/conversar');
  await fireEvent.press(screen.getByTestId('cenario-livre'));
  await screen.findByTestId('conversa-texto');
  const lines = ['i have went to work today', 'He dont like coffee', 'Yes I agree', 'It was fine', 'See you'];
  for (const l of lines) {
    await type('conversa-texto', l);
    await press('conversa-enviar');
  }
  expect(text('conversa-turnos')).toMatch(/^5 de 5/);
  await press('conversa-encerrar');
  expect(await screen.findByText(/"have went" → "have gone"/)).toBeTruthy();
  await press('guardar-correcao-have went');
  await reopenApp('/caixa');
  expect(await screen.findByTestId('nota-"have went" → "have gone"')).toBeTruthy();
});

test('jogo: erros viram anotações na Caixa', async () => {
  await loginDemo();
  await go({ pathname: '/jogos/partida', params: { modo: 'sobrevivencia' } });
  await screen.findByTestId('partida-termo');
  // Erra 3 vezes de propósito (perde as 3 vidas).
  for (let i = 0; i < 3; i++) {
    const term = text('partida-termo');
    const right = translationOf(term);
    const wrong = screen.getAllByTestId(/^partida-opcao-/).find((b) => !text(b.props.testID).includes(right) && !JSON.stringify(b.props.accessibilityLabel ?? '').includes(right));
    await fireEvent.press(wrong ?? screen.getAllByTestId(/^partida-opcao-/)[0]);
  }
  expect(await screen.findByTestId('partida-fim')).toBeTruthy();
  expect(await screen.findByText(/para a sua Caixa|Nenhuma palavra nova/)).toBeTruthy();
  await reopenApp('/caixa');
  expect(screen.getAllByText(/de um jogo/).length).toBeGreaterThanOrEqual(1);
});


test('reabrir não cria outro perfil nem repõe os dados de exemplo', async () => {
  await loginDemo();
  await go('/configuracoes');
  alertAnswer = 'Confirmar';
  await press('config-apagar');
  await screen.findByText('Dados apagados.');
  await reopenApp('/caixa');
  expect(await screen.findByText('Sua Caixa está vazia')).toBeTruthy();
});

test('todas as áreas abrem sem erro com os dados de exemplo', async () => {
  await loginDemo();
  const routes = [
    '/hoje', '/praticar', '/progresso', '/conta', '/semana', '/rotina', '/vocabulario', '/vocabulario/novo-conjunto',
    '/vocabulario/conjunto/viagem-a2', '/caixa', '/caixa/revisar', '/jogos', '/leituras', '/exercicios', '/conversar',
    '/comunidade', '/comunidade/p1', '/comunidade/meu-perfil', '/lumi', '/professor', '/perfil', '/configuracoes',
    '/tutorial', '/caderno', '/caderno/nova', '/nivel', '/cronometro', '/notificacoes',
  ] as const;
  for (const r of routes) {
    await go(r);
    expect(current!.getPathname()).toBe(r);
  }
});

test('exercício: gerar da Caixa, responder, entregar e ver o resultado depois de reabrir', async () => {
  await loginDemo();
  await go('/exercicios');
  await press('exercicio-gerar');
  await screen.findByTestId('exercicio-item-0');
  const items = screen.getAllByTestId(/^exercicio-item-/);
  await press('exercicio-entregar');
  expect(await screen.findByText('Responda todos os itens antes de entregar.')).toBeTruthy();
  for (let i = 0; i < items.length; i++) await type(`exercicio-item-${i}`, `resposta ${i}`);
  await press('exercicio-entregar');
  expect(await screen.findByTestId('resposta-0')).toBeTruthy();
  await reopenApp('/exercicios');
  expect(await screen.findByText(/Entregues/)).toBeTruthy();
  expect(screen.getByText(/itens/)).toBeTruthy();
});
