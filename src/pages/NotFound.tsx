import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Container from '@/components/Container';
import Eyebrow from '@/components/Eyebrow';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | Polu Dental Implant Clinic';
  }, []);

  return (
    <main id="main-content" className="grid min-h-[65vh] place-items-center py-20 text-center">
      <Container>
        <Eyebrow className="justify-center">404</Eyebrow>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,1.8rem+3.2vw,4rem)] font-semibold text-ink">
          We couldn’t find that page.
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch]">
          The page you are looking for may have moved. Return to the homepage to continue.
        </p>
        <Button asChild variant="gold" size="lg" className="mt-8">
          <Link to="/">Back to Home</Link>
        </Button>
      </Container>
    </main>
  );
}
