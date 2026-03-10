'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { formatDate } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminContactsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      const { data: res } = await api.get<{ data: Array<{ _id: string; name: string; email: string; subject: string; message: string; isRead: boolean; createdAt: string }> }>('/contact');
      return res.data;
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Contact submissions</h1>
      <Card>
        <CardHeader>
          <CardTitle>Messages</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : (data?.length ?? 0) === 0 ? (
            <p className="text-muted-foreground">No messages.</p>
          ) : (
            <ul className="space-y-4">
              {(data ?? []).map((c) => (
                <li key={c._id} className="rounded-lg border border-border p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{c.name} &lt;{c.email}&gt;</p>
                      <p className="text-sm text-muted-foreground">{formatDate(c.createdAt)}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${c.isRead ? 'bg-muted' : 'bg-primary/20 text-primary'}`}>
                      {c.isRead ? 'Read' : 'New'}
                    </span>
                  </div>
                  <p className="mt-2 font-medium">{c.subject}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.message}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
