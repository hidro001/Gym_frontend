import { api } from './api';

export interface DashboardStats {
  totalMembers: number;
  totalTrainers: number;
  totalBookings: number;
  totalRevenue: number;
  bookingsByStatus: Record<string, number>;
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const { data } = await api.get<{ success: boolean } & DashboardStats>('/analytics/dashboard');
  return {
    totalMembers: data.totalMembers,
    totalTrainers: data.totalTrainers,
    totalBookings: data.totalBookings,
    totalRevenue: data.totalRevenue,
    bookingsByStatus: data.bookingsByStatus ?? {},
  };
}
