import { useLocation } from 'react-router-dom';
import { CalendarCheck2, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { clinic } from '@/data/clinic';
import AppointmentForm from '@/components/AppointmentForm';
import Container from '@/components/Container';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export default function AppointmentSection() {
  const location = useLocation();
  const initialService = (location.state as { service?: string } | null)?.service || '';

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-title"
      className="bg-[linear-gradient(180deg,var(--color-white),var(--color-ivory))] py-[var(--section-padding)]"
    >
      <Container className="grid items-start gap-[clamp(2.5rem,5vw,5rem)] min-[901px]:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Book an Appointment"
            title={<>Let’s start with a <em>conversation</em>.</>}
            description="Share your preferred date, time and treatment area. Send your enquiry directly through WhatsApp or email, or connect a backend later for online submission."
          />
          <div className="mt-8 grid gap-4 text-sm">
            <div className="flex items-start gap-3.5">
              <CalendarCheck2 className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              <span>Enquiry first — appointment confirmed by the clinic</span>
            </div>
            <div className="flex items-start gap-3.5">
              <Clock className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              <span>Please confirm consultation hours when you get in touch</span>
            </div>
          </div>
          <div className="mt-8 grid gap-3.5 border-t border-line pt-8">
            <a href={clinic.phoneHref} className="inline-flex items-center gap-3 text-sm font-semibold text-primary hover:text-gold-700">
              <Phone size={18} aria-hidden="true" /> {clinic.phone}
            </a>
            <a href={clinic.emailHref} className="inline-flex items-center gap-3 text-sm font-semibold text-primary hover:text-gold-700">
              <Mail size={18} aria-hidden="true" /> {clinic.email}
            </a>
            <a href={clinic.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-sm font-semibold text-primary hover:text-gold-700">
              <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={1} className="rounded-[var(--radius-xl)] border border-line bg-card p-[clamp(1.5rem,3vw,2.5rem)] shadow-[0_14px_40px_rgba(1,56,76,0.09)]">
          <div className="mb-6 border-b border-line pb-6">
            <h3 className="font-display text-[2rem] font-semibold text-ink">Appointment Enquiry Form</h3>
            <p className="mt-1 text-xs text-muted-foreground">Fields marked * are required.</p>
          </div>
          <AppointmentForm initialService={initialService} />
        </Reveal>
      </Container>
    </section>
  );
}
