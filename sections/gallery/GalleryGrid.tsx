'use client';

import { galleryItems } from '@/data';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/layout/SectionHeading';

export function GalleryGrid() {
  return (
    <div className="py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          overline="Gallery"
          title="Our Space"
          description="A glimpse of our facility and community."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                className="object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
