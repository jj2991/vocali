/**
 * Contas locais (modo demonstração). As contas ficam só neste aparelho; a senha é guardada
 * como hash com sal. Para contas reais com sincronização, ver README > Integrações.
 */
import type { UserProfile } from '../../domain/types';
import { newId } from '../../lib/id';
import { sha256 } from '../../lib/sha256';
import { readJson, removeKey, writeJson } from '../../storage/kv';
import { deleteUserData } from '../../storage/userData';

interface StoredAccount extends UserProfile {
  salt: string;
  passwordHash: string;
}

interface ResetRequest {
  email: string;
  code: string;
  expiresAt: string;
}

const ACCOUNTS = 'accounts';
const SESSION = 'session';
const RESET = 'password-reset';

export const PASSWORD_MIN = 6;

export class AuthError extends Error {}

const hash = (salt: string, password: string) => sha256(`${salt}:${password}`);
const cleanEmail = (e: string) => e.trim().toLowerCase();
const publicProfile = ({ salt: _s, passwordHash: _p, ...p }: StoredAccount): UserProfile => p;

async function accounts(): Promise<StoredAccount[]> {
  return (await readJson<StoredAccount[]>(ACCOUNTS)) ?? [];
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail(email));
}

export async function register(name: string, email: string, password: string): Promise<UserProfile> {
  const e = cleanEmail(email);
  if (!name.trim()) throw new AuthError('Informe seu nome.');
  if (!isValidEmail(e)) throw new AuthError('Informe um e-mail válido.');
  if (password.length < PASSWORD_MIN) throw new AuthError(`A senha precisa ter ao menos ${PASSWORD_MIN} caracteres.`);
  const list = await accounts();
  if (list.some((a) => a.email === e)) throw new AuthError('Já existe uma conta com este e-mail neste aparelho.');
  const salt = newId('s');
  const acc: StoredAccount = {
    id: newId('u'),
    name: name.trim(),
    email: e,
    createdAt: new Date().toISOString(),
    salt,
    passwordHash: hash(salt, password),
  };
  await writeJson(ACCOUNTS, [...list, acc]);
  await writeJson(SESSION, acc.id);
  return publicProfile(acc);
}

export async function login(email: string, password: string): Promise<UserProfile> {
  const e = cleanEmail(email);
  const acc = (await accounts()).find((a) => a.email === e);
  if (!acc || acc.passwordHash !== hash(acc.salt, password)) throw new AuthError('E-mail ou senha incorretos.');
  await writeJson(SESSION, acc.id);
  return publicProfile(acc);
}

export async function currentUser(): Promise<UserProfile | null> {
  const id = await readJson<string>(SESSION);
  if (!id) return null;
  const acc = (await accounts()).find((a) => a.id === id);
  return acc ? publicProfile(acc) : null;
}

export async function logout(): Promise<void> {
  await removeKey(SESSION);
}

export async function updateName(userId: string, name: string): Promise<UserProfile> {
  if (!name.trim()) throw new AuthError('Informe seu nome.');
  const list = await accounts();
  const acc = list.find((a) => a.id === userId);
  if (!acc) throw new AuthError('Conta não encontrada.');
  acc.name = name.trim();
  await writeJson(ACCOUNTS, list);
  return publicProfile(acc);
}

export async function changePassword(userId: string, current: string, next: string): Promise<void> {
  const list = await accounts();
  const acc = list.find((a) => a.id === userId);
  if (!acc || acc.passwordHash !== hash(acc.salt, current)) throw new AuthError('Senha atual incorreta.');
  if (next.length < PASSWORD_MIN) throw new AuthError(`A nova senha precisa ter ao menos ${PASSWORD_MIN} caracteres.`);
  acc.passwordHash = hash(acc.salt, next);
  await writeJson(ACCOUNTS, list);
}

/**
 * Recuperação de senha em modo demonstração: sem servidor de e-mail, o código é
 * devolvido para ser exibido na tela. Com backend próprio, o código iria por e-mail.
 */
export async function requestPasswordReset(email: string, now = new Date()): Promise<string | null> {
  const e = cleanEmail(email);
  if (!isValidEmail(e)) throw new AuthError('Informe um e-mail válido.');
  const exists = (await accounts()).some((a) => a.email === e);
  if (!exists) return null;
  const code = String(Math.floor(100000 + Math.random() * 900000));
  await writeJson(RESET, { email: e, code, expiresAt: new Date(now.getTime() + 15 * 60_000).toISOString() } satisfies ResetRequest);
  return code;
}

export async function confirmPasswordReset(email: string, code: string, next: string, now = new Date()): Promise<void> {
  const req = await readJson<ResetRequest>(RESET);
  const e = cleanEmail(email);
  if (!req || req.email !== e || req.code !== code.trim() || new Date(req.expiresAt) < now)
    throw new AuthError('Código inválido ou expirado.');
  if (next.length < PASSWORD_MIN) throw new AuthError(`A nova senha precisa ter ao menos ${PASSWORD_MIN} caracteres.`);
  const list = await accounts();
  const acc = list.find((a) => a.email === e);
  if (!acc) throw new AuthError('Conta não encontrada.');
  acc.passwordHash = hash(acc.salt, next);
  await writeJson(ACCOUNTS, list);
  await removeKey(RESET);
}

export async function deleteAccount(userId: string): Promise<void> {
  const list = await accounts();
  await writeJson(ACCOUNTS, list.filter((a) => a.id !== userId));
  await deleteUserData(userId);
  await removeKey(SESSION);
}

export const DEMO_ACCOUNT = { name: 'Visitante', email: 'demo@exemplo.app', password: 'demo1234' } as const;

/** Entra na conta de demonstração, criando-a na primeira vez. */
export async function loginDemo(): Promise<{ user: UserProfile; created: boolean }> {
  try {
    return { user: await login(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password), created: false };
  } catch {
    return { user: await register(DEMO_ACCOUNT.name, DEMO_ACCOUNT.email, DEMO_ACCOUNT.password), created: true };
  }
}
