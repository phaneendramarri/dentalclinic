import { useEffect } from 'react';
import AboutClinic from '@/components/sections/AboutClinic';
import AppointmentSection from '@/components/sections/AppointmentSection';
import ContactSection from '@/components/sections/ContactSection';
import DoctorSection from '@/components/sections/DoctorSection';
import GallerySection from '@/components/sections/GallerySection';
import Hero from '@/components/sections/Hero';
import KineticRibbon from '@/components/KineticRibbon';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import TreatmentsSection from '@/components/sections/TreatmentsSection';
import WhyChooseUs from '@/components/sections/WhyChooseUs';

export default function Home() {
  useEffect(() => {
    document.title = 'Polu Dental Implant Clinic | Prosthodontics & Implant Care in Kadapa';
  }, []);

  return (
    <main id="main-content">
      <Hero />
      <KineticRibbon />
      <AboutClinic />
      <DoctorSection />
      <TreatmentsSection compact />
      <WhyChooseUs />
      <GallerySection compact />
      <TestimonialsSection />
      <AppointmentSection />
      <KineticRibbon className="hidden sm:block" />
      <ContactSection />
    </main>
  );
}
