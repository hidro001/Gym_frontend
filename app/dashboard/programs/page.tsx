'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Program } from '@/types';

export default function AdminProgramsPage() {
  const { data: programs, isLoading } = useQuery({
    queryKey: ['programs', 'admin'],
    queryFn: async () => {
      const { data } = await api.get<{ programs: Program[] }>('/programs?active=false');
      return data.programs;
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Programs</h1>
      <Card>
        <CardHeader>
          <CardTitle>All programs</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (programs?.length ?? 0) === 0 ? (
            <p className="text-muted-foreground">No programs.</p>
          ) : (
            <div className="space-y-2">
              {(programs ?? []).map((p) => (
                <div
                  key={p._id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-muted-foreground">{p.category} · {p.difficulty}</p>
                  </div>
                  <span className={p.isActive ? 'text-primary text-sm' : 'text-muted-foreground text-sm'}>
                    {p.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
