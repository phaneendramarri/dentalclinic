import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/Container';
import MagneticButton from '@/components/MagneticButton';
import DoctorProfile from '@/components/DoctorProfile';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

interface DoctorSectionProps {
  expanded?: boolean;
}

export default function DoctorSection({ expanded = false }: DoctorSectionProps) {
  return (
    <section id="doctor" aria-labelledby="doctor-title" className="py-[var(--section-padding)]">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={expanded ? 'Professional Profile' : 'Our Doctor'}
            title={
              expanded ? (
                <>Dr. Polu Amadan Mohan <em>Reddy</em></>
              ) : (
                <>Expertise led by <em>specialist training</em></>
              )
            }
            description={
              expanded
                ? 'Complete professional profile compiled from the doctor’s curriculum vitae.'
                : 'Get to know the qualifications, clinical experience and areas of focus behind our care.'
            }
          />
          {!expanded && (
            <MagneticButton asChild variant="outline">
              <Link to="/doctor">
                Full Doctor Profile
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </MagneticButton>
          )}
        </Reveal>

        <DoctorProfile expanded={expanded} />
      </Container>
    </section>
  );
}
