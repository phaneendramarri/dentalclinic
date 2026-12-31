import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** rAF-throttled scroll position and document progress (0–1). */
export function useScrollProgress() {
  const reduced = useReducedMotion();
  const [state, setState] = useState({ y: 0, progress: 0 });

  useEffect(() => {
    if (reduced) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setState({
        y: window.scrollY,
        progress: max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0,
      });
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
  }, [reduced]);

  return state;
}
