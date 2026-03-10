'use client';

import { useAuth } from '@/context/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TrainerDashboardPage() {
  const { user } = useAuth();
  const { data: trainer } = useQuery({
    queryKey: ['trainer', 'me'],
    queryFn: async () => {
      const { data } = await api.get<{ trainer: unknown }>('/users/profile/me');
      return data.trainer;
    },
  });

  const { data: bookingsData } = useQuery({
    queryKey: ['bookings', 'trainer'],
    queryFn: async () => {
      const { data } = await api.get<{ data: unknown[] }>('/bookings');
      return data.data;
    },
  });

  const bookings = bookingsData ?? [];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">
        Welcome, {user?.firstName}
      </h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>My profile</CardTitle>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                {trainer && typeof trainer === 'object' && 'specialization' in trainer
                  ? (trainer as { specialization: string }).specialization
                  : 'Update your specialization and availability.'}
              </p>
              <Button asChild variant="outline" className="mt-4">
                <Link href="/trainer/profile">Edit profile</Link>
              </Button>
            </CardContent>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Assigned sessions</CardTitle>
            <CardContent className="pt-4">
              <p className="text-2xl font-bold">{bookings.length}</p>
              <p className="text-sm text-muted-foreground">Total bookings</p>
              <Button asChild variant="outline" className="mt-4">
                <Link href="/trainer/bookings">View all</Link>
              </Button>
            </CardContent>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
