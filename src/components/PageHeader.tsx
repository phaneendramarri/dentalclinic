import type { ReactNode } from 'react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import Container from '@/components/Container';

interface PageHeaderProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
}

/** Consistent, refined header for secondary pages. */
export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-primary bg-[radial-gradient(circle_at_80%_20%,rgba(222,169,67,0.16),transparent_48%),radial-gradient(circle_at_10%_90%,rgba(5,138,157,0.25),transparent_45%)] py-[clamp(3.5rem,6vw,5.5rem)] pb-[clamp(2.5rem,4vw,4rem)]">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} as="h1" dark />
        </Reveal>
      </Container>
    </section>
  );
}
