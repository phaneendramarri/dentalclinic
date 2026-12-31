import { useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BadgeCheck, CalendarCheck2, ShieldCheck, type LucideIcon } from 'lucide-react';
import { clinic } from '@/data/clinic';
import { doctor } from '@/data/doctor';
import { featureImages } from '@/data/gallery';
import { appointmentAnchor } from '@/data/navigation';
import Container from '@/components/Container';
import Eyebrow from '@/components/Eyebrow';
import MagneticButton from '@/components/MagneticButton';
import PrecisionArcs from '@/components/PrecisionArcs';
import Reveal from '@/components/Reveal';
import Sparkle from '@/components/Sparkles';
import { useParallax } from '@/hooks/useParallax';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cn } from '@/lib/utils';

const trustPoints: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: BadgeCheck, title: 'Prosthodontic Specialist', text: 'BDS, MDS (Prosthodontics)' },
  { icon: Award, title: 'Awarded Clinician', text: 'IPS & AP State conference presentations' },
  { icon: ShieldCheck, title: 'Registered Practice', text: 'AP State Dental Council · A23093' },
  { icon: CalendarCheck2, title: 'Appointment Enquiries', text: 'Phone, WhatsApp & email' },
];

const headlineWords: { text: string; italic?: boolean; delay: string }[] = [
  { text: 'Precision-led', delay: '80ms' },
  { text: 'dental', italic: true, delay: '180ms' },
  { text: 'care,', italic: true, delay: '270ms' },
  { text: 'delivered', delay: '370ms' },
  { text: 'with', delay: '440ms' },
  { text: 'warmth.', delay: '520ms' },
];

export default function Hero() {
  const tiltRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { y } = useScrollProgress();
  const arcs = useParallax<HTMLDivElement>(55);
  const card = useParallax<HTMLDivElement>(-28);

  const handleTilt = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse' || !tiltRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    tiltRef.current.style.transition = 'none';
    tiltRef.current.style.transform = `perspective(1200px) rotateY(${(dx * 5).toFixed(2)}deg) rotateX(${(-dy * 4).toFixed(2)}deg)`;
  };

  const handleTiltLeave = () => {
    if (!tiltRef.current) return;
    tiltRef.current.style.transition = 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)';
    tiltRef.current.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-ivory),var(--color-white))] pb-[clamp(3rem,5vw,4.5rem)] pt-[clamp(2rem,4vw,4rem)] before:pointer-events-none before:absolute before:-right-[12%] before:-top-[18%] before:h-[60vw] before:max-h-[820px] before:w-[60vw] before:max-w-[820px] before:bg-[radial-gradient(circle_at_80%_20%,rgba(222,169,67,0.16),transparent_48%)] before:content-['']"
    >
      {/* Ambient light orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-[380px] w-[380px] animate-[ambientDrift_16s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(5,138,157,0.12),transparent_70%)] blur-2xl motion-reduce:animate-none" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[6%] h-[300px] w-[300px] animate-[ambientDrift_20s_ease-in-out_infinite_reverse] rounded-full bg-[radial-gradient(circle,rgba(222,169,67,0.14),transparent_70%)] blur-2xl motion-reduce:animate-none" />

      <Container className="relative grid items-center gap-[clamp(2.5rem,5vw,5rem)] min-[901px]:grid-cols-[1.05fr_0.95fr]">
        <div className="max-[900px]:max-w-[680px]">
          <Reveal>
            <Eyebrow>{clinic.specialtyLine} · Kadapa</Eyebrow>
          </Reveal>
          <h1
            id="hero-title"
            className="mt-[1.35rem] max-w-[16ch] font-display text-[clamp(2.9rem,2rem+3.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink"
          >
            {headlineWords.map((word) => (
              <span key={word.text} className="mask-line mr-[0.24em]">
                <span
                  className={cn(word.italic && 'font-medium italic text-teal-600')}
                  style={{ animationDelay: word.delay }}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </h1>
          <Reveal delay={2}>
            <p className="mt-6 max-w-[56ch] text-[clamp(1rem,0.95rem+0.25vw,1.125rem)] leading-[1.85] text-foreground">
              {clinic.name} is a prosthodontics and implant-focused dental practice in Kadapa,
              led by {doctor.name}, {doctor.credentials} ({doctor.specialization}). We focus on
              thoughtful, patient-centred care to restore function, comfort and confidence.
            </p>
          </Reveal>
          <Reveal delay={3} className="mt-7 flex flex-wrap gap-[0.9rem] max-[600px]:[&>*]:w-full">
            <MagneticButton asChild variant="gold" size="lg">
              <Link to={appointmentAnchor}>
                Book an Appointment
                <CalendarCheck2 size={18} aria-hidden="true" />
              </Link>
            </MagneticButton>
            <MagneticButton asChild variant="outline" size="lg">
              <Link to="/treatments">
                Explore Our Treatments
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </MagneticButton>
          </Reveal>
          <Reveal delay={4} className="mt-10 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="gold-hairline block h-[2px] w-16 rounded-full" aria-hidden="true" />
            <p>
              <strong className="text-ink">{doctor.name}</strong> — {doctor.credentials}, {doctor.specialization}
            </p>
          </Reveal>
        </div>

        <Reveal delay={2} className="relative max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[560px]">
          <div className="relative" onPointerMove={handleTilt} onPointerLeave={handleTiltLeave}>
            <div
              ref={arcs.ref}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[16%] z-0"
              style={{ transform: `translate3d(0, ${arcs.offset}px, 0)` }}
            >
              <PrecisionArcs className="h-full w-full" />
            </div>

            <Sparkle size={30} className="absolute -right-3 top-6 z-20" delay="200ms" />
            <Sparkle size={18} className="absolute -left-2 top-[42%] z-20" delay="1400ms" />
            <Sparkle size={14} className="absolute bottom-10 right-2 z-20" delay="2400ms" />

            <div
              ref={tiltRef}
              className="relative pb-5 pr-5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            >
              <div className="pointer-events-none absolute bottom-0 left-5 right-0 top-5 rounded-[220px_220px_var(--radius-xl)_var(--radius-xl)] border-[1.5px] border-gold-400" aria-hidden="true" />
              <div className="group relative overflow-hidden rounded-[220px_220px_var(--radius-xl)_var(--radius-xl)] bg-teal-50 shadow-[0_28px_70px_rgba(1,56,76,0.14)]">
                <img
                  src={featureImages.hero}
                  alt="Illustrative image of a bright, modern dental treatment room"
                  className="aspect-[4/4.7] w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] opacity-0 transition-opacity duration-500 group-hover:animate-[sheenSweep_1100ms_ease-out_forwards] group-hover:opacity-100" aria-hidden="true" />
                <span className="absolute bottom-4 right-4 rounded-full bg-teal-900/78 px-3 py-1.5 text-[0.66rem] tracking-[0.03em] text-white">
                  Illustrative clinic imagery
                </span>
              </div>
            </div>

            <div
              ref={card.ref}
              style={{ transform: `translate3d(0, ${card.offset}px, 0)` }}
              className="absolute bottom-11 left-[-1.5rem] z-10 flex max-w-[310px] animate-float items-center gap-3.5 rounded-[var(--radius-md)] border border-line bg-white px-5 py-4 shadow-[0_14px_40px_rgba(1,56,76,0.09)] max-[600px]:bottom-6 max-[600px]:left-2 max-[600px]:max-w-[calc(100%-1rem)]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700" aria-hidden="true">
                <BadgeCheck size={22} />
              </span>
              <div>
                <strong className="block text-xs leading-[1.4] text-ink">
                  {doctor.credentials} · {doctor.specialization}
                </strong>
                <span className="mt-0.5 block text-[0.68rem] text-muted-foreground">
                  {doctor.registration}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      <Container>
        <Reveal delay={2} className="mt-8 grid gap-6 sm:mt-[clamp(3rem,6vw,4.75rem)] border-t border-line pt-8 max-[1024px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-5 sm:grid-cols-4">
          {trustPoints.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group flex items-start gap-[0.85rem]">
              <Icon className="mt-0.5 size-[22px] shrink-0 text-gold-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <strong className="block text-sm text-ink">{title}</strong>
                <span className="mt-0.5 block text-[0.76rem] text-muted-foreground">{text}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>

      {/* Scroll invitation, fades away once the visitor starts exploring */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 transition-all duration-500 lg:flex',
          y > 120 ? '-translate-y-3 opacity-0' : 'opacity-100'
        )}
      >
        <span className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold-700">Scroll to explore</span>
        <span className="block h-8 w-[1.5px] animate-[scrollCue_2.2s_ease-in-out_infinite] rounded-full bg-[linear-gradient(180deg,var(--color-gold-500),transparent)]" />
      </div>
    </section>
  );
}
