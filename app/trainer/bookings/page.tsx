'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Booking } from '@/types';

export default function TrainerBookingsPage() {
  const queryClient = useQueryClient();
  const { data: bookings, isLoading } = useQuery({
    queryKey: ['bookings'],
    queryFn: async () => {
      const { data } = await api.get<{ data: Booking[] }>('/bookings');
      return data.data;
    },
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.patch(`/bookings/${id}`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bookings'] }),
  });

  if (isLoading) {
    return <p className="text-muted-foreground">Loading...</p>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">My Bookings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Sessions</CardTitle>
          <CardContent className="pt-4">
            {(bookings?.length ?? 0) === 0 ? (
              <p className="text-muted-foreground">No bookings assigned.</p>
            ) : (
              <ul className="space-y-3">
                {(bookings ?? []).map((b) => (
                  <li
                    key={b._id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-4"
                  >
                    <div>
                      <p className="font-medium">
                        {formatDate(b.date)} · {b.startTime} – {b.endTime}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Member:{' '}
                        {typeof b.memberId === 'object' && b.memberId
                          ? `${(b.memberId as { firstName?: string }).firstName} ${(b.memberId as { lastName?: string }).lastName}`
                          : '—'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full px-2 py-1 text-xs font-medium bg-muted">
                        {b.status}
                      </span>
                      {b.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variant="default"
                            onClick={() => updateStatus.mutate({ id: b._id, status: 'confirmed' })}
                            disabled={updateStatus.isPending}
                          >
                            Confirm
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updateStatus.mutate({ id: b._id, status: 'cancelled' })}
                            disabled={updateStatus.isPending}
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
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
