import { Info } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DisclosureNoteProps {
  children: ReactNode;
  className?: string;
}

export default function DisclosureNote({ children, className }: DisclosureNoteProps) {
  return (
    <div
      className={cn(
        'mb-6 flex items-start gap-3 sm:mb-9 rounded-[var(--radius-sm)] border border-gold-300 border-l-[3px] border-l-accent bg-gold-100 px-5 py-4 text-sm leading-[1.65] text-[#6b5326]',
        className
      )}
    >
      <Info className="mt-0.5 size-[17px] shrink-0 text-gold-700" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
