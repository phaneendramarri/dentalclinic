import type { ReactNode } from 'react';
import Eyebrow from '@/components/Eyebrow';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: TitleTag = 'h2',
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-[680px]', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <Eyebrow light={dark} className={align === 'center' ? 'justify-center' : undefined}>
          {eyebrow}
        </Eyebrow>
      )}
      <TitleTag
        className={cn(
          'mt-[1.1rem] font-display font-semibold leading-[1.12] tracking-[-0.015em]',
          TitleTag === 'h1'
            ? 'text-[clamp(2.5rem,1.8rem+3.2vw,4rem)]'
            : 'text-[clamp(1.9rem,1.5rem+1.8vw,2.75rem)]',
          dark ? 'text-white [&_em]:text-gold-400' : 'text-ink [&_em]:text-teal-600',
          '[&_em]:italic [&_em]:font-medium'
        )}
      >
        {title}
      </TitleTag>
      {description && (
        <p
          className={cn(
            'mt-[1.15rem] text-[clamp(1rem,0.95rem+0.25vw,1.125rem)] leading-[1.8]',
            dark ? 'text-on-dark/80' : 'text-muted-foreground'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
