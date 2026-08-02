/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AuthSession, AuthUser } from "../../../types/auth.types";
import { authStorage } from "../../../services/authStorage";
interface AuthValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  saveSession: (session: AuthSession, remember: boolean) => void;
  logout: () => void;
}
const AuthContext = createContext<AuthValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() =>
    authStorage.getToken() ? authStorage.getUser() : null,
  );
  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user && authStorage.getToken()),
      saveSession: (session: AuthSession, remember: boolean) => {
        authStorage.save(session, remember);
        setUser(session.user);
      },
      logout: () => {
        authStorage.clear();
        setUser(null);
      },
    }),
    [user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
