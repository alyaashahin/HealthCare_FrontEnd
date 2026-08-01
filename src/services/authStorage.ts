import type { AuthSession, AuthUser } from "../types/auth.types";
import { STORAGE_KEYS } from "../utils/constants";
const parseUser = (value: string | null): AuthUser | null => {
  if (!value) return null;
  try {
    return JSON.parse(value) as AuthUser;
  } catch {
    return null;
  }
};
export const authStorage = {
  getToken: () =>
    localStorage.getItem(STORAGE_KEYS.token) ??
    sessionStorage.getItem(STORAGE_KEYS.token),
  getUser: () =>
    parseUser(
      localStorage.getItem(STORAGE_KEYS.user) ??
        sessionStorage.getItem(STORAGE_KEYS.user),
    ),
  save: (session: AuthSession, remember: boolean) => {
    const store = remember ? localStorage : sessionStorage;
    const other = remember ? sessionStorage : localStorage;
    other.removeItem(STORAGE_KEYS.token);
    other.removeItem(STORAGE_KEYS.user);
    store.setItem(STORAGE_KEYS.token, session.token);
    store.setItem(STORAGE_KEYS.user, JSON.stringify(session.user));
    localStorage.setItem(STORAGE_KEYS.remember, String(remember));
  },
  clear: () => {
    [localStorage, sessionStorage].forEach((store) => {
      store.removeItem(STORAGE_KEYS.token);
      store.removeItem(STORAGE_KEYS.user);
    });
    localStorage.removeItem(STORAGE_KEYS.remember);
  },
};
