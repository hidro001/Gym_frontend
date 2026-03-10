import { api } from './api';
import type { Program } from '@/types';

export async function fetchPrograms(activeOnly = true): Promise<Program[]> {
  const { data } = await api.get<{ programs: Program[] }>(
    '/programs',
    activeOnly ? {} : { params: { active: 'false' } }
  );
  return data.programs;
}
