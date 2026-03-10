'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { fetchBookings, createBooking, type CreateBookingPayload } from '@/services/booking.service';
import { fetchTrainers } from '@/services/trainer.service';
import { getErrorMessage } from '@/services/api';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Booking } from '@/types';

const bookSchema = z.object({
  trainerId: z.string().min(1, 'Select a trainer'),
  date: z.string().min(1, 'Date is required'),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  notes: z.string().optional(),
});

type BookForm = z.infer<typeof bookSchema>;

export default function MemberBookingsPage() {
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);

  const { data: bookingsData, isLoading } = useQuery({
    queryKey: ['bookings', 'my'],
    queryFn: () => fetchBookings(),
  });
  const bookings = bookingsData?.data ?? [];

  const { data: trainers } = useQuery({
    queryKey: ['trainers'],
    queryFn: () => fetchTrainers(true),
  });

  const createBookingMutation = useMutation({
    mutationFn: (payload: CreateBookingPayload) => createBooking(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      reset();
      setError(null);
    },
    onError: (err) => setError(getErrorMessage(err)),
  });

  const { register, handleSubmit, reset } = useForm<BookForm>({
    resolver: zodResolver(bookSchema),
  });

  const handleBook = (formData: BookForm) => {
    createBookingMutation.mutate({
      trainerId: formData.trainerId,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      notes: formData.notes,
    });
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">My Bookings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Book a session</CardTitle>
          <CardContent className="pt-4">
            {error && <p className="text-sm text-destructive mb-4">{error}</p>}
            <form
              onSubmit={handleSubmit(handleBook)}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
            >
              <div className="space-y-2">
                <Label>Trainer</Label>
                <select
                  {...register('trainerId')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Select</option>
                  {(trainers ?? []).map((t) => (
                    <option key={t._id} value={t._id}>
                      {typeof t.userId === 'object' && t.userId
                        ? `${t.userId.firstName} ${t.userId.lastName}`
                        : t._id}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" {...register('date')} />
              </div>
              <div className="space-y-2">
                <Label>Start time</Label>
                <Input type="time" {...register('startTime')} />
              </div>
              <div className="space-y-2">
                <Label>End time</Label>
                <Input type="time" {...register('endTime')} />
              </div>
              <div className="flex items-end">
                <Button type="submit" disabled={createBookingMutation.isPending}>
                  {createBookingMutation.isPending ? 'Booking...' : 'Book'}
                </Button>
              </div>
            </form>
          </CardContent>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming & past sessions</CardTitle>
          <CardContent className="pt-4">
            {isLoading ? (
              <p className="text-muted-foreground">Loading...</p>
            ) : bookings.length === 0 ? (
              <p className="text-muted-foreground">No bookings yet.</p>
            ) : (
              <ul className="space-y-3">
                {bookings.map((b) => (
                  <li
                    key={b._id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-4"
                  >
                    <div>
                      <p className="font-medium">
                        {formatDate(b.date)} · {b.startTime} – {b.endTime}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Trainer:{' '}
                        {typeof b.trainerId === 'object' && b.trainerId && 'userId' in b.trainerId
                          ? `${(b.trainerId.userId as { firstName?: string; lastName?: string })?.firstName} ${(b.trainerId.userId as { lastName?: string })?.lastName}`
                          : '—'}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        b.status === 'confirmed'
                          ? 'bg-primary/20 text-primary'
                          : b.status === 'pending'
                          ? 'bg-yellow-500/20 text-yellow-600'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {b.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </CardHeader>
      </Card>
    </div>
  );
}
