import { siteUrl } from '../sitePaths';
import Button from './Button';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ui } from '../content';

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState('');
  const [preview, setPreview] = useState('');
  const [ready, setReady] = useState(false);
  const subject = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get('onderwerp');
    const presets: Record<string, string> = {
      samenwerking: 'Samenwerking',
      kennismaking: 'Kennismaking',
      praktijk: 'AI in mijn praktijk',
      retscan: 'RetScan',
      onderzoek: 'Onderzoek',
    };
    if (subject.current && topic && Object.hasOwn(presets, topic)) {
      subject.current.value = presets[topic];
    }
    setReady(true);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreview('');
    const nextErrors: Record<string, string> = {};
    const fields = event.currentTarget.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >('input, select, textarea');
    let firstInvalid: (typeof fields)[number] | undefined;

    for (const field of fields) {
      const error =
        field.required && !field.value.trim()
          ? ui.required
          : field.validity.typeMismatch
            ? ui.emailError
            : '';
      if (error) {
        nextErrors[field.name] = error;
        firstInvalid ??= field;
      }
    }

    setErrors(nextErrors);
    if (firstInvalid) {
      setStatus('');
      firstInvalid.focus();
      return;
    }

    const data = new FormData(event.currentTarget);
    const text = [
      data.get('subject') || 'Vraag aan DonNed',
      '',
      String(data.get('message')).trim(),
      '',
      String(data.get('name')).trim(),
      String(data.get('email')).trim(),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setStatus('Bericht gekopieerd. Er is niets verzonden.');
    } catch {
      setStatus('Kopiëren is niet gelukt. Selecteer en kopieer de tekst hieronder.');
      setPreview(text);
    }
  }

  return (
    <form
      className="contact-form"
      noValidate
      method="post"
      onSubmit={submit}
      onInput={() => {
        setStatus('');
        setPreview('');
      }}
      aria-describedby="formulier-info"
    >
      <p id="formulier-info">
        Deel geen patiëntgegevens, medische informatie of netvliesfoto’s.
      </p>
      <div className="field-grid">
        {[
          { name: 'name', label: 'Naam', type: 'text' },
          { name: 'email', label: 'E-mailadres', type: 'email' },
        ].map(({ name, label, type }) => (
          <label key={name}>
            {label}
            <input
              name={name}
              type={type}
              required
              autoComplete={name}
              aria-invalid={!!errors[name] || undefined}
              aria-describedby={`${name}-melding`}
            />
            <span className="field-error" id={`${name}-melding`}>
              {errors[name]}
            </span>
          </label>
        ))}
      </div>
      <label>
        Onderwerp (optioneel)
        <select
          name="subject"
          ref={subject}
          aria-invalid={!!errors.subject || undefined}
          aria-describedby="subject-melding"
        >
          <option value="">Kies een onderwerp</option>
          {ui.subjects.map((subject) => (
            <option key={subject}>{subject}</option>
          ))}
        </select>
        <span className="field-error" id="subject-melding">
          {errors.subject}
        </span>
      </label>
      <label>
        Bericht
        <textarea
          name="message"
          rows={4}
          required
          aria-invalid={!!errors.message || undefined}
          aria-describedby="message-melding"
        ></textarea>
        <span className="field-error" id="message-melding">
          {errors.message}
        </span>
      </label>
      <p>
        <a className="text-link" href={siteUrl('/privacyverklaring/')}>
          Bekijk de privacyverklaring
        </a>
      </p>
      <Button type="submit" disabled={!ready}>Kopieer bericht</Button>
      <p role="status" className="form-status">
        {status}
      </p>
      {preview && <textarea aria-label="Bericht om te kopiëren" readOnly rows={8} value={preview} onFocus={event => event.target.select()} />}
    </form>
  );
}
