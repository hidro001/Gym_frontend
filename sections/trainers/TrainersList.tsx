'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import { fetchTrainers, type TrainerWithUser } from '@/services/trainer.service';
import { trainers as mockTrainers } from '@/data';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';

export function TrainersList() {
  const { data: apiTrainers, isLoading } = useQuery({
    queryKey: ['trainers'],
    queryFn: () => fetchTrainers(true),
  });
  const trainers: TrainerWithUser[] =
    (apiTrainers ?? []).length > 0 ? (apiTrainers ?? []) : (mockTrainers as TrainerWithUser[]);

  return (
    <div className="py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          overline="Team"
          title="Our Trainers"
          description="Certified professionals dedicated to your progress."
        />
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="animate-pulse overflow-hidden">
                <div className="h-52 bg-muted rounded-t-card-lg" />
                <CardHeader><div className="h-4 bg-muted rounded w-2/3" /></CardHeader>
                <CardContent><div className="h-10 bg-muted rounded" /></CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((trainer) => (
              <Card key={trainer._id} className="h-full overflow-hidden card-hover hover:shadow-card-hover group">
                <div className="relative h-52 bg-muted overflow-hidden">
                  {trainer.userId?.avatar ? (
                    <Image
                      src={trainer.userId.avatar}
                      alt={`${trainer.userId.firstName} ${trainer.userId.lastName}`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-4xl font-bold text-muted-foreground">
                      {trainer.userId?.firstName?.[0]}{trainer.userId?.lastName?.[0]}
                    </div>
                  )}
                </div>
                <CardHeader>
                  <h3 className="font-semibold text-lg">
                    {trainer.userId?.firstName} {trainer.userId?.lastName}
                  </h3>
                  <p className="text-sm text-primary font-medium">{trainer.specialization}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {trainer.bio || 'Expert trainer.'}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
