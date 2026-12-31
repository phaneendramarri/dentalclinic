import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { serviceDisclosure, services } from '@/data/services';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import Container from '@/components/Container';
import MagneticButton from '@/components/MagneticButton';
import DisclosureNote from '@/components/DisclosureNote';
import Eyebrow from '@/components/Eyebrow';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import type { Service } from '@/types';

interface TreatmentsSectionProps {
  compact?: boolean;
}

export default function TreatmentsSection({ compact = false }: TreatmentsSectionProps) {
  const [selected, setSelected] = useState<Service | null>(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const visibleServices = compact ? services.slice(0, 6) : services;

  const handleSelect = (service: Service) => {
    setSelected(service);
    setOpen(true);
  };

  const handleEnquire = (service: Service) => {
    setOpen(false);
    setSelected(null);
    navigate('/#appointment', { state: { service: service.title } });
  };

  return (
    <section id="treatments" aria-labelledby="treatments-title" className="bg-[var(--color-ivory)] py-[var(--section-padding)]">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Treatments & Clinical Focus"
            title={<>Care centred on <em>restoration</em> and function.</>}
            description="Explore areas of clinical focus informed by postgraduate prosthodontic training and documented exposure."
          />
          {compact && (
            <MagneticButton asChild variant="outline">
              <Link to="/treatments">
                View All Focus Areas
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </MagneticButton>
          )}
        </Reveal>

        <Reveal delay={1}>
          <DisclosureNote>{serviceDisclosure}</DisclosureNote>
        </Reveal>

        <div className="grid gap-6 min-[640px]:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) + 1} className="h-full">
              <ServiceCard service={service} onSelect={handleSelect} />
            </Reveal>
          ))}
        </div>
      </Container>

      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) setSelected(null);
        }}
      >
        {selected && (
          <DialogContent>
            <DialogHeader>
              <Eyebrow>
                {selected.type === 'suggested' ? 'Suggested Service' : 'Documented Clinical Exposure'}
              </Eyebrow>
              <DialogTitle>{selected.title}</DialogTitle>
            </DialogHeader>
            <p className="mt-3 text-base">{selected.shortDescription}</p>
            <div className="mt-6 rounded-[var(--radius-md)] bg-teal-50 p-5">
              <strong className="block text-xs uppercase tracking-[0.08em] text-primary">About this area</strong>
              <p className="mt-2 text-sm">{selected.detail}</p>
            </div>
            <p className="mt-4 text-[0.76rem] text-muted-foreground">
              Availability of specific treatments should be confirmed directly with the clinic.
              No clinical outcome is guaranteed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="gold" className="sheen-btn" onClick={() => handleEnquire(selected)}>
                Enquire About This Treatment
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
