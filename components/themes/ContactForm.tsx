'use client';

import { useState } from 'react';

type Status = 'idle' | 'sending' | 'success' | 'error';
const EMPTY = { firstName: '', lastName: '', email: '', phone: '', message: '' };

const FIELDS = [
  { name: 'firstName', label: 'First name', type: 'text', autoComplete: 'given-name', required: true },
  { name: 'lastName', label: 'Last name', type: 'text', autoComplete: 'family-name', required: false },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', required: false },
] as const;

const BUTTON_TEXT: Record<Status, string> = {
  idle: 'Send message',
  sending: 'Sending...',
  success: 'Message sent!',
  error: 'Error. Please try again.',
};

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');

  const ready = form.firstName.trim() !== '' && form.email.trim() !== '' && form.message.trim() !== '';

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));

  const settle = (next: Status, ms: number) => {
    setStatus(next);
    setTimeout(() => setStatus('idle'), ms);
  };

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ready || status === 'sending') return;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`The contact form returned ${response.status}`);
      setForm(EMPTY);
      settle('success', 3000);
    } catch (error) {
      console.error('Error sending message:', error);
      settle('error', 5000);
    }
  };

  const input = 'block w-full mt-[6px] px-[16px] rounded-[6px] bg-white/10 text-[20px] text-[#f4f1fb] outline-none transition-shadow focus:ring-2 focus:ring-[#ff8a66]';
  return (
    <form onSubmit={send} className="grid sm:grid-cols-2 content-start gap-[20px] text-[18px] text-[#cdc8ee]">
      {FIELDS.map(({ label, ...props }) => (
        <label key={props.name}>
          {label}
          <input {...props} onChange={onChange} value={form[props.name]} className={`${input} h-[54px]`} />
        </label>
      ))}
      <label className="sm:col-span-2">
        Message
        <textarea name="message" required rows={5} onChange={onChange} value={form.message} className={`${input} py-[12px] resize-none`} />
      </label>
      <button
        type="submit"
        aria-disabled={!ready}
        className="sm:col-span-2 h-[60px] rounded-[6px] bg-[#ff8a66] text-[#17153f] text-[22px] font-medium cursor-pointer transition-colors hover:bg-[#ffa587]"
      >
        <span role="status">{BUTTON_TEXT[status]}</span>
      </button>
    </form>
  );
}
