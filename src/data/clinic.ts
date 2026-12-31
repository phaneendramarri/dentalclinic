/**
 * Clinic identity and public contact information.
 * Sourced from the supplied logo and Dr. Polu Amadan Mohan Reddy's CV.
 * Update these values when the clinic confirms its published details.
 */
export const clinic = {
  name: 'Polu Dental Implant Clinic',
  shortName: 'Polu Dental',
  specialtyLine: 'Prosthodontics & Implant Care',
  location: 'Kadapa, Andhra Pradesh, India',
  // The CV lists a personal residential address; only the city/state is published here.
  addressNote: 'Full clinic street address to be confirmed by the clinic.',
  phone: '+91 9490779759',
  phoneHref: 'tel:+919490779759',
  whatsappHref: 'https://wa.me/919490779759',
  email: 'madan.polu@gmail.com',
  emailHref: 'mailto:madan.polu@gmail.com',
  hours: null as string | null, // Not stated in the CV — confirm before publishing.
  socialLinks: [] as { label: string; url: string }[], // Add verified social URLs when available.
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kadapa%2C+Andhra+Pradesh%2C+India',
  description:
    'A prosthodontics and implant-focused dental practice in Kadapa, led by Dr. Polu Amadan Mohan Reddy, BDS, MDS (Prosthodontist).',
};
