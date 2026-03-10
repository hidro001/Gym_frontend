'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Membership } from '@/types';

export default function AdminMembershipsPage() {
  const { data: memberships, isLoading } = useQuery({
    queryKey: ['memberships', 'admin'],
    queryFn: async () => {
      const { data } = await api.get<{ memberships: Membership[] }>('/memberships?active=false');
      return data.memberships;
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Memberships</h1>
      <Card>
        <CardHeader>
          <CardTitle>All plans</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (memberships?.length ?? 0) === 0 ? (
            <p className="text-muted-foreground">No memberships.</p>
          ) : (
            <div className="space-y-2">
              {(memberships ?? []).map((m) => (
                <div
                  key={m._id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-sm text-muted-foreground">{m.durationDays} days</p>
                  </div>
                  <p className="font-semibold">{formatCurrency(m.price)}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
