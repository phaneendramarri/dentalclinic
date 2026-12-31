import type { NavItem } from '@/types';

export const navigation: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Doctor', to: '/doctor' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const appointmentAnchor = '/#appointment';
