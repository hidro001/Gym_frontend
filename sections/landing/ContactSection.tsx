'use client';

import { motion } from 'framer-motion';
import { ContactForm } from '@/sections/contact/ContactForm';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/layout/SectionHeading';

export function ContactSection() {
  return (
    <Section id="contact" variant="muted">
      <Container size="narrow">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <SectionHeading
            overline="Contact"
            title="Get In Touch"
            description="Have questions? Send us a message and we will get back to you."
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <ContactForm />
        </motion.div>
      </Container>
    </Section>
  );
}
