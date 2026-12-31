import { Award, BadgeCheck, BookOpen, HeartHandshake, Layers, Microscope, type LucideIcon } from 'lucide-react';
import { doctor } from '@/data/doctor';
import AnimatedCounter from '@/components/AnimatedCounter';
import Container from '@/components/Container';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { useSpotlight } from '@/hooks/useSpotlight';

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BadgeCheck,
    title: 'Specialist Qualification',
    text: 'MDS in Prosthodontics from Government Dental College and Hospital, Kadapa (2026), following BDS (2020).',
  },
  {
    icon: Layers,
    title: 'Implant-Focused Training',
    text: 'Documented expertise in implantology alongside clinical exposure to implant prosthodontics and full-mouth rehabilitation.',
  },
  {
    icon: Microscope,
    title: 'Research-Minded Care',
    text: 'Postgraduate research on marginal bone loss around platform-switched implants reflects an evidence-aware approach.',
  },
  {
    icon: Award,
    title: 'Recognised Presentations',
    text: 'Recipient of Best Table Clinic Presentation at the 51st IPS Conference and Best Paper Presentation at the AP State Dental Conference.',
  },
  {
    icon: BookOpen,
    title: 'Professional Standing',
    text: 'AP State Dental Council registered (A23093) and Student Life Member of the Indian Prosthodontic Society.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Centred Ethos',
    text: 'A stated commitment to meticulous craftsmanship and patient-centred care that restores optimal function and oral health.',
  },
];

// Every figure is taken directly from the CV — no invented metrics.
const stats = [
  { value: 2, label: 'Dental degrees (BDS, MDS)' },
  { value: 3, label: 'Years postgraduate residency' },
  { value: 8, label: 'Documented clinical areas' },
  { value: 2, label: 'Conference awards' },
];

export default function WhyChooseUs() {
  const trackSpotlight = useSpotlight();

  return (
    <section
      id="why-us"
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-primary bg-[radial-gradient(circle_at_80%_20%,rgba(222,169,67,0.16),transparent_48%)] py-[var(--section-padding)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] animate-[ambientDrift_20s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(5,138,157,0.22),transparent_70%)] blur-3xl motion-reduce:animate-none" />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            align="center"
            dark
            eyebrow="Why Choose Us"
            title={<>Grounded in <em>training</em>, guided by care.</>}
            description="Every point below is backed by the doctor’s documented education, clinical residency and professional record — not unverified marketing claims."
          />
        </Reveal>

        <Reveal delay={1} className="mt-7 grid grid-cols-2 gap-6 border-y sm:mt-10 border-white/15 py-8 sm:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-display text-[clamp(2.2rem,1.8rem+1.5vw,3rem)] font-semibold leading-none text-gold-300">
                <AnimatedCounter target={item.value} />
              </p>
              <p className="mt-2 text-[0.72rem] uppercase tracking-[0.08em] text-on-dark/70">{item.label}</p>
            </div>
          ))}
        </Reveal>

        <div className="mt-8 grid gap-6 min-[640px]:grid-cols-2 sm:mt-12 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <Reveal
              key={title}
              delay={(index % 3) + 1}
              variant={index % 2 === 0 ? 'left' : 'right'}
              className="h-full"
            >
              <div
                onPointerMove={trackSpotlight}
                className="spotlight-card group h-full rounded-[var(--radius-lg)] border border-white/15 bg-white/[0.06] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/45 hover:bg-white/10"
              >
                <span className="mb-6 grid size-[54px] place-items-center rounded-[var(--radius-md)] bg-accent/16 text-gold-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.6} />
                </span>
                <h3 className="font-display text-[1.55rem] font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm text-on-dark/78">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2} className="mt-8 flex flex-col items-center sm:mt-12 gap-4 text-center">
          <span className="gold-hairline block h-[2px] w-20 rounded-full" aria-hidden="true" />
          <p className="text-xs uppercase tracking-[0.08em] text-gold-300">{doctor.registration}</p>
        </Reveal>
      </Container>
    </section>
  );
}
