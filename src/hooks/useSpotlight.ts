import type { PointerEvent } from 'react';

/** Sets --mx/--my CSS variables on the hovered element for radial glow effects. */
export function useSpotlight() {
  return (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
}
