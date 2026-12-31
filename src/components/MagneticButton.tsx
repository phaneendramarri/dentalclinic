import { useRef, type ComponentProps, type PointerEvent } from 'react';
import { Button } from '@/components/ui/button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

/** shadcn Button with a subtle magnetic pull and a sweeping light sheen. */
export default function MagneticButton({
  className,
  children,
  ...props
}: ComponentProps<typeof Button>) {
  const innerRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const node = innerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
    node.style.transition = 'none';
    node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    const node = innerRef.current;
    if (!node) return;
    node.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)';
    node.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <span className="inline-block max-[600px]:w-full" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <span ref={innerRef} className="inline-block will-change-transform max-[600px]:w-full">
        <Button className={cn('sheen-btn max-[600px]:w-full', className)} {...props}>
          {children}
        </Button>
      </span>
    </span>
  );
}
