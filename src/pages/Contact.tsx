import { useEffect } from 'react';
import AppointmentSection from '@/components/sections/AppointmentSection';
import ContactSection from '@/components/sections/ContactSection';
import PageHeader from '@/components/PageHeader';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact & Appointments | Polu Dental Implant Clinic';
  }, []);

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Contact"
        title={<>Get in <em>touch</em>.</>}
        description="Contact Polu Dental Implant Clinic in Kadapa for enquiries and appointment availability."
      />
      <ContactSection />
      <AppointmentSection />
    </main>
  );
}
