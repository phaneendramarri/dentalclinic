import { useEffect, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

/** Fine-line concentric arcs echoing the implant precision in the logo. */
export default function PrecisionArcs({ className }: { className?: string }) {
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 620 620"
      fill="none"
      className={cn('transition-opacity duration-1000', drawn ? 'is-drawn opacity-100' : 'opacity-0', className)}
    >
      <circle
        cx="310"
        cy="310"
        r="286"
        stroke="var(--color-gold-400)"
        strokeWidth="1"
        strokeDasharray="3 10"
        opacity="0.55"
        className="origin-center animate-[orbitSpin_90s_linear_infinite] motion-reduce:animate-none"
      />
      <path
        d="M76 310 A234 234 0 0 1 544 310"
        stroke="var(--color-teal-500)"
        strokeWidth="1"
        opacity="0.32"
        className="draw-stroke"
        style={{ '--draw-length': 760 } as CSSProperties}
      />
      <path
        d="M126 438 A230 230 0 0 0 494 438"
        stroke="var(--color-gold-500)"
        strokeWidth="1.2"
        opacity="0.55"
        className="draw-stroke"
        style={{ '--draw-length': 520 } as CSSProperties}
      />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 310 + Math.cos(rad) * 252;
        const y1 = 310 + Math.sin(rad) * 252;
        const x2 = 310 + Math.cos(rad) * 264;
        const y2 = 310 + Math.sin(rad) * 264;
        return (
          <line
            key={angle}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--color-gold-500)"
            strokeWidth="1"
            opacity="0.5"
          />
        );
      })}
    </svg>
  );
}
