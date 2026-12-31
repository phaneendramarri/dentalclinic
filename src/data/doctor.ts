import doctorPlaceholder from '@/assets/images/doctor-placeholder.jpg';
import type { DoctorProfileData } from '@/types';

/**
 * Structured professional profile derived strictly from "madan CV.pdf".
 * No qualifications, experience, awards or credentials have been invented.
 */
export const doctor: DoctorProfileData = {
  name: 'Dr. Polu Amadan Mohan Reddy',
  credentials: 'BDS, MDS',
  specialization: 'Prosthodontist',
  registration: 'AP State Dental Council Registration No. A23093',
  membership: 'Student Life Member, Indian Prosthodontic Society',
  languages: ['English', 'Telugu'],
  image: doctorPlaceholder,
  imageIsPlaceholder: true,
  imageAlt:
    'Representative portrait placeholder — a photograph of Dr. Polu Amadan Mohan Reddy can be added here',
  careerObjective:
    'Dedicated and detail-oriented Prosthodontist with advanced training in restorative, aesthetic, and replacement dentistry, including fixed, removable, and implant-supported rehabilitations, with a focus on patient-centered care to restore optimal function, aesthetics, and oral health.',
  experience: {
    role: 'Postgraduate Resident — Department of Prosthodontics',
    institution: 'Government Dental College and Hospital, Kadapa',
    period: '2023 – 2026',
    summary:
      'Three years of documented postgraduate clinical residency in prosthodontics, covering restorative, implant, and rehabilitative procedures.',
  },
  education: [
    {
      degree: 'MDS in Prosthodontics',
      institution: 'Government Dental College and Hospital, Kadapa',
      university: 'Dr. NTR University of Health Sciences, A.P., Vijayawada',
      year: '2026',
    },
    {
      degree: 'BDS',
      institution: 'Government Dental College and Hospital, Vijayawada',
      university: 'Dr. NTR University of Health Sciences, A.P., Vijayawada',
      year: '2020',
    },
  ],
  clinicalExposure: [
    'Fixed and Removable Prosthodontics',
    'Implant Prosthodontics',
    'Full-Mouth Rehabilitation',
    'Maxillofacial Prosthetics',
    'Digital Dentistry',
    'Pre-Prosthetic Surgery & Clinical Procedures',
    'TMJ Disorders & Occlusal Management',
    'Clinical & Laboratory Coordination',
  ],
  thesis: {
    title:
      'A Comparative Evaluation of Marginal Bone Loss Around Platform Switched Implants With and Without Provisionalization — An In Vivo Study',
    label: 'Postgraduate Thesis / Dissertation',
  },
  skills: ['Expert in implantology'],
  awards: [
    {
      title: 'Best Table Clinic Presentation',
      event: '51st IPS Conference, Goa',
    },
    {
      title: 'Best Paper Presentation',
      event: 'AP State Dental Conference, Bhimavaram',
    },
  ],
};
