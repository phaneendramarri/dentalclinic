import {
  Activity,
  ClipboardCheck,
  HeartHandshake,
  Layers,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { useSpotlight } from '@/hooks/useSpotlight';
import type { Service, ServiceIconName } from '@/types';

const ICONS: Record<ServiceIconName, LucideIcon> = {
  Activity,
  ClipboardCheck,
  HeartHandshake,
  Layers,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
};

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
}

export default function ServiceCard({ service, onSelect }: ServiceCardProps) {
  const Icon = ICONS[service.icon];
  const isSuggested = service.type === 'suggested';
  const trackSpotlight = useSpotlight();

  return (
    <Card
      id={service.slug}
      onPointerMove={trackSpotlight}
      className="spotlight-card group flex h-full scroll-mt-[calc(var(--nav-height)+2rem)] flex-col overflow-hidden p-[1.85rem] transition-all duration-300 hover:-translate-y-2 hover:border-gold-300 hover:shadow-[0_20px_50px_rgba(1,56,76,0.12)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-16 w-16 rounded-bl-[var(--radius-lg)] bg-[linear-gradient(135deg,transparent_50%,rgba(222,169,67,0.14)_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="grid size-14 place-items-center rounded-[var(--radius-md)] bg-teal-50 text-primary transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[linear-gradient(135deg,var(--color-teal-800),var(--color-teal-500))] group-hover:text-white">
          <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <Badge variant={isSuggested ? 'gold' : 'default'}>
          {isSuggested ? 'Suggested' : 'CV-documented'}
        </Badge>
      </div>
      <CardTitle>{service.title}</CardTitle>
      <CardDescription className="mt-3 flex-1">{service.shortDescription}</CardDescription>
      <Button
        variant="link"
        onClick={() => onSelect(service)}
        className="mt-6 self-start p-0 text-sm font-bold text-primary no-underline hover:translate-y-0 hover:text-gold-700 hover:no-underline [&_svg]:transition-transform [&_svg]:group-hover:translate-x-1"
      >
        Learn More
        <ArrowUpRight size={16} aria-hidden="true" />
      </Button>
    </Card>
  );
}
