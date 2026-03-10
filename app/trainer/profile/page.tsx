'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api, getErrorMessage } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';

const trainerSchema = z.object({
  specialization: z.string().min(1, 'Specialization is required'),
  bio: z.string(),
  hourlyRate: z.coerce.number().min(0).optional(),
  isAvailable: z.boolean().optional(),
});

type TrainerForm = z.infer<typeof trainerSchema>;

export default function TrainerProfilePage() {
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);

  const { data: trainer, isLoading } = useQuery({
    queryKey: ['trainer', 'me'],
    queryFn: async () => {
      const { data } = await api.get<{ trainer: TrainerForm & { certifications?: string[] } }>('/users/profile/me');
      return data.trainer;
    },
  });

  const updateProfile = useMutation({
    mutationFn: (data: TrainerForm) => api.patch('/users/profile/me', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['trainer', 'me'] }),
    onError: (err) => setError(getErrorMessage(err)),
  });

  const { register, handleSubmit } = useForm<TrainerForm>({
    resolver: zodResolver(trainerSchema),
    values: trainer
      ? {
          specialization: trainer.specialization ?? '',
          bio: trainer.bio ?? '',
          hourlyRate: trainer.hourlyRate ?? undefined,
          isAvailable: trainer.isAvailable ?? true,
        }
      : undefined,
  });

  if (isLoading) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Trainer profile</h1>
      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle>Edit profile</CardTitle>
        </CardHeader>
        <CardContent>
          {error && <p className="text-sm text-destructive mb-4">{error}</p>}
          <form onSubmit={handleSubmit((data) => updateProfile.mutate(data))} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization</Label>
              <Input id="specialization" {...register('specialization')} placeholder="e.g. Strength & Conditioning" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <textarea
                id="bio"
                {...register('bio')}
                rows={4}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Short bio..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Hourly rate (optional)</Label>
              <Input id="hourlyRate" type="number" step="0.01" {...register('hourlyRate')} />
            </div>
            <Button type="submit" disabled={updateProfile.isPending}>
              {updateProfile.isPending ? 'Saving...' : 'Save changes'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
