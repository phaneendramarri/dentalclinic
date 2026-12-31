import {
  Award,
  BadgeCheck,
  BookOpen,
  GraduationCap,
  Languages,
  Microscope,
  Stethoscope,
} from 'lucide-react';
import { doctor } from '@/data/doctor';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import CredentialOrbit from '@/components/CredentialOrbit';
import Sparkle from '@/components/Sparkles';
import { useParallax } from '@/hooks/useParallax';

interface DoctorProfileProps {
  expanded?: boolean;
}

/** CV-derived doctor profile. `expanded` reveals the complete academic detail. */
export default function DoctorProfile({ expanded = false }: DoctorProfileProps) {
  const portrait = useParallax<HTMLImageElement>(22);

  return (
    <div className="mt-7 grid gap-8 max-[900px]:max-w-[680px] max-[900px]:mx-auto sm:mt-[3.25rem] sm:gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-[clamp(2.5rem,5vw,5rem)]">
      <Reveal variant="curtain" className="relative isolate max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[440px]">
        <CredentialOrbit />
        <Sparkle size={20} className="absolute -right-1 top-10 z-10" delay="700ms" />
        <div className="relative rounded-[220px_220px_var(--radius-xl)_var(--radius-xl)] border-[1.5px] border-gold-300 bg-white p-[0.9rem] before:absolute before:-left-[14px] before:top-[14px] before:-z-10 before:bottom-[14px] before:right-[14px] before:rounded-[220px_220px_var(--radius-xl)_var(--radius-xl)] before:border before:border-teal-500/30 before:content-['']">
          <img
            ref={portrait.ref}
            src={doctor.image}
            alt={doctor.imageAlt}
            loading="lazy"
            style={{ transform: `scale(1.06) translate3d(0, ${portrait.offset}px, 0)` }}
            className="aspect-[4/5] w-full rounded-[210px_210px_calc(var(--radius-xl)-8px)_calc(var(--radius-xl)-8px)] object-cover object-top transition-transform duration-700"
          />
          {doctor.imageIsPlaceholder && (
            <span className="absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal-900/90 px-[0.9rem] py-1.5 text-[0.68rem] font-semibold tracking-[0.04em] text-white">
              Placeholder portrait — add doctor photo
            </span>
          )}
        </div>
        <div className="relative z-[1] -mt-10 mx-auto flex max-w-[92%] items-center gap-4 rounded-[var(--radius-md)] border border-line bg-white px-[1.35rem] py-[1.1rem] shadow-[0_14px_40px_rgba(1,56,76,0.09)]">
          <BadgeCheck className="size-6 shrink-0 text-gold-600" aria-hidden="true" />
          <div>
            <strong className="block text-xs leading-[1.45] text-ink">{doctor.registration}</strong>
            <span className="block text-[0.72rem] text-muted-foreground">Professional registration</span>
          </div>
        </div>
      </Reveal>

      <div>
        <Reveal>
          <Eyebrow>Meet Our Doctor</Eyebrow>
          <h3 className="mt-4 font-display text-[clamp(2.2rem,1.8rem+1.8vw,3.25rem)] font-semibold leading-[1.12] text-ink">
            {doctor.name}
          </h3>
          <p className="mt-2 text-lg font-bold text-teal-600">
            {doctor.credentials} <span aria-hidden="true">·</span> {doctor.specialization}
          </p>
          <p className="mt-5 text-foreground">{doctor.careerObjective}</p>
        </Reveal>

        <Reveal delay={1} className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { strong: 'MDS · 2026', span: 'Prosthodontics' },
            { strong: '2023 – 2026', span: 'Postgraduate Residency' },
            { strong: 'Implantology', span: 'Expertise stated in CV' },
          ].map((item) => (
            <div key={item.strong} className="rounded-[var(--radius-md)] border border-teal-100 bg-teal-50 p-4">
              <strong className="block text-sm text-primary">{item.strong}</strong>
              <span className="mt-0.5 block text-[0.72rem] text-muted-foreground">{item.span}</span>
            </div>
          ))}
        </Reveal>

        <Reveal delay={1} className="mt-8 border-t border-line pt-6">
          <h4 className="mb-5 flex items-center gap-2.5 font-body text-sm font-bold uppercase tracking-[0.06em] text-primary">
            <GraduationCap size={19} aria-hidden="true" /> Education
          </h4>
          <div className="grid gap-5">
            {doctor.education.map((item) => (
              <div key={item.degree} className="grid gap-2 sm:grid-cols-[74px_1fr] sm:gap-4">
                <span className="inline-flex self-start items-center justify-center rounded-full bg-gold-100 px-3 py-1.5 text-xs font-bold text-gold-700">
                  {item.year}
                </span>
                <div>
                  <strong className="block text-base text-ink">{item.degree}</strong>
                  <p className="mt-0.5 text-sm">{item.institution}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.university}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={2} className="mt-8 border-t border-line pt-6">
          <h4 className="mb-5 flex items-center gap-2.5 font-body text-sm font-bold uppercase tracking-[0.06em] text-primary">
            <Stethoscope size={19} aria-hidden="true" /> Clinical Experience
          </h4>
          <div>
            <strong className="block text-base text-ink">{doctor.experience.role}</strong>
            <p className="mt-0.5 text-sm">{doctor.experience.institution}</p>
            <span className="mt-2 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-primary">
              {doctor.experience.period}
            </span>
            <p className="mt-2 text-sm text-muted-foreground">{doctor.experience.summary}</p>
          </div>
        </Reveal>

        <Reveal delay={2} className="mt-8 border-t border-line pt-6">
          <h4 className="mb-5 flex items-center gap-2.5 font-body text-sm font-bold uppercase tracking-[0.06em] text-primary">
            <Award size={19} aria-hidden="true" /> Awards & Presentations
          </h4>
          <ul className="grid gap-3">
            {doctor.awards.map((award) => (
              <li key={award.title} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-[var(--radius-sm)] bg-gold-100 px-4 py-3.5 text-sm">
                <strong className="text-ink">{award.title}</strong>
                <span className="text-gold-700">{award.event}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={3} className="mt-8 border-t border-line pt-6">
          <h4 className="mb-5 flex items-center gap-2.5 font-body text-sm font-bold uppercase tracking-[0.06em] text-primary">
            <Microscope size={19} aria-hidden="true" /> Areas of Clinical Exposure
          </h4>
          <ul className="flex flex-wrap gap-2">
            {doctor.clinicalExposure.map((area) => (
              <li key={area} className="rounded-full border border-teal-100 bg-white px-[0.9rem] py-2 text-xs font-semibold text-primary">
                {area}
              </li>
            ))}
          </ul>
        </Reveal>

        {expanded && (
          <>
            <Reveal delay={3} className="mt-8 border-t border-line pt-6">
              <h4 className="mb-5 flex items-center gap-2.5 font-body text-sm font-bold uppercase tracking-[0.06em] text-primary">
                <BookOpen size={19} aria-hidden="true" /> {doctor.thesis.label}
              </h4>
              <p className="border-l-[3px] border-l-accent bg-ivory px-5 py-4 text-sm italic">
                “{doctor.thesis.title}”
              </p>
            </Reveal>

            <Reveal delay={4} className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[var(--radius-md)] border border-line bg-ivory p-[1.1rem]">
                <h4 className="mb-2 font-body text-xs font-bold uppercase tracking-[0.06em] text-primary">
                  Professional Membership
                </h4>
                <p className="text-sm">{doctor.membership}</p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-line bg-ivory p-[1.1rem]">
                <h4 className="mb-2 font-body text-xs font-bold uppercase tracking-[0.06em] text-primary">
                  Listed Skill
                </h4>
                <p className="text-sm">{doctor.skills.join(', ')}</p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-line bg-ivory p-[1.1rem]">
                <h4 className="mb-2 flex items-center gap-1.5 font-body text-xs font-bold uppercase tracking-[0.06em] text-primary">
                  <Languages size={16} aria-hidden="true" /> Languages
                </h4>
                <p className="text-sm">{doctor.languages.join(', ')}</p>
              </div>
            </Reveal>
          </>
        )}
      </div>
    </div>
  );
}
