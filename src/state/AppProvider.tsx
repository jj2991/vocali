/**
 * Estado do usuário logado. As telas chamam `apply` com uma ação pura de state/actions.ts;
 * aqui a mudança é gravada e só então publicada. Se a gravação falhar, nada muda e a tela recebe o erro.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { snapshot, type Snapshot } from '../domain/derive';
import type { UserData, UserProfile } from '../domain/types';
import * as auth from '../features/auth/authService';
import { buildDemoData } from '../features/demo/seed';
import { emptyUserData, loadUserData, saveUserData } from '../storage/userData';
import type { Result } from './actions';

type Status = 'loading' | 'ready' | 'error';

export type SaveResult<T = void> = { ok: true; value: T } | { ok: false; error: string };

interface AppCtx {
  status: Status;
  loadError?: string;
  retryLoad: () => void;
  user: UserProfile | null;
  data: UserData;
  snap: Snapshot;
  now: () => Date;
  apply: <T = void>(fn: (d: UserData, now: Date) => Result<T>) => Promise<SaveResult<T>>;
  renameUser: (name: string) => Promise<SaveResult>;
  restoreDemoData: () => Promise<SaveResult>;
  clearAllData: () => Promise<SaveResult>;
}

const Ctx = createContext<AppCtx | null>(null);

const errMsg = (e: unknown) =>
  e instanceof auth.AuthError ? e.message : 'Não foi possível salvar. Verifique o espaço do aparelho e tente novamente.';

const systemNow = () => new Date();

export function AppProvider({ children, now = systemNow }: { children: ReactNode; now?: () => Date }) {
  const [status, setStatus] = useState<Status>('loading');
  const [loadError, setLoadError] = useState<string>();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [data, setData] = useState<UserData>(() => emptyUserData(now()));
  const dataRef = useRef<UserData>(data);
  const userRef = useRef<UserProfile | null>(null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const publish = (d: UserData) => {
    dataRef.current = d;
    setData(d);
  };

  const openUser = useCallback(
    async (u: UserProfile, seedDemo: boolean) => {
      let d = await loadUserData(u.id);
      if (!d) {
        d = seedDemo ? buildDemoData(now()) : emptyUserData(now());
        await saveUserData(u.id, d);
      }
      userRef.current = u;
      publish(d);
      setUser(u);
    },
    [now],
  );

  const load = useCallback(async () => {
    setStatus('loading');
    setLoadError(undefined);
    try {
      // Sem tela de login: o app abre direto, com o perfil local (criado com dados de exemplo na primeira vez).
      const u = await auth.currentUser();
      if (u) await openUser(u, false);
      else await openUser((await auth.loginDemo()).user, true);
      setStatus('ready');
    } catch {
      setLoadError('Não foi possível carregar seus dados.');
      setStatus('error');
    }
  }, [openUser]);

  useEffect(() => {
    load();
  }, [load]);

  const apply = useCallback(
    <T,>(fn: (d: UserData, now: Date) => Result<T>) => {
      const run = async (): Promise<SaveResult<T>> => {
        const u = userRef.current;
        if (!u) return { ok: false, error: 'Entre na sua conta para continuar.' };
        const r = fn(dataRef.current, now());
        if ('error' in r) return { ok: false, error: r.error };
        if (r.next !== dataRef.current) {
          try {
            await saveUserData(u.id, r.next);
          } catch (e) {
            return { ok: false, error: errMsg(e) };
          }
          publish(r.next);
        }
        return { ok: true, value: r.value };
      };
      const p = queue.current.then(run, run);
      queue.current = p;
      return p;
    },
    [now],
  );



  const snap = useMemo(() => snapshot(data, now()), [data, now]);

  const value = useMemo<AppCtx>(
    () => ({
      status,
      loadError,
      retryLoad: load,
      user,
      data,
      snap,
      now,
      apply,
      renameUser: async (name) => {
        if (!userRef.current) return { ok: false, error: 'Sem sessão.' };
        try {
          const u = await auth.updateName(userRef.current.id, name);
          userRef.current = u;
          setUser(u);
          return { ok: true, value: undefined };
        } catch (e) {
          return { ok: false, error: errMsg(e) };
        }
      },
      restoreDemoData: () => apply((d, t) => ({ next: { ...buildDemoData(t), settings: d.settings }, value: undefined })),
      clearAllData: () => apply((d, t) => ({ next: { ...emptyUserData(t), settings: d.settings }, value: undefined })),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [status, loadError, load, user, data, snap, now, apply],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp fora do AppProvider');
  return v;
}
