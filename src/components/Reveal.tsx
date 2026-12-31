import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const DELAY_CLASSES = [
  '',
  '[transition-delay:90ms]',
  '[transition-delay:180ms]',
  '[transition-delay:270ms]',
  '[transition-delay:360ms]',
];

const HIDDEN_CLASSES = {
  up: 'translate-y-[26px] opacity-0',
  left: '-translate-x-9 opacity-0',
  right: 'translate-x-9 opacity-0',
  scale: 'scale-[0.96] opacity-0',
  curtain: '',
};

interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: keyof typeof HIDDEN_CLASSES;
  className?: string;
}

/**
 * Directional scroll reveal with an optional curtain clip-path for imagery.
 * For curtain reveals the observed wrapper stays unclipped so the observer
 * can detect the element before the clip-path opens.
 */
export default function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay > 0 ? DELAY_CLASSES[Math.min(delay, 4)] : '';

  if (variant === 'curtain') {
    return (
      <div ref={ref} className={className}>
        <div
          className={cn(
            'curtain-reveal transition-[clip-path] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
            delayClass,
            visible && 'is-revealed'
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
        delayClass,
        visible
          ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
          : HIDDEN_CLASSES[variant],
        className
      )}
    >
      {children}
    </div>
  );
}
