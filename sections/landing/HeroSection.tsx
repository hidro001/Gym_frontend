'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/Container';
import { Users, Dumbbell, BookOpen } from 'lucide-react';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80';

const STATS = [
  { value: '2,500+', label: 'Active Members', icon: Users },
  { value: '50+', label: 'Expert Trainers', icon: Dumbbell },
  { value: '30+', label: 'Training Programs', icon: BookOpen },
];

const PARTICLE_COUNT = 24;

function HeroBackground() {
  return (
    <>
      {/* Layer 1: Blurred gym image */}
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          className="object-cover scale-105 blur-[2px]"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-background/50"
          aria-hidden
        />
      </div>
      {/* Layer 2: Dark gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background"
        aria-hidden
      />
      {/* Layer 3: Orange glow orbs */}
      <div
        className="absolute -top-[30%] -left-[10%] w-[70%] max-w-2xl aspect-square rounded-full opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.5) 0%, transparent 65%)',
          filter: 'blur(70px)',
        }}
      />
      <div
        className="absolute top-1/2 -right-[15%] w-[50%] max-w-xl aspect-square rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary) / 0.4) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[100%] max-w-4xl h-72 opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 100%, hsl(var(--primary) / 0.35), transparent 65%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Layer 4: Edge vignette */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_0%,hsl(var(--background)/0.6)_100%)] pointer-events-none"
        aria-hidden
      />
    </>
  );
}

function HeroParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/30"
          style={{
            width: 4 + (i % 3) * 2,
            height: 4 + (i % 3) * 2,
            left: `${(i * 13 + 7) % 100}%`,
            top: `${(i * 17 + 11) % 100}%`,
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2.5 + (i % 3) * 0.5,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
}

function HeroStatCard({
  value,
  label,
  icon: Icon,
  index,
}: {
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ y: { duration: 3.5 + index * 0.3, repeat: Infinity, ease: 'easeInOut' } }}
      className="w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -8, transition: { duration: 0.2 } }}
        className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm px-4 py-3 sm:px-5 sm:py-4 shadow-card"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-lg sm:text-xl font-bold tabular-nums text-foreground">{value}</p>
          <p className="text-xs sm:text-sm font-medium text-muted-foreground">{label}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

const textReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-center overflow-hidden border-b border-border/50 py-16 sm:py-24 md:py-28 lg:py-32">
      <HeroBackground />
      <HeroParticles />

      <Container className="relative z-10 flex flex-col items-center">
        {/* Content */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            custom={0}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-primary mb-4 sm:mb-5"
          >
            Premium Fitness
          </motion.p>
          <h1 className="overflow-hidden">
            <motion.span
              custom={1}
              variants={textReveal}
              initial="hidden"
              animate="visible"
              className="block text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl text-foreground text-balance leading-[1.1]"
            >
              Transform Your Body.{' '}
            </motion.span>
            <motion.span
              custom={2}
              variants={textReveal}
              initial="hidden"
              animate="visible"
              className="block text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl text-primary text-balance leading-[1.1]"
            >
              Elevate Your Life.
            </motion.span>
          </h1>
          <motion.p
            custom={3}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="mt-5 sm:mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Join EliteFit for professional training, cutting-edge equipment, and a community
            that pushes you to become your best self.
          </motion.p>

          {/* CTAs with glow */}
          <motion.div
            custom={4}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-3 sm:gap-4"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                asChild
                size="lg"
                className="min-w-[140px] sm:min-w-[180px] relative overflow-hidden shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
              >
                <Link href="/register">Get Started</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-w-[140px] sm:min-w-[180px] border-2 hover:bg-primary/10 hover:border-primary/60"
              >
                <Link href="/programs">View Programs</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating stat cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 sm:mt-16 lg:mt-20 w-full max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {STATS.map((stat, index) => (
              <HeroStatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                icon={stat.icon}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
