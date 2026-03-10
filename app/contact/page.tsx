import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ContactForm } from '@/sections/contact/ContactForm';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-14 sm:py-20 lg:py-24">
        <Container size="narrow">
          <SectionHeading
            overline="Contact"
            title="Get In Touch"
            description="Have questions? Send us a message and we will get back to you."
          />
          <ContactForm />
        </Container>
      </main>
      <Footer />
    </div>
  );
}
