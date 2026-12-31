import Sparkle from '@/components/Sparkles';

/** Slow orbital ring around the doctor portrait — precision + signature motif. */
export default function CredentialOrbit() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -inset-5 -z-10 hidden sm:block">
      <svg viewBox="0 0 500 620" fill="none" className="h-full w-full">
        <ellipse
          cx="250"
          cy="310"
          rx="236"
          ry="302"
          stroke="var(--color-gold-400)"
          strokeWidth="1"
          strokeDasharray="4 11"
          opacity="0.5"
          className="origin-center animate-[orbitSpin_120s_linear_infinite] motion-reduce:animate-none"
        />
      </svg>
      <div className="absolute inset-0 animate-[orbitSpin_24s_linear_infinite] motion-reduce:animate-none">
        <Sparkle size={20} className="absolute -top-2 left-1/2 -translate-x-1/2" />
      </div>
    </div>
  );
}
