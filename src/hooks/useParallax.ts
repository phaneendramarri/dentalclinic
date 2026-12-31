import { useEffect, useRef, useState, type RefObject } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Returns a ref and a translateY value (px) driven by an element's position in
 * the viewport. Disabled for reduced-motion and coarse-pointer devices.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  strength = 40
): { ref: RefObject<T | null>; offset: number } {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) {
      setOffset(0);
      return undefined;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const ratio = (elementCenter - viewportCenter) / window.innerHeight;
      setOffset(Math.round(Math.max(-1, Math.min(1, ratio)) * strength));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, strength]);

  return { ref, offset };
}
