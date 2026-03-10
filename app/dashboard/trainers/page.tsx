'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminTrainersPage() {
  const { data: trainers, isLoading } = useQuery({
    queryKey: ['trainers'],
    queryFn: async () => {
      const { data } = await api.get<{ trainers: Array<{ _id: string; specialization: string; isAvailable: boolean; userId: { firstName: string; lastName: string; email: string } }> }>('/trainers');
      return data.trainers;
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Trainers</h1>
      <Card>
        <CardHeader>
          <CardTitle>All trainers</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (trainers?.length ?? 0) === 0 ? (
            <p className="text-muted-foreground">No trainers.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2">Name</th>
                    <th className="text-left py-2">Email</th>
                    <th className="text-left py-2">Specialization</th>
                    <th className="text-left py-2">Available</th>
                  </tr>
                </thead>
                <tbody>
                  {(trainers ?? []).map((t) => (
                    <tr key={t._id} className="border-b border-border">
                      <td className="py-2">{t.userId?.firstName} {t.userId?.lastName}</td>
                      <td className="py-2">{t.userId?.email}</td>
                      <td className="py-2">{t.specialization}</td>
                      <td className="py-2">{t.isAvailable ? 'Yes' : 'No'}</td>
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
