import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProgramsList } from '@/sections/programs/ProgramsList';

export default function ProgramsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ProgramsList />
      </main>
      <Footer />
    </div>
  );
}
