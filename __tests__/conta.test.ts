import AsyncStorage from '@react-native-async-storage/async-storage';

import * as auth from '@/features/auth/authService';
import { KEY_PREFIX } from '@/storage/kv';
import { loadUserData, saveUserData, emptyUserData } from '@/storage/userData';

beforeEach(() => AsyncStorage.clear());

test('cadastro, sessão, saída e novo login', async () => {
  const u = await auth.register('Ana', 'Ana@Exemplo.com ', 'segredo1');
  expect(u.email).toBe('ana@exemplo.com');
  expect((await auth.currentUser())?.id).toBe(u.id);
  await auth.logout();
  expect(await auth.currentUser()).toBeNull();
  await expect(auth.login('ana@exemplo.com', 'errada')).rejects.toThrow('E-mail ou senha incorretos.');
  expect((await auth.login('ANA@exemplo.com', 'segredo1')).id).toBe(u.id);
});

test('a senha não é guardada em texto puro', async () => {
  await auth.register('Ana', 'ana@exemplo.com', 'segredo1');
  const raw = await AsyncStorage.getItem(KEY_PREFIX + 'accounts');
  expect(raw).not.toContain('segredo1');
});

test('validações de cadastro e e-mail repetido', async () => {
  await expect(auth.register('', 'a@b.co', '123456')).rejects.toThrow('nome');
  await expect(auth.register('A', 'invalido', '123456')).rejects.toThrow('e-mail');
  await expect(auth.register('A', 'a@b.co', '123')).rejects.toThrow('6');
  await auth.register('A', 'a@b.co', '123456');
  await expect(auth.register('B', 'A@B.CO', '123456')).rejects.toThrow('Já existe');
});

test('recuperação de senha com código (modo demonstração)', async () => {
  await auth.register('Ana', 'ana@exemplo.com', 'antiga1');
  expect(await auth.requestPasswordReset('ninguem@exemplo.com')).toBeNull();
  const code = await auth.requestPasswordReset('ana@exemplo.com');
  expect(code).toMatch(/^\d{6}$/);
  await expect(auth.confirmPasswordReset('ana@exemplo.com', '000000', 'nova123')).rejects.toThrow('Código');
  await auth.confirmPasswordReset('ana@exemplo.com', code!, 'nova123');
  await expect(auth.login('ana@exemplo.com', 'antiga1')).rejects.toThrow();
  await expect(auth.login('ana@exemplo.com', 'nova123')).resolves.toBeTruthy();
});

test('código de recuperação expira em 15 minutos', async () => {
  await auth.register('Ana', 'ana@exemplo.com', 'antiga1');
  const t = new Date('2026-12-04T10:00:00');
  const code = await auth.requestPasswordReset('ana@exemplo.com', t);
  await expect(auth.confirmPasswordReset('ana@exemplo.com', code!, 'nova123', new Date(t.getTime() + 16 * 60_000))).rejects.toThrow('expirado');
});

test('dados de cada usuário ficam isolados e somem ao excluir a conta', async () => {
  const a = await auth.register('A', 'a@b.co', '123456');
  const b = await auth.register('B', 'b@b.co', '123456');
  await saveUserData(a.id, { ...emptyUserData(), settings: { ...emptyUserData().settings, dailyGoal: 'firme' } });
  expect(await loadUserData(b.id)).toBeNull();
  expect((await loadUserData(a.id))?.settings.dailyGoal).toBe('firme');
  await auth.deleteAccount(a.id);
  expect(await loadUserData(a.id)).toBeNull();
  await expect(auth.login('a@b.co', '123456')).rejects.toThrow();
});
