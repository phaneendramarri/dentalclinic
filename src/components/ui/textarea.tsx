import * as React from 'react';
import { cn } from '@/lib/utils';

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'flex min-h-[108px] w-full resize-y rounded-[var(--radius-sm)] border-[1.5px] border-input bg-card px-4 py-2.5 text-sm text-ink placeholder:text-[#98a9af] transition-[border-color,box-shadow] duration-200 focus-visible:border-teal-500 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#058a9d]/[0.14] aria-[invalid=true]:border-destructive disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';

export { Textarea };
