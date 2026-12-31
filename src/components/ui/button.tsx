import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border text-sm font-semibold tracking-[0.02em] transition-all duration-200 ease-out hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60 disabled:hover:translate-y-0 [&_svg]:shrink-0 [&_svg]:transition-transform duration-200 group-hover:[&_svg]:translate-x-[3px]',
  {
    variants: {
      variant: {
        default:
          'border-primary bg-primary text-primary-foreground hover:border-teal-700 hover:bg-teal-700 hover:shadow-[0_14px_40px_rgba(1,56,76,0.09)]',
        gold:
          'border-accent bg-accent text-accent-foreground hover:border-gold-400 hover:bg-gold-400 hover:shadow-[0_10px_30px_rgba(222,169,67,0.28)]',
        outline:
          'border-teal-800/30 bg-transparent text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground',
        outlineLight:
          'border-white/45 bg-transparent text-white hover:border-white hover:bg-white hover:text-primary',
        ghost: 'border-transparent bg-transparent text-primary hover:bg-secondary',
        link: 'border-transparent bg-transparent text-primary underline-offset-4 hover:underline',
      },
      size: {
        sm: 'min-h-[42px] px-5 text-xs',
        default: 'min-h-[50px] px-[1.65rem]',
        lg: 'min-h-[56px] px-8 text-base',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
