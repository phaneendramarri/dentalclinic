import { useEffect } from 'react';
import AboutClinic from '@/components/sections/AboutClinic';
import AppointmentSection from '@/components/sections/AppointmentSection';
import PageHeader from '@/components/PageHeader';
import WhyChooseUs from '@/components/sections/WhyChooseUs';

export default function About() {
  useEffect(() => {
    document.title = 'About Us | Polu Dental Implant Clinic, Kadapa';
  }, []);

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="About Us"
        title={<>A practice shaped around <em>care and precision</em>.</>}
        description="Learn about the philosophy, clinical grounding and patient-focused approach behind Polu Dental Implant Clinic."
      />
      <AboutClinic />
      <WhyChooseUs />
      <AppointmentSection />
    </main>
  );
}
