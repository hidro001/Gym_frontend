import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PricingList } from '@/sections/pricing/PricingList';

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PricingList />
      </main>
      <Footer />
    </div>
  );
}
