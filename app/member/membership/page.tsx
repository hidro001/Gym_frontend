'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchMyMembership, fetchMemberships } from '@/services/membership.service';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function MemberMembershipPage() {
  const { data: membership, isLoading } = useQuery({
    queryKey: ['membership', 'my'],
    queryFn: fetchMyMembership,
  });

  const { data: plans } = useQuery({
    queryKey: ['memberships'],
    queryFn: () => fetchMemberships(true),
  });

  if (isLoading) {
    return <p className="text-muted-foreground">Loading...</p>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">My Membership</h1>
      {membership ? (
        <Card>
          <CardHeader>
            <CardTitle>{membership.membership.name}</CardTitle>
            <CardContent className="pt-4">
              <p className="text-muted-foreground">
                Valid from {formatDate(membership.startDate)} to {formatDate(membership.endDate)}
              </p>
              <p className="mt-2">
                Status:{' '}
                <span className={membership.isActive ? 'text-primary font-medium' : 'text-muted-foreground'}>
                  {membership.isActive ? 'Active' : 'Expired'}
                </span>
              </p>
              <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
                {(membership.membership.features || []).map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>
              {!membership.isActive && (
                <Button asChild className="mt-6">
                  <Link href="/pricing">Renew membership</Link>
                </Button>
              )}
            </CardContent>
          </CardHeader>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No active membership</CardTitle>
            <CardContent className="pt-4">
              <p className="text-muted-foreground mb-4">Purchase a plan to access the gym and book sessions.</p>
              <Button asChild>
                <Link href="/pricing">View plans</Link>
              </Button>
            </CardContent>
          </CardHeader>
        </Card>
      )}
      {plans && plans.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Available plans</CardTitle>
            <CardContent className="pt-4">
              <ul className="space-y-2">
                {plans.map((p) => (
                  <li key={p._id} className="flex justify-between items-center">
                    <span>{p.name}</span>
                    <span>{formatCurrency(p.price)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </CardHeader>
        </Card>
      )}
    </div>
  );
}
