import { api } from './api';
import type { WorkoutSchedule } from '@/types';

export async function fetchWorkoutSchedules(params?: {
  programId?: string;
  trainerId?: string;
  dayOfWeek?: number;
}): Promise<WorkoutSchedule[]> {
  const { data } = await api.get<{ schedules: WorkoutSchedule[] }>('/workout-schedules', {
    params,
  });
  return data.schedules;
}
