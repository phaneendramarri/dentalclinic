import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  light?: boolean;
}

export default function Eyebrow({ children, className, light = false }: EyebrowProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[0.7rem] text-xs font-bold uppercase tracking-[0.2em]',
        light ? 'text-gold-400' : 'text-gold-700',
        className
      )}
    >
      <span className="block h-[1.5px] w-7 bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}
