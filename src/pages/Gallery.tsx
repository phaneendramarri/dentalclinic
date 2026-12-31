import { useEffect } from 'react';
import GallerySection from '@/components/sections/GallerySection';
import PageHeader from '@/components/PageHeader';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

export default function Gallery() {
  useEffect(() => {
    document.title = 'Gallery | Polu Dental Implant Clinic, Kadapa';
  }, []);

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Gallery"
        title={<>A glimpse of the <em>experience</em>.</>}
        description="Illustrative imagery representing a calm, professional dental care environment."
      />
      <GallerySection />
      <TestimonialsSection />
    </main>
  );
}
