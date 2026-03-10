'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getErrorMessage } from '@/services/api';
import { useState } from 'react';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function TrainerAvailabilityPage() {
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);

  const { data: trainer } = useQuery({
    queryKey: ['trainer', 'me'],
    queryFn: async () => {
      const { data } = await api.get<{ trainer: { availability: Array<{ dayOfWeek: number; startTime: string; endTime: string }>; isAvailable: boolean } }>('/users/profile/me');
      return data.trainer;
    },
  });

  const updateAvailability = useMutation({
    mutationFn: (body: { availability: Array<{ dayOfWeek: number; startTime: string; endTime: string }>; isAvailable?: boolean }) =>
      api.patch('/users/profile/me', body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['trainer', 'me'] }),
    onError: (err) => setError(getErrorMessage(err)),
  });

  const availability = trainer?.availability ?? [];

  const handleToggleAvailable = () => {
    setError(null);
    updateAvailability.mutate({ availability: trainer?.availability ?? [], isAvailable: !trainer?.isAvailable });
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Availability</h1>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Status</CardTitle>
          <Button
            variant={trainer?.isAvailable ? 'default' : 'secondary'}
            onClick={handleToggleAvailable}
            disabled={updateAvailability.isPending}
          >
            {trainer?.isAvailable ? 'Available' : 'Unavailable'}
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            When available, members can book sessions with you. Update your weekly slots below (optional).
          </p>
          {availability.length > 0 && (
            <ul className="mt-4 space-y-2">
              {availability.map((slot, i) => (
                <li key={i} className="text-sm">
                  {DAYS[slot.dayOfWeek]}: {slot.startTime} – {slot.endTime}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
