'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchDashboardStats } from '@/services/analytics.service';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics', 'dashboard'],
    queryFn: fetchDashboardStats,
  });

  if (isLoading) {
    return <p className="text-muted-foreground">Loading...</p>;
  }

  const stats = [
    { label: 'Total members', value: data?.totalMembers ?? 0, href: '/dashboard/users?role=member' },
    { label: 'Total trainers', value: data?.totalTrainers ?? 0, href: '/dashboard/trainers' },
    { label: 'Total bookings', value: data?.totalBookings ?? 0, href: '/dashboard/bookings' },
    { label: 'Revenue', value: formatCurrency(data?.totalRevenue ?? 0) },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {stat.href ? (
                <Link href={stat.href} className="text-2xl font-bold hover:underline">
                  {stat.value}
                </Link>
              ) : (
                <p className="text-2xl font-bold">{stat.value}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      {data?.bookingsByStatus && Object.keys(data.bookingsByStatus).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Bookings by status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {Object.entries(data.bookingsByStatus).map(([status, count]) => (
                <span key={status} className="rounded-full bg-muted px-3 py-1 text-sm">
                  {status}: {count}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
