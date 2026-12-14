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
  clearAuthSession,
  fetchCurrentUser,
  getStoredAuthToken,
  getStoredAuthUser,
  loginWithApi,
  registerWithApi,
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
    setUserState(nextUser);
    if (nextUser) {
      setStoredAuthUser(nextUser);
    }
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

    window.addEventListener("storage", handleStorage);
    return () => {
      active = false;
      window.removeEventListener("storage", handleStorage);
    };
  }, [refreshUser]);

  const login = useCallback(async (email: string, password: string) => {
    const data = await loginWithApi(email, password);
    setToken(data.token);
    setUserState(data.user);
    return data;
  }, []);

  const register = useCallback(
    async (full_name: string, email: string, password: string) => {
      const data = await registerWithApi(full_name, email, password);
      setToken(data.token);
      setUserState(data.user);
      return data;
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(token && user),
      login,
      register,
      logout,
      refreshUser,
      setUser,
    }),
    [user, token, isLoading, login, register, logout, refreshUser, setUser]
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
