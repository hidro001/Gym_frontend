import { api } from './api';
import type { User } from '@/types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'member' | 'trainer';
}

export async function login(payload: LoginPayload) {
  const { data } = await api.post<{ success: true; user: User; token: string }>(
    '/auth/login',
    payload
  );
  return data;
}

export async function register(payload: RegisterPayload) {
  const { data } = await api.post<{ success: true; user: User; token: string }>(
    '/auth/register',
    payload
  );
  return data;
}

export async function getMe() {
  const { data } = await api.get<{ success: true; user: User }>('/auth/me');
  return data;
}
