import { cn } from '@/lib/utils';

interface SparkleProps {
  className?: string;
  size?: number;
  delay?: string;
}

/** Four-point gold sparkle inspired by the clinic logo emblem. */
export default function Sparkle({ className, size = 22, delay = '0ms' }: SparkleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={cn('animate-[sparkleTwinkle_4.5s_ease-in-out_infinite]', className)}
      style={{ animationDelay: delay }}
    >
      <path
        d="M20 1 C21.5 12 28 18.5 39 20 C28 21.5 21.5 28 20 39 C18.5 28 12 21.5 1 20 C12 18.5 18.5 12 20 1 Z"
        fill="var(--color-gold-500)"
      />
    </svg>
  );
}
