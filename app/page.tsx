import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/sections/landing/HeroSection';
import { ProgramsSection } from '@/sections/landing/ProgramsSection';
import { TrainersSection } from '@/sections/landing/TrainersSection';
import { PricingSection } from '@/sections/landing/PricingSection';
import { TestimonialsSection } from '@/sections/landing/TestimonialsSection';
import { GallerySection } from '@/sections/landing/GallerySection';
import { ContactSection } from '@/sections/landing/ContactSection';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProgramsSection />
        <TrainersSection />
        <PricingSection />
        <TestimonialsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
