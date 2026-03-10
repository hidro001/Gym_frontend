'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fetchTrainers, type TrainerWithUser } from '@/services/trainer.service';
import { trainers as mockTrainers } from '@/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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

export function TrainersSection() {
  const { data: trainersData, isLoading } = useQuery({
    queryKey: ['trainers', 'public'],
    queryFn: () => fetchTrainers(true),
  });
  const apiTrainers = trainersData ?? [];
  const trainers: TrainerWithUser[] =
    apiTrainers.length > 0 ? apiTrainers.slice(0, 4) : (mockTrainers as TrainerWithUser[]).slice(0, 4);

  return (
    <Section id="trainers" variant="muted">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <SectionHeading
            overline="Team"
            title="Meet Our Trainers"
            description="Certified professionals dedicated to your progress."
          />
        </motion.div>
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
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {trainers.map((trainer) => (
              <motion.div key={trainer._id} variants={itemVariants}>
                <Card className="group h-full overflow-hidden card-hover hover:shadow-card-hover">
                  <div className="relative h-52 bg-muted overflow-hidden">
                    {trainer.userId && typeof trainer.userId === 'object' && trainer.userId.avatar ? (
                      <Image
                        src={trainer.userId.avatar}
                        alt={`${trainer.userId.firstName} ${trainer.userId.lastName}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl font-bold text-muted-foreground">
                        {trainer.userId && typeof trainer.userId === 'object'
                          ? trainer.userId.firstName[0] + trainer.userId.lastName[0]
                          : '?'}
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <h3 className="font-semibold text-lg">
                      {trainer.userId && typeof trainer.userId === 'object'
                        ? `${trainer.userId.firstName} ${trainer.userId.lastName}`
                        : 'Trainer'}
                    </h3>
                    <p className="text-sm text-primary font-medium">{trainer.specialization}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">{trainer.bio || 'Expert trainer.'}</p>
                    <Button asChild variant="outline" size="sm" className="mt-2 rounded-xl">
                      <Link href="/trainers">View profile</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="rounded-xl">
            <Link href="/trainers">View All Trainers</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
