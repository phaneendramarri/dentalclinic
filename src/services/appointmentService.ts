import { clinic } from '@/data/clinic';
import type {
  AppointmentFieldErrors,
  AppointmentFormValues,
  AppointmentResponse,
} from '@/types';

/**
 * Appointment enquiry service layer.
 *
 * UI components never call fetch directly. Set VITE_API_BASE_URL in .env to
 * connect a backend (for example Node.js/Express + MongoDB) that accepts
 * POST {API_BASE_URL}/appointments with the validated payload below.
 */
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const APPOINTMENTS_ENDPOINT = `${API_BASE_URL}/appointments`;

export const isBackendConfigured = Boolean(API_BASE_URL);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{7,18}$/;

export const emptyAppointmentForm: AppointmentFormValues = {
  patientName: '',
  phone: '',
  email: '',
  preferredDate: '',
  preferredTime: '',
  service: '',
  message: '',
};

type AppointmentPayload = AppointmentFormValues & {
  submittedAt: string;
  clinic: string;
};

/** Returns an object of field errors; empty object means valid. */
export function validateAppointment(values: AppointmentFormValues): AppointmentFieldErrors {
  const errors: AppointmentFieldErrors = {};

  if (!values.patientName.trim()) {
    errors.patientName = 'Please enter your name.';
  } else if (values.patientName.trim().length < 2) {
    errors.patientName = 'Please enter your full name.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (!PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (8–15 digits).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.preferredDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${values.preferredDate}T00:00:00`);
    if (Number.isNaN(chosen.getTime())) {
      errors.preferredDate = 'Please choose a valid date.';
    } else if (chosen < today) {
      errors.preferredDate = 'Please choose today or a future date.';
    }
  }

  if (!values.preferredTime) {
    errors.preferredTime = 'Please choose a preferred time.';
  }

  if (!values.service) {
    errors.service = 'Please select a treatment or service.';
  }

  if (values.message.trim().length > 1000) {
    errors.message = 'Please keep your message under 1000 characters.';
  }

  return errors;
}

function normalizePayload(values: AppointmentFormValues): AppointmentPayload {
  return {
    patientName: values.patientName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim().toLowerCase(),
    preferredDate: values.preferredDate,
    preferredTime: values.preferredTime,
    service: values.service,
    message: values.message.trim(),
    submittedAt: new Date().toISOString(),
    clinic: clinic.name,
  };
}

/**
 * Submit an appointment enquiry.
 *
 * When no API base URL is configured, returns a clear `not_configured` status
 * so the UI never misleadingly claims an appointment was booked.
 */
export async function submitAppointmentRequest(
  values: AppointmentFormValues
): Promise<AppointmentResponse> {
  const errors = validateAppointment(values);
  if (Object.keys(errors).length > 0) {
    return { status: 'invalid', errors };
  }

  const payload = normalizePayload(values);

  if (!isBackendConfigured) {
    return {
      status: 'not_configured',
      message:
        'Your enquiry has been prepared, but online submission is not connected yet. No appointment has been booked. Please send the details directly by WhatsApp or email.',
      payload,
    };
  }

  try {
    const response = await fetch(APPOINTMENTS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    return {
      status: 'sent',
      message:
        'Your appointment enquiry has been received. The clinic will confirm availability before an appointment is finalised.',
      data,
      payload,
    };
  } catch (cause) {
    return {
      status: 'error',
      message:
        'We could not send your enquiry right now. Please try again or contact the clinic directly by phone, WhatsApp or email.',
      error: cause instanceof Error ? cause : new Error(String(cause)),
      payload,
    };
  }
}

/** Builds a prefilled WhatsApp message from validated form values. */
export function buildWhatsAppEnquiryUrl(values: AppointmentFormValues): string {
  const lines = [
    `Appointment enquiry for ${clinic.name}`,
    `Name: ${values.patientName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Preferred date: ${values.preferredDate}`,
    `Preferred time: ${values.preferredTime}`,
    `Treatment/Service: ${values.service}`,
  ];
  if (values.message.trim()) lines.push(`Message: ${values.message.trim()}`);

  return `${clinic.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/** Builds a prefilled email from validated form values. */
export function buildMailtoEnquiryUrl(values: AppointmentFormValues): string {
  const subject = `Appointment enquiry — ${values.patientName.trim()}`;
  const body = [
    `Hello ${clinic.name},`,
    '',
    'I would like to enquire about an appointment:',
    `Name: ${values.patientName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Preferred date: ${values.preferredDate}`,
    `Preferred time: ${values.preferredTime}`,
    `Treatment/Service: ${values.service}`,
    '',
    values.message.trim() ? `Additional message: ${values.message.trim()}` : '',
    '',
    'Please confirm availability. Thank you.',
  ].join('\n');

  return `${clinic.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
