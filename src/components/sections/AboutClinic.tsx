import { HeartHandshake, ShieldCheck, Sparkles, Stethoscope, type LucideIcon } from 'lucide-react';
import { clinic } from '@/data/clinic';
import { featureImages } from '@/data/gallery';
import { Link } from 'react-router-dom';
import Container from '@/components/Container';
import MagneticButton from '@/components/MagneticButton';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import Sparkle from '@/components/Sparkles';
import SpotlightCard from '@/components/SpotlightCard';
import { useParallax } from '@/hooks/useParallax';

const pillars: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: HeartHandshake,
    title: 'Patient-First Approach',
    text: 'Care built on listening, clear communication and respect for each patient’s comfort and decisions.',
  },
  {
    icon: Stethoscope,
    title: 'Specialist Perspective',
    text: 'Prosthodontic training focused on restoring function, aesthetics and oral health with careful planning.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygiene & Safety Mindset',
    text: 'A considered approach to clinical cleanliness, gentle handling and patient wellbeing at every visit.',
  },
  {
    icon: Sparkles,
    title: 'Attention to Detail',
    text: 'Meticulous craftsmanship and clinical coordination shaped by postgraduate restorative training.',
  },
];

export default function AboutClinic() {
  const photo = useParallax<HTMLImageElement>(26);

  return (
    <section id="about" aria-labelledby="about-title" className="bg-[var(--color-ivory)] py-[var(--section-padding)]">
      <Container className="grid items-center gap-[clamp(2.5rem,5vw,5.5rem)] min-[901px]:grid-cols-[0.9fr_1.1fr]">
        <Reveal variant="curtain" className="relative max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[560px]">
          <Sparkle size={22} className="absolute -left-3 top-16 z-10" delay="900ms" />
          <div className="group relative overflow-hidden rounded-[200px_200px_var(--radius-xl)_var(--radius-xl)] shadow-[0_14px_40px_rgba(1,56,76,0.09)]">
            <img
              ref={photo.ref}
              src={featureImages.about}
              alt="Illustrative image of a dentist discussing a treatment plan with a patient"
              loading="lazy"
              style={{ transform: `scale(1.08) translate3d(0, ${photo.offset}px, 0)` }}
              className="aspect-[4/4.8] w-full object-cover transition-transform duration-700"
            />
            <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.66rem] font-bold text-primary">
              Illustrative imagery
            </span>
          </div>
          <div className="absolute bottom-8 right-[-1rem] rounded-[var(--radius-md)] bg-primary px-6 py-[1.1rem] text-white shadow-[0_14px_40px_rgba(1,56,76,0.09)] max-[600px]:bottom-4 max-[600px]:right-2">
            <strong className="block text-sm">{clinic.location}</strong>
            <span className="mt-0.5 block text-[0.72rem] text-gold-300">{clinic.specialtyLine}</span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="About Our Clinic"
              title={<>A calmer, more <em>considered</em> approach to dental care.</>}
              description={`${clinic.name} is built around the belief that dental care should feel reassuring, clear and genuinely personal. Led by Dr. Polu Amadan Mohan Reddy, BDS, MDS (Prosthodontist), the practice brings specialist restorative and implant-focused training to the care of every patient.`}
            />
          </Reveal>

          <Reveal delay={1} className="mt-6 text-sm">
            <p>
              Our philosophy is simple: take the time to understand each patient’s needs, explain
              the options in plain language, and plan treatment with precision and care. From
              restorative and implant-supported rehabilitation to routine guidance, the focus is
              always on comfort, function and long-term oral health.
            </p>
          </Reveal>

          <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
            {pillars.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={Math.min(index + 1, 4)} variant={index % 2 === 0 ? 'left' : 'right'} className="h-full">
                <SpotlightCard className="group flex h-full items-start gap-[0.9rem] rounded-[var(--radius-md)] border border-line bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-[0_14px_40px_rgba(1,56,76,0.09)]">
                  <span className="grid size-[42px] shrink-0 place-items-center rounded-full bg-teal-50 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-body text-sm font-bold text-ink">{title}</h3>
                    <p className="mt-1.5 text-[0.8rem] leading-[1.65]">{text}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2} className="mt-6 flex flex-wrap gap-[0.85rem] sm:mt-8 max-[600px]:[&>*]:w-full">
            <MagneticButton asChild variant="outline">
              <Link to="/about">Learn More About Us</Link>
            </MagneticButton>
            <MagneticButton asChild>
              <Link to="/doctor">Meet Our Doctor</Link>
            </MagneticButton>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
