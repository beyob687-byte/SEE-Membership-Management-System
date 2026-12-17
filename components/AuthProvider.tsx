"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ApiError, AUTH_TOKEN_STORAGE_KEY } from "@/lib/api";
import {
  AUTH_CHANGE_EVENT,
  clearAuthSession,
  fetchCurrentUser,
  getStoredAuthToken,
  getStoredAuthUser,
  loginWithApi,
  normalizeAuthUser,
  registerWithApi,
  saveAuthSession,
  setStoredAuthUser,
  type AuthResponse,
  type AuthUser,
} from "@/lib/auth";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResponse>;
  register: (
    full_name: string,
    email: string,
    password: string
  ) => Promise<AuthResponse>;
  applySession: (token: string, user: AuthUser) => void;
  logout: () => void;
  refreshUser: () => Promise<AuthUser | null>;
  setUser: (user: AuthUser | null) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const logout = useCallback(() => {
    clearAuthSession();
    setToken(null);
    setUserState(null);
  }, []);

  const setUser = useCallback((nextUser: AuthUser | null) => {
    const normalized = nextUser ? normalizeAuthUser(nextUser) : null;
    setUserState(normalized);
    if (normalized) {
      setStoredAuthUser(normalized);
    }
  }, []);

  const applySession = useCallback((nextToken: string, nextUser: AuthUser) => {
    const normalized = normalizeAuthUser(nextUser);
    if (!normalized || !nextToken) return;
    saveAuthSession(nextToken, normalized);
    setToken(nextToken);
    setUserState(normalized);
  }, []);

  const refreshUser = useCallback(async (): Promise<AuthUser | null> => {
    const activeToken = getStoredAuthToken();
    if (!activeToken) {
      setToken(null);
      setUserState(null);
      return null;
    }

    setToken(activeToken);
    try {
      const me = await fetchCurrentUser();
      setUserState(me);
      return me;
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        clearAuthSession();
        setToken(null);
        setUserState(null);
        return null;
      }
      // Keep cached user if backend is temporarily unreachable
      return getStoredAuthUser();
    }
  }, []);

  useEffect(() => {
    let active = true;

    const init = async () => {
      const storedToken = getStoredAuthToken();
      const storedUser = getStoredAuthUser();

      if (!storedToken) {
        if (active) {
          setToken(null);
          setUserState(null);
          setIsLoading(false);
        }
        return;
      }

      if (active) {
        setToken(storedToken);
        if (storedUser) {
          setUserState(storedUser);
        }
      }

      try {
        const me = await fetchCurrentUser();
        if (active) {
          setUserState(me);
        }
      } catch (err) {
        if (active && err instanceof ApiError && err.status === 401) {
          clearAuthSession();
          setToken(null);
          setUserState(null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void init();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === AUTH_TOKEN_STORAGE_KEY) {
        if (!event.newValue) {
          setToken(null);
          setUserState(null);
        } else {
          void refreshUser();
        }
      }
    };

    const handleAuthChanged = () => {
      const nextToken = getStoredAuthToken();
      const nextUser = getStoredAuthUser();
      setToken(nextToken);
      setUserState(nextToken ? nextUser : null);
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(AUTH_CHANGE_EVENT, handleAuthChanged);
    return () => {
      active = false;
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(AUTH_CHANGE_EVENT, handleAuthChanged);
    };
  }, [refreshUser]);

  const login = useCallback(async (email: string, password: string) => {
    const data = await loginWithApi(email, password);
    setToken(data.token);
    setUserState(normalizeAuthUser(data.user));
    return data;
  }, []);

  const register = useCallback(
    async (full_name: string, email: string, password: string) => {
      const data = await registerWithApi(full_name, email, password);
      setToken(data.token);
      setUserState(normalizeAuthUser(data.user));
      return data;
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(token && user?.id && user?.role),
      login,
      register,
      applySession,
      logout,
      refreshUser,
      setUser,
    }),
    [
      user,
      token,
      isLoading,
      login,
      register,
      applySession,
      logout,
      refreshUser,
      setUser,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return ctx;
}
