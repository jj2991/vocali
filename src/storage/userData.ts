/** Dados de estudo isolados por usuário: cada conta tem a sua própria chave. */
import { defaultRoutine } from '../domain/routine';
import { newSrsState } from '../domain/srs';
import { DEFAULT_SETTINGS, type Note, type UserData } from '../domain/types';
import { readJson, removeKey, writeJson } from './kv';

const keyFor = (userId: string) => `user:${userId}:data`;

export function emptyUserData(now = new Date()): UserData {
  return {
    version: 2,
    createdAt: now.toISOString(),
    settings: { ...DEFAULT_SETTINGS, cycleThemes: {} },
    shelf: [],
    words: {},
    notes: [],
    activities: [],
    routine: { current: defaultRoutine() },
    readings: [],
    exercises: [],
    conversations: [],
    chats: [],
    community: { published: false, bio: '', interests: [], speaks: 'Português' },
    notebook: [],
    seenAchievements: [],
  };
}

/** Converte dados da versão 0.1 (lista de itens próprios) em anotações da Caixa. */
function migrate(raw: unknown): UserData | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as { version?: number; items?: { id: string; term: string; translation: string; kind: string; createdAt: string }[] };
  if (r.version === 2) {
    const d = raw as UserData;
    const base = emptyUserData(new Date(d.createdAt ?? Date.now()));
    return { ...base, ...d, settings: { ...base.settings, ...d.settings }, community: { ...base.community, ...d.community } };
  }
  if (r.version === 1) {
    const now = new Date();
    const base = emptyUserData(now);
    base.notes = (r.items ?? []).map(
      (i): Note => ({
        id: `mig-${i.id}`,
        type: i.kind === 'palavra' ? 'vocabulario' : 'expressao',
        front: i.term,
        back: i.translation,
        source: 'manual',
        createdAt: i.createdAt,
        updatedAt: now.toISOString(),
        archived: false,
        srs: newSrsState(now),
      }),
    );
    return base;
  }
  return null;
}

export async function loadUserData(userId: string): Promise<UserData | null> {
  return migrate(await readJson<unknown>(keyFor(userId)));
}

export function saveUserData(userId: string, data: UserData): Promise<void> {
  return writeJson(keyFor(userId), data);
}

export function deleteUserData(userId: string): Promise<void> {
  return removeKey(keyFor(userId));
}
