import { Quote } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="flex h-full flex-col p-8">
      <Quote className="mb-4 size-7 text-gold-400" aria-hidden="true" />
      <p className="flex-1 text-sm italic text-foreground">“{testimonial.quote}”</p>
      <div className="mt-7 flex items-center gap-[0.85rem] border-t border-line pt-5">
        <span
          className="grid size-10 place-items-center rounded-full bg-teal-100 font-display text-xl font-bold text-primary"
          aria-hidden="true"
        >
          S
        </span>
        <div>
          <p className="text-sm font-bold text-ink">{testimonial.author}</p>
          <p className="text-[0.72rem] text-muted-foreground">{testimonial.detail}</p>
        </div>
      </div>
    </Card>
  );
}
