import { api } from './api';
import type { Trainer } from '@/types';

/** Trainer with populated userId (partial user fields from API) */
export type TrainerWithUser = Omit<Trainer, 'userId'> & {
  userId: { firstName: string; lastName: string; email?: string; avatar?: string };
};

export async function fetchTrainers(availableOnly = true): Promise<TrainerWithUser[]> {
  const { data } = await api.get<{ trainers: TrainerWithUser[] }>(
    '/trainers',
    availableOnly ? {} : { params: { available: 'false' } }
  );
  return data.trainers;
}

export async function fetchMyTrainerProfile(): Promise<{ trainer: TrainerWithUser }> {
  const { data } = await api.get<{ success: boolean; trainer: TrainerWithUser }>('/users/profile/me');
  return { trainer: data.trainer };
}

export async function updateMyTrainerProfile(updates: {
  specialization?: string;
  bio?: string;
  certifications?: string[];
  availability?: Array<{ dayOfWeek: number; startTime: string; endTime: string }>;
  hourlyRate?: number;
  isAvailable?: boolean;
}): Promise<{ trainer: TrainerWithUser }> {
  const { data } = await api.patch<{ success: boolean; trainer: TrainerWithUser }>(
    '/users/profile/me',
    updates
  );
  return { trainer: data.trainer };
}
