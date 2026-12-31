import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * A soft, pointer-following gold/teal ambient light. Desktop fine pointers
 * only; uses a single rAF loop andTransform-only updates.
 */
export default function PointerSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }

    const target = { x: -600, y: -600 };
    const current = { x: -600, y: -600 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.09;
      current.y += (target.y - current.y) * 0.09;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${current.x - 240}px, ${current.y - 240}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-[480px] w-[480px] rounded-full opacity-70 md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(222,169,67,0.13) 0%, rgba(5,138,157,0.05) 38%, transparent 70%)',
        willChange: 'transform',
      }}
    />
  );
}
