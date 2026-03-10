'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '@/data';
import { Card, CardContent } from '@/components/ui/card';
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

export function TestimonialsSection() {
  const displayTestimonials = testimonials.slice(0, 3);

  return (
    <Section id="testimonials" variant="muted">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <SectionHeading
            overline="Testimonials"
            title="What Members Say"
            description="Real stories from our community."
          />
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayTestimonials.map((t) => (
            <motion.div key={t.id} variants={itemVariants}>
              <Card className="h-full relative card-hover hover:shadow-card-hover overflow-hidden">
                <Quote className="absolute top-5 right-5 h-10 w-10 text-primary/20 pointer-events-none" />
                <CardContent className="pt-8 pb-8">
                  <p className="text-muted-foreground italic text-base leading-relaxed">&ldquo;{t.message}&rdquo;</p>
                  <div className="mt-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < t.rating ? 'fill-primary text-primary' : 'text-muted'}`}
                      />
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    {t.image ? (
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-border">
                        <Image
                          src={t.image}
                          alt={t.name}
                          fill
                          className="object-cover"
                          sizes="44px"
                        />
                      </div>
                    ) : null}
                    <div>
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
