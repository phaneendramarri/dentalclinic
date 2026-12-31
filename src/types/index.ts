export interface NavItem {
  label: string;
  to: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  year: string;
}

export interface AwardItem {
  title: string;
  event: string;
}

export interface DoctorProfileData {
  name: string;
  credentials: string;
  specialization: string;
  registration: string;
  membership: string;
  languages: string[];
  image: string;
  imageIsPlaceholder: boolean;
  imageAlt: string;
  careerObjective: string;
  experience: {
    role: string;
    institution: string;
    period: string;
    summary: string;
  };
  education: EducationItem[];
  clinicalExposure: string[];
  thesis: { title: string; label: string };
  skills: string[];
  awards: AwardItem[];
}

export type ServiceIconName =
  | 'Activity'
  | 'ClipboardCheck'
  | 'HeartHandshake'
  | 'Layers'
  | 'ScanLine'
  | 'ShieldCheck'
  | 'Smile'
  | 'Sparkles'
  | 'Stethoscope';

export interface Service {
  slug: string;
  icon: ServiceIconName;
  title: string;
  shortDescription: string;
  detail: string;
  type: 'documented' | 'suggested';
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  size: 'wide' | 'tall' | 'normal';
}

export interface Testimonial {
  quote: string;
  author: string;
  detail: string;
}

export interface AppointmentFormValues {
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  message: string;
}

export type AppointmentFieldErrors = Partial<Record<keyof AppointmentFormValues, string>>;

export type AppointmentResponse =
  | { status: 'invalid'; errors: AppointmentFieldErrors }
  | { status: 'not_configured'; message: string; payload: AppointmentFormValues & { submittedAt: string; clinic: string } }
  | { status: 'sent'; message: string; data: Record<string, unknown>; payload: AppointmentFormValues & { submittedAt: string; clinic: string } }
  | { status: 'error'; message: string; error: Error; payload: AppointmentFormValues & { submittedAt: string; clinic: string } };
