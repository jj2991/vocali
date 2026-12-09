/**
 * Armazenamento chave-valor local (AsyncStorage). Toda a persistência do app passa por aqui,
 * o que facilita trocar por um backend próprio depois (ver docs/melhorias-futuras.md).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEY_PREFIX = 'idiomas:v1:';

export async function readJson<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(KEY_PREFIX + key);
  if (raw == null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeJson(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(KEY_PREFIX + key, JSON.stringify(value));
}

export async function removeKey(key: string): Promise<void> {
  await AsyncStorage.removeItem(KEY_PREFIX + key);
}
