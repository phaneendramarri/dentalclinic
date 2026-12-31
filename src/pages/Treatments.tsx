import { useEffect } from 'react';
import AppointmentSection from '@/components/sections/AppointmentSection';
import KineticRibbon from '@/components/KineticRibbon';
import PageHeader from '@/components/PageHeader';
import TreatmentsSection from '@/components/sections/TreatmentsSection';

export default function Treatments() {
  useEffect(() => {
    document.title = 'Treatments & Clinical Focus | Polu Dental Implant Clinic';
  }, []);

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Treatments"
        title={<>Areas of <em>clinical focus</em>.</>}
        description="Restorative, prosthodontic and implant-focused areas informed by documented postgraduate clinical training."
      />
      <KineticRibbon />
      <TreatmentsSection />
      <AppointmentSection />
    </main>
  );
}
