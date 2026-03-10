import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GalleryGrid } from '@/sections/gallery/GalleryGrid';

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <GalleryGrid />
      </main>
      <Footer />
    </div>
  );
}
