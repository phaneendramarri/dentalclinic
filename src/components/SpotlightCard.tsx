import type { HTMLAttributes, PointerEvent } from 'react';
import { cn } from '@/lib/utils';

/** Card surface with a pointer-tracked gold/teal ambient glow. */
export default function SpotlightCard({
  className,
  children,
  onPointerMove,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  return (
    <div className={cn('spotlight-card', className)} onPointerMove={handleMove} {...props}>
      {children}
    </div>
  );
}
