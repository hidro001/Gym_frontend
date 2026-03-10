import { api } from './api';
import type { User } from '@/types';

export interface PaginatedUsers {
  data: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function fetchUsers(params?: {
  role?: string;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedUsers> {
  const { data } = await api.get<{ success: boolean } & PaginatedUsers>('/users', { params });
  return {
    data: data.data,
    total: data.total,
    page: data.page,
    limit: data.limit,
    totalPages: data.totalPages,
  };
}

export async function updateProfile(updates: {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
}): Promise<{ user: User }> {
  const { data } = await api.patch<{ success: boolean; user: User }>('/users/profile', updates);
  return { user: data.user };
}
