import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex min-h-[48px] w-full rounded-[var(--radius-sm)] border-[1.5px] border-input bg-card px-4 py-2.5 text-sm text-ink placeholder:text-[#98a9af] transition-[border-color,box-shadow] duration-200 focus-visible:border-teal-500 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#058a9d]/[0.14] aria-[invalid=true]:border-destructive disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';

export { Input };
