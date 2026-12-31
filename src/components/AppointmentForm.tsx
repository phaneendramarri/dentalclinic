import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { clinic } from '@/data/clinic';
import { services } from '@/data/services';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  emptyAppointmentForm,
  submitAppointmentRequest,
} from '@/services/appointmentService';
import MagneticButton from '@/components/MagneticButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { AppointmentFieldErrors, AppointmentFormValues, AppointmentResponse } from '@/types';

function todayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

interface AppointmentFormProps {
  initialService?: string;
}

export default function AppointmentForm({ initialService = '' }: AppointmentFormProps) {
  const [values, setValues] = useState<AppointmentFormValues>({
    ...emptyAppointmentForm,
    service: initialService,
  });
  const [errors, setErrors] = useState<AppointmentFieldErrors>({});
  const [result, setResult] = useState<AppointmentResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialService) {
      setValues((current) => ({ ...current, service: initialService }));
    }
  }, [initialService]);

  const setField = (name: keyof AppointmentFormValues, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (result) setResult(null);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setField(event.target.name as keyof AppointmentFormValues, event.target.value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    const response = await submitAppointmentRequest(values);
    setSubmitting(false);

    if (response.status === 'invalid') {
      setErrors(response.errors);
      setResult(null);
      return;
    }

    setErrors({});
    setResult(response);
  };

  const fieldError = (name: keyof AppointmentFormValues) =>
    errors[name] ? `appointment-${name}-error` : undefined;

  const requiredFields: (keyof AppointmentFormValues)[] = [
    'patientName', 'phone', 'email', 'service', 'preferredDate', 'preferredTime',
  ];
  const completed = requiredFields.filter((field) => values[field].trim() !== '').length;
  const completion = Math.round((completed / requiredFields.length) * 100);

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="appointment-patientName">Patient Name *</Label>
          <Input
            id="appointment-patientName"
            name="patientName"
            autoComplete="name"
            placeholder="Your full name"
            value={values.patientName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={fieldError('patientName')}
          />
          {errors.patientName && (
            <span id="appointment-patientName-error" className="text-xs font-semibold text-destructive" role="alert">
              {errors.patientName}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="appointment-phone">Phone Number *</Label>
          <Input
            id="appointment-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={fieldError('phone')}
          />
          {errors.phone && (
            <span id="appointment-phone-error" className="text-xs font-semibold text-destructive" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="appointment-email">Email Address *</Label>
          <Input
            id="appointment-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={fieldError('email')}
          />
          {errors.email && (
            <span id="appointment-email-error" className="text-xs font-semibold text-destructive" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="appointment-service">Treatment / Service *</Label>
          <Select
            value={values.service || undefined}
            onValueChange={(value) => setField('service', value)}
          >
            <SelectTrigger
              id="appointment-service"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={fieldError('service')}
            >
              <SelectValue placeholder="Select a treatment" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.slug} value={service.title}>
                  {service.title}
                </SelectItem>
              ))}
              <SelectItem value="General enquiry">General enquiry</SelectItem>
            </SelectContent>
          </Select>
          {errors.service && (
            <span id="appointment-service-error" className="text-xs font-semibold text-destructive" role="alert">
              {errors.service}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="appointment-preferredDate">Preferred Date *</Label>
          <Input
            id="appointment-preferredDate"
            name="preferredDate"
            type="date"
            min={todayIso()}
            value={values.preferredDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={fieldError('preferredDate')}
          />
          {errors.preferredDate && (
            <span id="appointment-preferredDate-error" className="text-xs font-semibold text-destructive" role="alert">
              {errors.preferredDate}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="appointment-preferredTime">Preferred Time *</Label>
          <Input
            id="appointment-preferredTime"
            name="preferredTime"
            type="time"
            value={values.preferredTime}
            onChange={handleChange}
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={fieldError('preferredTime')}
          />
          {errors.preferredTime && (
            <span id="appointment-preferredTime-error" className="text-xs font-semibold text-destructive" role="alert">
              {errors.preferredTime}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="appointment-message">Additional Message</Label>
          <Textarea
            id="appointment-message"
            name="message"
            rows={4}
            placeholder="Tell us about your enquiry (optional)"
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={fieldError('message')}
          />
          {errors.message && (
            <span id="appointment-message-error" className="text-xs font-semibold text-destructive" role="alert">
              {errors.message}
            </span>
          )}
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-4 flex items-center gap-3">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-teal-50">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-teal-500),var(--color-gold-500))] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${completion}%` }}
            />
          </div>
          <span className="whitespace-nowrap text-[0.68rem] font-bold uppercase tracking-[0.08em] text-muted-foreground">
            {completed}/{requiredFields.length} ready
          </span>
        </div>
        <MagneticButton type="submit" variant="gold" size="lg" disabled={submitting}>
          {submitting ? 'Preparing enquiry…' : 'Submit Appointment Request'}
          <ArrowRight size={18} aria-hidden="true" />
        </MagneticButton>
        <p className="mt-3.5 flex items-start gap-2 text-[0.76rem] text-muted-foreground">
          <Info className="mt-0.5 size-[15px] shrink-0" aria-hidden="true" />
          Submitting an enquiry does not confirm an appointment. The clinic will confirm
          availability directly.
        </p>
      </div>

      {result && result.status !== 'invalid' && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 flex animate-fade-up gap-3.5 rounded-[var(--radius-md)] border px-5 py-[1.15rem] text-sm ${
            result.status === 'sent'
              ? 'border-teal-200 bg-teal-50 text-primary'
              : result.status === 'error'
                ? 'border-[#e8b6af] bg-[#fdf1ef] text-[#93342a]'
                : 'border-gold-300 bg-gold-100 text-[#614a22]'
          }`}
        >
          {result.status === 'sent' ? (
            <CheckCircle2 className="mt-0.5 size-[22px] shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 size-[22px] shrink-0" aria-hidden="true" />
          )}
          <div>
            <strong className="mb-1 flex items-center gap-2">
              {result.status === 'sent' ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 text-primary" fill="none">
                  <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="check-draw" />
                </svg>
              ) : result.status === 'not_configured' ? (
                <svg aria-hidden="true" viewBox="0 0 40 40" className="size-4 animate-[sparkleTwinkle_3s_ease-in-out_infinite]" fill="var(--color-gold-600)">
                  <path d="M20 1 C21.5 12 28 18.5 39 20 C28 21.5 21.5 28 20 39 C18.5 28 12 21.5 1 20 C12 18.5 18.5 12 20 1 Z" />
                </svg>
              ) : null}
              {result.status === 'sent'
                ? 'Enquiry sent'
                : result.status === 'error'
                  ? 'Could not send enquiry'
                  : 'Enquiry prepared — not sent yet'}
            </strong>
            <p>{result.message}</p>
            {result.status !== 'sent' && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button asChild variant="gold" size="sm">
                  <a href={buildWhatsAppEnquiryUrl(values)} target="_blank" rel="noreferrer">
                    <MessageCircle size={16} aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={buildMailtoEnquiryUrl(values)}>
                    <Mail size={16} aria-hidden="true" />
                    Send via Email
                  </a>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-5 text-[0.76rem] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays size={16} aria-hidden="true" /> Preferred date &amp; time
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock size={16} aria-hidden="true" /> Confirmation by clinic
        </span>
        <a href={clinic.phoneHref} className="inline-flex font-bold text-primary hover:text-gold-700">
          Or call {clinic.phone}
        </a>
      </div>
    </form>
  );
}
