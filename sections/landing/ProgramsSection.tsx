'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fetchPrograms } from '@/services/program.service';
import { programs as mockPrograms } from '@/data';
import type { Program } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/layout/SectionHeading';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function ProgramsSection() {
  const { data: programsData, isLoading } = useQuery({
    queryKey: ['programs', 'public'],
    queryFn: () => fetchPrograms(true),
  });
  const apiPrograms = programsData ?? [];
  const programs: Program[] =
    apiPrograms.length > 0 ? apiPrograms.slice(0, 6) : (mockPrograms as Program[]).slice(0, 6);

  return (
    <Section id="programs">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <SectionHeading
            overline="Programs"
            title="Our Programs"
            description="From strength to cardio, find the program that fits your goals."
          />
        </motion.div>
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse overflow-hidden">
                <CardHeader><div className="h-6 bg-muted rounded w-1/2" /></CardHeader>
                <CardContent><div className="h-20 bg-muted rounded" /></CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {programs.map((program) => (
              <motion.div key={program._id} variants={itemVariants}>
                <Card className="group h-full overflow-hidden card-hover hover:shadow-card-hover">
                  <CardHeader>
                    <CardTitle className="text-xl">{program.name}</CardTitle>
                    <CardDescription className="line-clamp-2">{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {program.duration} weeks · {program.difficulty}
                      {program.category ? ` · ${program.category}` : ''}
                    </p>
                    <Button asChild variant="outline" size="sm" className="mt-4 rounded-xl">
                      <Link href="/programs">Learn more</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="rounded-xl">
            <Link href="/programs">View All Programs</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
