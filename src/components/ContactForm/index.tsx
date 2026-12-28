import React, { useRef, useState } from 'react';
import type { FC, FormEvent } from 'react';
import { links } from '../../constants/links';

interface Props {
  heading: string;
  text: string;
}

type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const FIELDS: Field[] = ['name', 'email', 'message'];

const validate = (values: Record<Field, string>): Errors => {
  const errors: Errors = {};
  if (!values.name) errors.name = 'Enter your name.';
  if (!values.email) errors.email = 'Enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'Enter a full email address, like name@example.com.';
  if (!values.message) errors.message = 'Write a short message.';
  return errors;
};

const ContactForm: FC<Props> = ({ heading, text }) => {
  const formRef = useRef<HTMLFormElement>(null);
  // Updates at once, unlike state, so a fast double click can't send twice.
  const sending = useRef(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form || sending.current) return;

    const data = new FormData(form);
    const value = (field: Field) => String(data.get(field) ?? '').trim();
    const found = validate({
      name: value('name'),
      email: value('email'),
      message: value('message'),
    });
    setErrors(found);
    const firstWrong = FIELDS.find((field) => found[field]);
    if (firstWrong) {
      setStatus('idle');
      form.querySelector<HTMLElement>(`#${firstWrong}`)?.focus();
      return;
    }

    sending.current = true;
    setStatus('sending');
    try {
      const response = await fetch(links.contactForm, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok) throw new Error(`Form service: ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      // What the person typed stays in the form so they can try again.
      setStatus('failed');
    } finally {
      sending.current = false;
    }
  };

  const fieldProps = (field: Field) => ({
    id: field,
    name: field,
    required: true,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
    onChange: () => {
      if (errors[field]) setErrors({ ...errors, [field]: undefined });
      if (status === 'sent' || status === 'failed') setStatus('idle');
    },
  });
  const errorFor = (field: Field) =>
    errors[field] && (
      <p className="form__error" id={`${field}-error`}>
        {errors[field]}
      </p>
    );

  return (
    <section id="contact" className="contact" aria-label="Contact">
      <div className="contact__text">
        <h2>{heading}</h2>
        <div>
          <p>{text}</p>
          <a href={links.linkedin}>Message me on LinkedIn</a>
        </div>
      </div>
      <form
        ref={formRef}
        className="form"
        action={links.contactForm}
        method="POST"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form__field">
          <label htmlFor="name">Your name</label>
          <input type="text" autoComplete="name" {...fieldProps('name')} />
          {errorFor('name')}
        </div>
        <div className="form__field">
          <label htmlFor="email">Your email</label>
          <input type="email" autoComplete="email" {...fieldProps('email')} />
          {errorFor('email')}
        </div>
        <div className="form__field form__field--wide">
          <label htmlFor="message">What are you working on?</label>
          <textarea rows={6} {...fieldProps('message')} />
          {errorFor('message')}
        </div>
        {/* Spam trap: people never see it, and Formspree drops messages that fill it in. */}
        <div className="form__trap" aria-hidden="true">
          <label htmlFor="website">Leave this empty</label>
          <input
            id="website"
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <button type="submit" aria-disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <div className="form__status" role="status">
          {status === 'sent' && (
            <p>Thanks, your message is on its way to me.</p>
          )}
          {status === 'failed' && (
            <p className="form__error">
              Your message didn&apos;t send. Please try again, or message me on
              LinkedIn.
            </p>
          )}
        </div>
      </form>
    </section>
  );
};

export default ContactForm;
