import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import logo from '@/assets/logo/polu-logo.webp';
import { clinic } from '@/data/clinic';
import { navigation } from '@/data/navigation';
import { services } from '@/data/services';
import Container from '@/components/Container';
import Sparkle from '@/components/Sparkles';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-teal-950 bg-[radial-gradient(circle_at_80%_20%,rgba(222,169,67,0.16),transparent_48%)] pt-[clamp(3.5rem,6vw,5.5rem)] text-on-dark/78">
      <span className="gold-hairline absolute inset-x-0 top-0 h-[1px]" aria-hidden="true" />
      <Container className="grid grid-cols-1 gap-9 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1.15fr_1fr] lg:gap-[clamp(2rem,4vw,3.5rem)]">
        <div className="relative">
          <Sparkle size={16} className="absolute -right-4 top-2 hidden lg:block" delay="1200ms" />
          <Link
            to="/"
            className="inline-block rounded-[var(--radius-md)] bg-white px-4 py-3"
            aria-label={`${clinic.name} — Home`}
          >
            <img src={logo} alt="Polu Dental Implant Clinic" className="h-[84px] w-auto" />
          </Link>
          <p className="mt-6 max-w-[34ch] text-sm">{clinic.description}</p>
          {clinic.socialLinks.length > 0 && (
            <div className="mt-5 flex gap-3">
              {clinic.socialLinks.map((link) => (
                <a key={link.label} href={link.url} target="_blank" rel="noreferrer" aria-label={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="mb-6 font-body text-xs font-bold uppercase tracking-[0.14em] text-gold-400">
            Quick Links
          </h3>
          <ul className="grid gap-3.5 text-sm">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-gold-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-6 font-body text-xs font-bold uppercase tracking-[0.14em] text-gold-400">
            Clinical Focus
          </h3>
          <ul className="grid gap-3.5 text-sm">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link to={`/treatments#${service.slug}`} className="transition-colors hover:text-gold-400">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-6 font-body text-xs font-bold uppercase tracking-[0.14em] text-gold-400">
            Get in Touch
          </h3>
          <ul className="grid gap-3.5 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-[17px] shrink-0 text-gold-400" aria-hidden="true" />
              <span>{clinic.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-1 size-[17px] shrink-0 text-gold-400" aria-hidden="true" />
              <a href={clinic.phoneHref} className="transition-colors hover:text-gold-400">
                {clinic.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1 size-[17px] shrink-0 text-gold-400" aria-hidden="true" />
              <a href={clinic.emailHref} className="transition-colors hover:text-gold-400">
                {clinic.email}
              </a>
            </li>
          </ul>
          <a
            href={clinic.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/55 px-[1.1rem] py-2.5 text-xs font-bold text-gold-300 transition-colors hover:bg-accent hover:text-teal-950"
          >
            WhatsApp Us
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </Container>

      <Container className="flex flex-wrap justify-between gap-3 2xl:gap-8 border-t border-white/12 py-6 text-xs text-on-dark/55">
        <p>© {year} {clinic.name}. All rights reserved.</p>
        <p className="max-w-[60ch]">
          Clinical focus areas reflect documented training; illustrative imagery is used where
          clinic photographs are not yet available.
        </p>
      </Container>
    </footer>
  );
}
