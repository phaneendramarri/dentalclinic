import heroClinic from '@/assets/images/hero-clinic.jpg';
import dentalConsultation from '@/assets/images/dental-consultation.jpg';
import clinicInterior1 from '@/assets/images/clinic-interior-1.jpg';
import clinicInterior2 from '@/assets/images/clinic-interior-2.jpg';
import dentalCare from '@/assets/images/dental-care.jpg';
import diagnostics from '@/assets/images/diagnostics.jpg';
import dentistAtWork from '@/assets/images/dentist-at-work.jpg';
import type { GalleryItem } from '@/types';

/**
 * Illustrative stock imagery only — none of these are photographs of
 * Polu Dental Implant Clinic or its staff. Replace with real images as they
 * become available.
 */
export const galleryDisclosure =
  'Illustrative stock photography used for visual presentation. These are not photographs of Polu Dental Implant Clinic or its team.';

export const galleryItems: GalleryItem[] = [
  {
    src: clinicInterior1,
    alt: 'Illustrative image of a bright, modern dental treatment room',
    caption: 'Calm Treatment Environment',
    tag: 'Clinic Setting',
    size: 'wide',
  },
  {
    src: dentalConsultation,
    alt: 'Illustrative image of a dentist discussing a treatment plan with a patient',
    caption: 'Consultation & Care Planning',
    tag: 'Patient Care',
    size: 'tall',
  },
  {
    src: clinicInterior2,
    alt: 'Illustrative image of a clean dental operatory with a dental chair',
    caption: 'Thoughtful Clinical Space',
    tag: 'Clinic Setting',
    size: 'normal',
  },
  {
    src: diagnostics,
    alt: 'Illustrative image of a clinician reviewing dental radiographs',
    caption: 'Diagnostic Review',
    tag: 'Clinical Focus',
    size: 'normal',
  },
  {
    src: dentalCare,
    alt: 'Illustrative close-up of a gentle dental examination',
    caption: 'Attentive Dental Examination',
    tag: 'Patient Care',
    size: 'tall',
  },
  {
    src: dentistAtWork,
    alt: 'Illustrative image of a dental professional performing a procedure',
    caption: 'Precision & Professionalism',
    tag: 'Clinical Focus',
    size: 'normal',
  },
];

export const featureImages = {
  hero: heroClinic,
  about: dentalConsultation,
  treatments: dentalCare,
};
