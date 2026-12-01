'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { services } from '@/data/content';
type Draft = { url: string; text: string };

type Control = {
  id: string;
  name: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
};

function Field({
  name,
  label,
  hint,
  error,
  full,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  full?: boolean;
  children: (control: Control) => React.ReactNode;
}) {
  const id = `enquiry-${name}`;
  const described = [hint && `hint-${name}`, error && `error-${name}`]
    .filter(Boolean)
    .join(' ');
  return (
    <div className={full ? 'field full' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {hint && (
        <span className="field-hint" id={`hint-${name}`}>
          {hint}
        </span>
      )}
      {children({
        id,
        name,
        'aria-invalid': error === undefined ? undefined : Boolean(error),
        'aria-describedby': described || undefined,
      })}
      {error && (
        <span className="field-error" id={`error-${name}`}>
          {error}
        </span>
      )}
    </div>
  );
}
export function EnquiryForm() {
  const [service, setService] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fallback = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get('service');
    if (
      selected &&
      (selected === 'other' || services.some((s) => s.slug === selected))
    )
      setService(selected);
  }, []);
  function invalidate(event: React.FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (
      field instanceof HTMLInputElement ||
      field instanceof HTMLTextAreaElement
    )
      setErrors((previous) => ({ ...previous, [field.name]: '' }));
    setDraft(null);
    setCopyStatus('');
  }
  function validate(form: HTMLFormElement) {
    const text = (name: string) =>
      (
        form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement
      ).value.trim();
    const result: Record<string, string> = {};
    if (!text('name')) result.name = 'Please enter your name.';
    const email = text('email');
    if (!email) result.email = 'Please enter your work email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      result.email = 'Enter an email address like you@company.com.';
    if (!text('company'))
      result.company = 'Please enter your company or organization.';
    if (text('message').length < 10)
      result.message =
        'Describe your project in at least 10 characters, excluding surrounding spaces.';
    return result;
  }
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const validationErrors = validate(form);
    setErrors(validationErrors);
    const firstInvalid = ['name', 'email', 'company', 'message'].find(
      (name) => validationErrors[name],
    );
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) || '').trim();
    const label =
      service === 'other'
        ? 'Other'
        : services.find((s) => s.slug === service)?.name || 'General enquiry';
    const subject = `Website enquiry | ${label}`;
    const body = `Name: ${value('name')}\nEmail: ${value('email')}\nCompany: ${value('company')}\nPhone: ${value('phone') || 'Not provided'}\nService: ${label}\n\n${value('message')}`;
    setDraft({
      url: `mailto:contact@lakshya-soft.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      text: `To: contact@lakshya-soft.com\nSubject: ${subject}\n\n${body}`,
    });
    setCopyStatus('');
  }
  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopyStatus(
        'Enquiry copied. Paste it into your email app and send it to contact@lakshya-soft.com.',
      );
    } catch {
      fallback.current?.focus();
      fallback.current?.select();
      setCopyStatus(
        'Automatic copying is unavailable. Copy the selected enquiry text using your keyboard or device menu.',
      );
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      onChange={invalidate}
      noValidate
      data-reveal
    >
      <h2>Start your enquiry.</h2>
      <p>
        Fields marked * are needed. This form prepares an email for you to
        review and send.
      </p>
      <div className="form-grid">
        <Field
          name="name"
          label="Full name *"
          hint="The name we should use when replying."
          error={errors.name}
        >
          {(control) => (
            <input {...control} required autoComplete="name" maxLength={100} />
          )}
        </Field>
        <Field
          name="email"
          label="Work email *"
          hint="Where we can reply to your enquiry."
          error={errors.email}
        >
          {(control) => (
            <input
              {...control}
              required
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@company.com"
            />
          )}
        </Field>
        <Field
          name="company"
          label="Company or organization *"
          hint="Enter the name your team uses."
          error={errors.company}
        >
          {(control) => (
            <input
              {...control}
              required
              autoComplete="organization"
              maxLength={150}
            />
          )}
        </Field>
        <Field
          name="phone"
          label="Phone number (optional)"
          hint="Include your country code if you’d welcome a call."
        >
          {(control) => (
            <input {...control} type="tel" autoComplete="tel" maxLength={40} />
          )}
        </Field>
        <Field name="service" label="What would you like help with?" full>
          {(control) => (
            <select
              {...control}
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">Help me choose a service</option>
              {services.map((s) => (
                <option value={s.slug} key={s.slug}>
                  {s.name}
                </option>
              ))}
              <option value="other">Other</option>
            </select>
          )}
        </Field>
        <Field
          name="message"
          label="What are you working on? *"
          hint="Describe the current workflow, where it gets difficult, and what a better result would look like. A few sentences are enough."
          error={errors.message}
          full
        >
          {(control) => (
            <textarea {...control} required minLength={10} maxLength={4000} />
          )}
        </Field>
      </div>
      <p className="form-note">
        Your details stay in this form until you open your email app and send
        the message. Please avoid including sensitive information.
      </p>
      <button type="submit" className="button button-dark">
        Preview my enquiry <ArrowUpRight size={17} />
      </button>
      {draft && (
        <div className="form-status">
          <p role="status">
            Your enquiry is ready. Review it below, then open your email app or
            copy the text.
          </p>
          <div className="draft-actions">
            <a className="button button-dark" href={draft.url}>
              Open email draft <ArrowUpRight size={16} />
            </a>
            <button
              className="button button-light"
              type="button"
              onClick={copyDraft}
            >
              <Copy size={16} /> Copy enquiry
            </button>
          </div>
          <div className="field">
            <label htmlFor="enquiry-draft">Review your email draft</label>
            <span className="field-hint" id="enquiry-draft-hint">
              Open it in your email app to send, or copy the text.
            </span>
            <textarea
              id="enquiry-draft"
              aria-describedby="enquiry-draft-hint"
              ref={fallback}
              readOnly
              value={draft.text}
              rows={10}
            />
          </div>
          <p role="status" aria-live="polite">
            {copyStatus}
          </p>
          <p className="form-note">
            For a long enquiry or if no email app opens, copy the text into an
            email to contact@lakshya-soft.com. Editing the form clears this
            draft so you can prepare it again.
          </p>
        </div>
      )}
    </form>
  );
}
