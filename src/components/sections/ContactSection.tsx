import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { clinic } from '@/data/clinic';
import { doctor } from '@/data/doctor';
import { Card } from '@/components/ui/card';
import Container from '@/components/Container';
import MagneticButton from '@/components/MagneticButton';
import Eyebrow from '@/components/Eyebrow';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-[var(--color-ivory)] py-[var(--section-padding)]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={<>We’re here to <em>hear from you</em>.</>}
            description="Reach out to enquire about consultations, treatment areas or appointment availability."
          />
        </Reveal>

        <div className="mt-7 grid gap-6 min-[901px]:grid-cols-2 sm:mt-12 sm:gap-7">
          <Reveal delay={1} className="h-full">
            <Card className="h-full p-[clamp(1.75rem,3vw,2.5rem)]">
              <h3 className="font-display text-[2rem] font-semibold text-ink">{clinic.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{clinic.specialtyLine}</p>

              <ul className="mt-8 grid gap-6">
                <li className="flex items-start gap-[0.9rem]">
                  <MapPin className="mt-1 size-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <div>
                    <strong className="block text-xs font-bold uppercase tracking-[0.08em] text-primary">Location</strong>
                    <span className="mt-0.5 block text-sm">{clinic.location}</span>
                    <small className="mt-0.5 block text-[0.72rem] text-muted-foreground">{clinic.addressNote}</small>
                  </div>
                </li>
                <li className="flex items-start gap-[0.9rem]">
                  <Phone className="mt-1 size-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <div>
                    <strong className="block text-xs font-bold uppercase tracking-[0.08em] text-primary">Phone</strong>
                    <a href={clinic.phoneHref} className="mt-0.5 block text-sm hover:text-gold-700">{clinic.phone}</a>
                  </div>
                </li>
                <li className="flex items-start gap-[0.9rem]">
                  <Mail className="mt-1 size-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <div>
                    <strong className="block text-xs font-bold uppercase tracking-[0.08em] text-primary">Email</strong>
                    <a href={clinic.emailHref} className="mt-0.5 block text-sm hover:text-gold-700">{clinic.email}</a>
                  </div>
                </li>
                <li className="flex items-start gap-[0.9rem]">
                  <Clock className="mt-1 size-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <div>
                    <strong className="block text-xs font-bold uppercase tracking-[0.08em] text-primary">Working Hours</strong>
                    <span className="mt-0.5 block text-sm">
                      {clinic.hours || 'Please contact the clinic to confirm consultation hours.'}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="mt-8 rounded-[var(--radius-md)] border border-teal-100 bg-teal-50 px-6 py-5">
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  Consulting Clinician
                </span>
                <strong className="mt-1.5 block font-display text-[1.5rem] font-semibold text-ink">
                  {doctor.name}
                </strong>
                <p className="text-sm">{doctor.credentials} · {doctor.specialization}</p>
                <small className="mt-1.5 block text-[0.72rem] text-muted-foreground">{doctor.registration}</small>
              </div>

              <MagneticButton asChild variant="gold" className="mt-7">
                <a href={clinic.whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} aria-hidden="true" />
                  Message on WhatsApp
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </MagneticButton>
            </Card>
          </Reveal>

          <Reveal delay={2}>
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-[var(--radius-xl)] border-[1.5px] border-dashed border-teal-200 bg-teal-50 bg-[linear-gradient(rgba(5,138,157,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(5,138,157,0.06)_1px,transparent_1px)] bg-[length:32px_32px] p-10 text-center">
              <span className="mb-6 grid size-[76px] place-items-center rounded-full bg-white text-primary shadow-[0_4px_16px_rgba(1,56,76,0.05)]" aria-hidden="true">
                <MapPin size={32} strokeWidth={1.5} />
              </span>
              <Eyebrow>Map Integration Placeholder</Eyebrow>
              <h3 className="mt-3.5 font-display text-[2rem] font-semibold text-ink">{clinic.location}</h3>
              <p className="mt-3.5 max-w-[42ch] text-sm">
                An embedded Google Map can be added here once the clinic’s exact street address
                and location pin are confirmed.
              </p>
              <MagneticButton asChild variant="outline" size="sm" className="mt-7">
                <a href={clinic.mapsUrl} target="_blank" rel="noreferrer">
                  View Area on Google Maps
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
