"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { User } from "@/lib/types";

export interface AuthContextValue {
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
  loginAsGuest: () => void;
  isAuthenticated: boolean;
  saveScore: (entry: { game: string; score: number; name: string }) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("arcadebot-user");
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      }
    } catch {
      // ignore corrupt localStorage
    }
    setHydrated(true);
  }, []);

  const login = useCallback((name: string) => {
    const u: User = { name };
    setUser(u);
    try {
      localStorage.setItem("arcadebot-user", JSON.stringify(u));
    } catch {
      // storage full or unavailable
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem("arcadebot-user");
    } catch {
      // ignore
    }
  }, []);

  const loginAsGuest = useCallback(() => {
    const u: User = { name: "INVITADO" };
    setUser(u);
    try {
      localStorage.setItem("arcadebot-user", JSON.stringify(u));
    } catch {
      // ignore
    }
  }, []);

  const saveScore = useCallback((entry: { game: string; score: number; name: string }) => {
    try {
      const all = JSON.parse(localStorage.getItem("arcadebot-scores") || "[]");
      all.push({ ...entry, timestamp: Date.now() });
      localStorage.setItem("arcadebot-scores", JSON.stringify(all));
    } catch {
      // ignore
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: hydrated ? user : null,
        login,
        logout,
        loginAsGuest,
        isAuthenticated: hydrated ? user !== null : false,
        saveScore,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
