import type { Service } from '@/types';

/**
 * Services and clinical focus areas.
 *
 * The supplied CV documents the doctor's postgraduate clinical exposure, not a
 * confirmed clinic service catalogue. Items marked `documented` reflect areas
 * explicitly listed in the CV; items marked `suggested` are editable examples
 * for the clinic to confirm. A visible disclosure is shown in the UI.
 */
export const services: Service[] = [
  {
    slug: 'implant-prosthodontics',
    icon: 'Layers',
    title: 'Dental Implant Prosthodontics',
    shortDescription:
      'Implant-supported replacement and restorative care guided by specialist prosthodontic training.',
    detail:
      'Documented clinical exposure in implant prosthodontics, supported by postgraduate research on marginal bone loss around platform-switched implants and stated expertise in implantology.',
    type: 'documented',
  },
  {
    slug: 'fixed-removable-prosthodontics',
    icon: 'Smile',
    title: 'Fixed & Removable Prosthodontics',
    shortDescription:
      'Restoration of damaged or missing teeth with fixed and removable prosthetic solutions.',
    detail:
      'Listed among Dr. Reddy’s key areas of clinical exposure during postgraduate residency in the Department of Prosthodontics.',
    type: 'documented',
  },
  {
    slug: 'full-mouth-rehabilitation',
    icon: 'Activity',
    title: 'Full-Mouth Rehabilitation',
    shortDescription:
      'Coordinated restorative care designed to rebuild function, comfort and aesthetics.',
    detail:
      'Documented area of clinical exposure combining restorative, aesthetic and replacement dentistry as part of comprehensive rehabilitation.',
    type: 'documented',
  },
  {
    slug: 'digital-dentistry',
    icon: 'ScanLine',
    title: 'Digital Dentistry',
    shortDescription:
      'Digitally supported workflows for diagnosis, planning and prosthetic design.',
    detail:
      'Documented area of clinical exposure during postgraduate prosthodontics training. Specific technologies available at the clinic should be confirmed directly.',
    type: 'documented',
  },
  {
    slug: 'maxillofacial-prosthetics',
    icon: 'HeartHandshake',
    title: 'Maxillofacial Prosthetics',
    shortDescription:
      'Specialised prosthetic care for complex maxillofacial rehabilitative needs.',
    detail:
      'Listed as a key area of exposure during postgraduate residency in prosthodontics.',
    type: 'documented',
  },
  {
    slug: 'tmj-occlusal-management',
    icon: 'ShieldCheck',
    title: 'TMJ Disorders & Occlusal Management',
    shortDescription:
      'Assessment and management of bite alignment and temporomandibular joint concerns.',
    detail:
      'Documented area of clinical exposure in the Department of Prosthodontics.',
    type: 'documented',
  },
  {
    slug: 'pre-prosthetic-procedures',
    icon: 'Stethoscope',
    title: 'Pre-Prosthetic Surgery & Clinical Procedures',
    shortDescription:
      'Preparatory clinical procedures that support predictable prosthetic treatment.',
    detail:
      'Documented among the key clinical areas of exposure in the CV.',
    type: 'documented',
  },
  {
    slug: 'aesthetic-restorative-dentistry',
    icon: 'Sparkles',
    title: 'Aesthetic & Restorative Dentistry',
    shortDescription:
      'Care focused on restoring natural appearance alongside dental function.',
    detail:
      'Described in the CV career objective as an area of advanced training within restorative, aesthetic and replacement dentistry.',
    type: 'documented',
  },
  {
    slug: 'general-preventive-care',
    icon: 'ClipboardCheck',
    title: 'General & Preventive Dental Care',
    shortDescription:
      'Routine check-ups, oral hygiene guidance and preventive dental visits.',
    detail:
      'Editable suggested service — not explicitly listed in the CV. Confirm with the clinic before publishing as a clinic offering.',
    type: 'suggested',
  },
];

export const serviceDisclosure =
  'Clinical focus areas are drawn from Dr. Reddy’s documented postgraduate training and CV. Items marked “Suggested” are editable placeholders; please confirm current clinic offerings directly.';
