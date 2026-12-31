import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { galleryDisclosure, galleryItems } from '@/data/gallery';
import { useSpotlight } from '@/hooks/useSpotlight';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Container from '@/components/Container';
import DisclosureNote from '@/components/DisclosureNote';
import Eyebrow from '@/components/Eyebrow';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import type { GalleryItem } from '@/types';

const bentoClasses = [
  'min-[600px]:max-[780px]:col-span-2 min-[781px]:col-start-1 min-[781px]:col-span-7 min-[781px]:row-start-1',
  'min-[781px]:col-start-8 min-[781px]:col-span-5 min-[781px]:row-start-1 min-[781px]:row-span-2',
  'min-[781px]:col-start-1 min-[781px]:col-span-4 min-[781px]:row-start-2',
  'min-[781px]:col-start-5 min-[781px]:col-span-3 min-[781px]:row-start-2',
  'min-[781px]:col-start-1 min-[781px]:col-span-5 min-[781px]:row-start-3',
  'min-[600px]:max-[780px]:col-span-2 min-[781px]:col-start-6 min-[781px]:col-span-7 min-[781px]:row-start-3',
];

interface GallerySectionProps {
  compact?: boolean;
}

export default function GallerySection({ compact = false }: GallerySectionProps) {
  const [active, setActive] = useState<GalleryItem | null>(null);
  const trackSpotlight = useSpotlight();
  const items = compact ? galleryItems.slice(0, 6) : galleryItems;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-[var(--section-padding)]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Patient Experience & Gallery"
            title={<>Spaces designed to feel <em>reassuring</em>.</>}
            description="A visual impression of the calm, clean atmosphere we aspire to offer."
          />
        </Reveal>

        <Reveal delay={1}>
          <DisclosureNote className="max-w-[820px] mx-auto justify-center">
            {galleryDisclosure}
          </DisclosureNote>
        </Reveal>

        <div className="grid auto-rows-[230px] grid-cols-1 gap-5 min-[600px]:auto-rows-[220px] min-[600px]:grid-cols-2 min-[781px]:auto-rows-auto min-[781px]:grid-cols-12 min-[781px]:grid-rows-[repeat(3,230px)]">
          {items.map((item, index) => (
            <Reveal
              key={item.src}
              delay={(index % 3) + 1}
              variant="curtain"
              className={`overflow-hidden rounded-[var(--radius-lg)] shadow-[0_4px_16px_rgba(1,56,76,0.05)] ${bentoClasses[index] || ''}`}
            >
              <button
                type="button"
                onPointerMove={trackSpotlight}
                className="spotlight-card group relative block h-full w-full overflow-hidden bg-teal-100 text-left"
                onClick={() => setActive(item)}
                aria-label={`View image: ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] group-focus-visible:scale-[1.08]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,0.22),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-[linear-gradient(180deg,transparent,rgba(1,34,46,0.85))] px-5 pb-[1.1rem] pt-10 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 translate-y-2">
                  <span className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-gold-300">
                    {item.tag}
                  </span>
                  <span className="flex items-center justify-between gap-3 font-display text-[1.3rem] font-semibold">
                    {item.caption}
                    <ZoomIn size={16} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        {active && (
          <DialogContent size="lg" aria-label={active.caption}>
            <img src={active.src} alt={active.alt} className="max-h-[62vh] w-full rounded-[var(--radius-md)] object-cover" />
            <div className="px-2 pb-1 pt-5">
              <Eyebrow>{active.tag}</Eyebrow>
              <DialogTitle className="mt-2 text-[1.75rem]">{active.caption}</DialogTitle>
              <p className="mt-2 text-[0.78rem] text-muted-foreground">{galleryDisclosure}</p>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
