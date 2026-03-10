'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchPrograms } from '@/services/program.service';
import { programs as mockPrograms } from '@/data';
import type { Program } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';

export function ProgramsList() {
  const { data: apiPrograms, isLoading } = useQuery({
    queryKey: ['programs'],
    queryFn: () => fetchPrograms(true),
  });
  const programs: Program[] =
    (apiPrograms ?? []).length > 0 ? (apiPrograms ?? []) : (mockPrograms as Program[]);

  return (
    <div className="py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          overline="Programs"
          title="Our Programs"
          description="From strength to cardio, find the program that fits your goals."
        />
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse overflow-hidden">
                <CardHeader><div className="h-6 bg-muted rounded w-1/2" /></CardHeader>
                <CardContent><div className="h-20 bg-muted rounded" /></CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <Card key={program._id} className="h-full overflow-hidden card-hover hover:shadow-card-hover">
                <CardHeader>
                  <CardTitle className="text-xl">{program.name}</CardTitle>
                  <CardDescription>{program.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {program.duration} weeks · {program.difficulty} · {program.category}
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
