'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { fetchMemberships } from '@/services/membership.service';
import { memberships as mockMemberships } from '@/data';
import type { Membership } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/layout/SectionHeading';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function PricingSection() {
  const { data: membershipsData, isLoading } = useQuery({
    queryKey: ['memberships', 'public'],
    queryFn: () => fetchMemberships(true),
  });
  const apiMemberships = membershipsData ?? [];
  const memberships: Membership[] =
    apiMemberships.length > 0 ? apiMemberships : (mockMemberships as Membership[]);

  return (
    <Section id="pricing">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <SectionHeading
            overline="Pricing"
            title="Membership Plans"
            description="Choose the plan that fits your commitment."
          />
        </motion.div>
        {isLoading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader><div className="h-8 bg-muted rounded w-1/2" /></CardHeader>
                <CardContent><div className="h-24 bg-muted rounded" /></CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto"
          >
            {memberships.map((plan) => (
              <motion.div key={plan._id} variants={itemVariants}>
                <Card className="flex flex-col h-full card-hover hover:shadow-card-hover">
                  <CardHeader>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <p className="mt-4 text-3xl font-bold tracking-tight">
                      {formatCurrency(plan.price)}
                      <span className="text-sm font-normal text-muted-foreground"> / {plan.durationDays} days</span>
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {(plan.features || []).map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full rounded-xl" size="lg">
                      <Link href="/register">Get Started</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="rounded-xl">
            <Link href="/pricing">Compare All Plans</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
