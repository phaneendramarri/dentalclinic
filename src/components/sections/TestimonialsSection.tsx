import { testimonials, testimonialsDisclosure } from '@/data/testimonials';
import Container from '@/components/Container';
import DisclosureNote from '@/components/DisclosureNote';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import TestimonialCard from '@/components/TestimonialCard';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-[var(--color-ivory)] py-[var(--section-padding)]">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Patient Voices"
            title={<>A space for <em>genuine</em> feedback.</>}
          />
        </Reveal>

        <Reveal delay={1}>
          <DisclosureNote className="mx-auto max-w-[820px] justify-center">
            {testimonialsDisclosure}
          </DisclosureNote>
        </Reveal>

        <div className="grid gap-6 min-[640px]:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={`${testimonial.author}-${index}`} delay={index + 1} className="h-full">
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
