import { useEffect } from 'react';
import AppointmentSection from '@/components/sections/AppointmentSection';
import DoctorSection from '@/components/sections/DoctorSection';
import KineticRibbon from '@/components/KineticRibbon';
import PageHeader from '@/components/PageHeader';
import WhyChooseUs from '@/components/sections/WhyChooseUs';

export default function Doctor() {
  useEffect(() => {
    document.title = 'Our Doctor | Polu Dental Implant Clinic, Kadapa';
  }, []);

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Our Doctor"
        title="Qualifications, experience and clinical focus."
        description="The complete professional profile of Dr. Polu Amadan Mohan Reddy, BDS, MDS (Prosthodontist), sourced from his curriculum vitae."
      />
      <KineticRibbon />
      <DoctorSection expanded />
      <WhyChooseUs />
      <AppointmentSection />
    </main>
  );
}
