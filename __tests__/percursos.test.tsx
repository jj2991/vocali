/**
 * Percursos entre telas com o roteador real do app (src/app).
 * "Reabrir o app" = desmontar e montar de novo; o AsyncStorage simulado mantém o que foi gravado.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { Alert } from 'react-native';

import { THEMES } from '@/content/proficiency';
import { packet } from '@/content/words';
import { parseBank, TOTAL_QUESTIONS } from '@/domain/proficiency';

jest.setTimeout(60000);
jest.mock('expo-speech', () => ({ speak: jest.fn(), stop: jest.fn() }));
// Contagem regressiva curta nos testes (no app são 40 s).
jest.mock('@/domain/proficiency', () => ({ ...jest.requireActual('@/domain/proficiency'), SECONDS_PER_QUESTION: 3 }));

let alertAnswer: string | null = null;
jest.spyOn(Alert, 'alert').mockImplementation((_t, _m, buttons) => {
  const b = (buttons as { text?: string; onPress?: () => void }[] | undefined)?.find((x) => x.text === alertAnswer);
  b?.onPress?.();
});

let current: Awaited<ReturnType<typeof renderRouter>> | null = null;
async function openApp(initialUrl = '/') {
  current = await renderRouter('./src/app', { initialUrl });
  await waitFor(() => expect(screen.queryByLabelText('Carregando')).toBeNull());
}
async function reopenApp(initialUrl = '/') {
  await act(async () => current?.unmount());
  await openApp(initialUrl);
}
const press = (id: string) => fireEvent.press(screen.getByTestId(id));
const flat = (c: unknown): string => (Array.isArray(c) ? c.map(flat).join('') : c == null || typeof c === 'boolean' ? '' : typeof c === 'object' ? flat((c as { props?: { children?: unknown } }).props?.children) : String(c));
const text = (id: string) => flat(screen.getByTestId(id).props.children);

const bank = parseBank(THEMES[0]);
const correctOf = (prompt: string) => bank.find((b) => b.prompt === prompt)!.correct;

beforeEach(async () => {
  await AsyncStorage.clear();
  alertAnswer = null;
});

test('abre direto na aba Teste com os temas', async () => {
  await openApp();
  expect(await screen.findByTestId('comecar-prova')).toBeTruthy();
  for (const t of THEMES) expect(screen.getByTestId(`tema-${t.id}`)).toBeTruthy();
});

test('prova completa respondendo certo: 65/65 e nível C2, com correção comentada', async () => {
  await openApp();
  await press(`tema-${THEMES[0].id}`);
  await press('comecar-prova');
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    await screen.findByTestId('prova-enunciado');
    const prompt = text('prova-enunciado');
    const right = correctOf(prompt);
    const opt = [0, 1, 2].find((k) => text(`opcao-texto-${k}`) === right)!;
    await press(`opcao-${opt}`);
    await press('proxima');
  }
  expect(await screen.findByTestId('resultado-total')).toBeTruthy();
  expect(text('resultado-total')).toContain(`${TOTAL_QUESTIONS}/${TOTAL_QUESTIONS}`);
  expect(text('resultado-nivel')).toBe('C2');
  expect(screen.getAllByText(/Why the other options don't work/).length).toBeGreaterThan(0);
});

test('tempo esgotado sem marcar conta como errada; encerrar antes do fim registra o resto como sem resposta', async () => {
  {
    await openApp();
    await press('comecar-prova');
    await screen.findByTestId('prova-enunciado');
    const first = text('prova-enunciado');
    await waitFor(() => expect(text('prova-posicao')).toContain('Questão 2'), { timeout: 7000 });
    expect(text('prova-enunciado')).not.toBe(first);
    alertAnswer = 'Encerrar e ver resultado';
    await press('encerrar-prova');
    expect(await screen.findByTestId('resultado-total')).toBeTruthy();
    expect(text('resultado-total')).toContain(`0/${TOTAL_QUESTIONS}`);
    expect(text('resultado-nivel')).toBe('Abaixo de A1');
  }
});

test('o tempo esgotado registra a alternativa marcada', async () => {
  {
    await openApp();
    await press('comecar-prova');
    await screen.findByTestId('prova-enunciado');
    const right = correctOf(text('prova-enunciado'));
    const opt = [0, 1, 2].find((k) => text(`opcao-texto-${k}`) === right)!;
    await press(`opcao-${opt}`);
    await waitFor(() => expect(text('prova-posicao')).toContain('Questão 2'), { timeout: 7000 });
    alertAnswer = 'Encerrar e ver resultado';
    await press('encerrar-prova');
    expect(await screen.findByTestId('resultado-total')).toBeTruthy();
    expect(text('resultado-total')).toContain(`1/${TOTAL_QUESTIONS}`);
  }
});

test('prova interrompida (app fechado) vira resultado ao reabrir; a próxima prova não repete questões', async () => {
  await openApp();
  await press('comecar-prova');
  await screen.findByTestId('prova-enunciado');
  const firstPrompt = text('prova-enunciado');
  await reopenApp();
  await screen.findByTestId('comecar-prova');
  expect(screen.getByText(/encerrada antes do fim/)).toBeTruthy();
  await press('comecar-prova');
  await screen.findByTestId('prova-enunciado');
  expect(text('prova-enunciado')).not.toBe(firstPrompt);
});

test('palavras do dia: 10 palavras, marcar aprendida e treino; tudo continua ao reabrir', async () => {
  await openApp('/palavras');
  expect(await screen.findByTestId('palavras-dia')).toBeTruthy();
  const words = packet(0);
  for (let i = 0; i < 10; i++) expect(screen.getByTestId(`palavra-${i}`)).toBeTruthy();
  await press('mostrar-0');
  expect(text('traducao-0')).toBe(words[0].pt);
  await press('aprendi-0');
  expect(text('palavras-progresso')).toContain('1 de 10');
  await press('treinar');
  for (let i = 0; i < 10; i++) {
    const term = text('treino-termo');
    const w = words.find((x) => x.term === term)!;
    await fireEvent.press(screen.getByText(w.pt));
    await press('treino-continuar');
  }
  expect(text('treino-placar')).toBe('10/10');
  await press('treino-voltar');
  await reopenApp('/palavras');
  await screen.findByTestId('palavras-progresso');
  expect(text('palavras-progresso')).toContain('aprendeu as 10');
});
