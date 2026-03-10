import { api } from './api';
import type { Booking } from '@/types';

export interface BookingsResponse {
  data: Booking[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateBookingPayload {
  trainerId: string;
  programId?: string;
  date: string;
  startTime: string;
  endTime: string;
  notes?: string;
}

export async function fetchBookings(params?: {
  memberId?: string;
  trainerId?: string;
  status?: string;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
}): Promise<BookingsResponse> {
  const { data } = await api.get<{ success: boolean } & BookingsResponse>('/bookings', { params });
  return {
    data: data.data,
    total: data.total,
    page: data.page,
    limit: data.limit,
    totalPages: data.totalPages,
  };
}

export async function createBooking(payload: CreateBookingPayload): Promise<{ booking: Booking }> {
  const { data } = await api.post<{ success: boolean; booking: Booking }>('/bookings', payload);
  return { booking: data.booking };
}

export async function updateBooking(
  id: string,
  updates: { status?: string; date?: string; startTime?: string; endTime?: string; notes?: string }
): Promise<{ booking: Booking }> {
  const { data } = await api.patch<{ success: boolean; booking: Booking }>(`/bookings/${id}`, updates);
  return { booking: data.booking };
}
