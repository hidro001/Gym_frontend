import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TrainersList } from '@/sections/trainers/TrainersList';

export default function TrainersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <TrainersList />
      </main>
      <Footer />
    </div>
  );
}
