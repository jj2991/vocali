import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { palette, type Palette } from '../config/brand';
import type { ThemePreference } from '../domain/types';
import { readJson, writeJson } from '../storage/kv';

interface ThemeCtx {
  colors: Palette;
  scheme: 'light' | 'dark';
  preference: ThemePreference;
  setPreference: (p: ThemePreference) => void;
}

const Ctx = createContext<ThemeCtx | null>(null);
const KEY = 'theme';

/** Tema do aparelho (vale também na tela de login). Preferência salva localmente. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [preference, setPref] = useState<ThemePreference>('sistema');

  useEffect(() => {
    readJson<ThemePreference>(KEY).then((p) => p && setPref(p)).catch(() => {});
  }, []);

  const setPreference = useCallback((p: ThemePreference) => {
    setPref(p);
    writeJson(KEY, p).catch(() => {});
  }, []);

  const scheme: 'light' | 'dark' = preference === 'sistema' ? (system === 'dark' ? 'dark' : 'light') : preference === 'escuro' ? 'dark' : 'light';
  const value = useMemo(() => ({ colors: palette[scheme], scheme, preference, setPreference }), [scheme, preference, setPreference]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTheme(): ThemeCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useTheme fora do ThemeProvider');
  return v;
}
