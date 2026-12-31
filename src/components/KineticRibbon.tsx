import Sparkle from '@/components/Sparkles';
import { cn } from '@/lib/utils';

const KEYWORDS = [
  'Prosthodontics',
  'Implantology',
  'Full-Mouth Rehabilitation',
  'Digital Dentistry',
  'Aesthetic Restoration',
  'TMJ & Occlusal Care',
  'Patient-Centred Care',
];

interface KineticRibbonProps {
  className?: string;
}

/** Slow editorial ribbon echoing the doctor's documented clinical focus. */
export default function KineticRibbon({ className }: KineticRibbonProps) {
  const track = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {KEYWORDS.map((word) => (
        <span key={word} className="flex items-center gap-10">
          <span className="whitespace-nowrap font-display text-[1.15rem] italic tracking-[0.02em] text-primary">
            {word}
          </span>
          <Sparkle size={14} delay="600ms" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={cn('group relative overflow-hidden border-y border-gold-300/70 bg-ivory py-3.5 sm:py-5', className)}
    >
      <div className="flex w-max animate-[ribbonScroll_46s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {track}
        {track}
      </div>
      <span className="gold-hairline pointer-events-none absolute inset-x-0 top-0 h-[1px]" />
      <span className="gold-hairline pointer-events-none absolute inset-x-0 bottom-0 h-[1px]" />
    </div>
  );
}
