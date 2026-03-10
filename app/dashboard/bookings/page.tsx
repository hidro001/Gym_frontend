'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { formatDate } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Booking } from '@/types';

export default function AdminBookingsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['bookings', 'admin'],
    queryFn: async () => {
      const { data: res } = await api.get<{ data: Booking[] }>('/bookings?limit=50');
      return res.data;
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Bookings</h1>
      <Card>
        <CardHeader>
          <CardTitle>All bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (data?.length ?? 0) === 0 ? (
            <p className="text-muted-foreground">No bookings.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2">Date</th>
                    <th className="text-left py-2">Time</th>
                    <th className="text-left py-2">Member</th>
                    <th className="text-left py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(data ?? []).map((b) => (
                    <tr key={b._id} className="border-b border-border">
                      <td className="py-2">{formatDate(b.date)}</td>
                      <td className="py-2">{b.startTime} – {b.endTime}</td>
                      <td className="py-2">
                        {typeof b.memberId === 'object' && b.memberId
                          ? `${(b.memberId as { firstName?: string }).firstName} ${(b.memberId as { lastName?: string }).lastName}`
                          : '—'}
                      </td>
                      <td className="py-2">{b.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
