'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as authService from '@/services/auth.service';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (payload: authService.RegisterPayload) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_TOKEN = 'token';
const STORAGE_USER = 'user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
  });

  const loadStored = useCallback(() => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem(STORAGE_TOKEN);
    const userStr = localStorage.getItem(STORAGE_USER);
    let user: User | null = null;
    if (userStr) {
      try {
        user = JSON.parse(userStr) as User;
      } catch {
        localStorage.removeItem(STORAGE_USER);
      }
    }
    setState((s) => ({ ...s, user, token, isLoading: false }));
  }, []);

  useEffect(() => {
    loadStored();
  }, [loadStored]);

  useEffect(() => {
    const handleAuthChange = () => loadStored();
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, [loadStored]);

  const login = useCallback(async (email: string, password: string) => {
    const { user, token } = await authService.login({ email, password });
    localStorage.setItem(STORAGE_TOKEN, token);
    localStorage.setItem(STORAGE_USER, JSON.stringify(user));
    setState({ user, token, isLoading: false });
  }, []);

  const register = useCallback(async (payload: authService.RegisterPayload) => {
    const { user, token } = await authService.register(payload);
    localStorage.setItem(STORAGE_TOKEN, token);
    localStorage.setItem(STORAGE_USER, JSON.stringify(user));
    setState({ user, token, isLoading: false });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_TOKEN);
    localStorage.removeItem(STORAGE_USER);
    setState({ user: null, token: null, isLoading: false });
    window.dispatchEvent(new Event('auth-change'));
  }, []);

  const setUser = useCallback((user: User | null) => {
    setState((s) => ({ ...s, user }));
    if (user && typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_USER, JSON.stringify(user));
    }
  }, []);

  const value: AuthContextValue = {
    ...state,
    login,
    register,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
