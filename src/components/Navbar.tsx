import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logo from '@/assets/logo/polu-logo.webp';
import { clinic } from '@/data/clinic';
import { appointmentAnchor, navigation } from '@/data/navigation';
import { Button } from '@/components/ui/button';
import Container from '@/components/Container';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { progress } = useScrollProgress();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-[100] border-b border-line bg-white/96 backdrop-blur-[14px] before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-[linear-gradient(135deg,var(--color-teal-800),var(--color-teal-500))] before:content-[""]',
          scrolled && 'shadow-[0_4px_16px_rgba(1,56,76,0.05)]'
        )}
      >
        <Container className="flex min-h-[var(--nav-height)] items-center justify-between gap-6">
          <Link to="/" className="inline-flex shrink-0 items-center transition-transform duration-500 hover:scale-[1.03]" aria-label={`${clinic.name} — Home`}>
            <img src={logo} alt="Polu Dental Implant Clinic logo" className="h-[52px] w-auto object-contain sm:h-[62px]" />
          </Link>

          <nav className="flex items-center gap-[clamp(1rem,2vw,1.85rem)] max-[900px]:hidden" aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-sm font-semibold text-foreground transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:rounded-full after:bg-[linear-gradient(135deg,var(--color-gold-400),var(--color-gold-500),var(--color-gold-700))] after:transition-transform after:duration-300 hover:text-primary',
                    isActive ? 'text-primary after:scale-x-100' : 'after:scale-x-0'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild variant="gold" size="sm" className="max-[900px]:hidden">
              <Link to={appointmentAnchor}>
                Book an Appointment
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Button>
            <button
              type="button"
              className="hidden size-11 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-card text-primary max-[900px]:flex"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </Container>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[linear-gradient(90deg,var(--color-teal-800),var(--color-gold-500))] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={cn(
          'fixed inset-x-0 bottom-0 top-[var(--nav-height)] z-[99] overflow-y-auto bg-ivory px-[clamp(1.25rem,4vw,2.5rem)] pb-12 pt-8 transition-all duration-300',
          menuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-[10px] opacity-0'
        )}
      >
        <nav className="mx-auto flex max-w-[420px] flex-col gap-1" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              tabIndex={menuOpen ? 0 : -1}
              className={({ isActive }) =>
                cn(
                  'border-b border-line py-[0.95rem] px-2 font-display text-[1.65rem] font-semibold text-ink transition-all duration-500',
                  menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0',
                  isActive && 'text-primary'
                )
              }
              style={{ transitionDelay: menuOpen ? `${80 + index * 55}ms` : '0ms' }}
            >
              {item.label}
            </NavLink>
          ))}
          <Button asChild variant="gold" className="mt-7">
            <Link to={appointmentAnchor} tabIndex={menuOpen ? 0 : -1}>
              Book an Appointment
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Button>
          <a
            href={clinic.phoneHref}
            tabIndex={menuOpen ? 0 : -1}
            className="mt-5 text-center font-bold text-primary"
          >
            {clinic.phone}
          </a>
        </nav>
      </div>
    </>
  );
}
