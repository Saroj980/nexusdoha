'use client';

import { useState, useEffect } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

const SUBJECT_MAP: Record<string, string> = {
  corporate: 'Corporate & MICE',
  partnership: 'Partnership',
  custom: 'Custom Package',
};

interface Props {
  defaultSubject?: string;
}

export default function ContactForm({ defaultSubject }: Props) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    subject: defaultSubject || '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const subjectKey = params.get('subject');
    if (subjectKey && SUBJECT_MAP[subjectKey]) {
      setForm(prev => ({ ...prev, subject: SUBJECT_MAP[subjectKey] }));
    } else if (defaultSubject) {
      setForm(prev => ({ ...prev, subject: defaultSubject }));
    }
  }, [defaultSubject]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Something went wrong');
      }

      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Failed to send message');
    }
  };

  if (status === 'success') {
    return (
      <div className="animate-scale-in" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <CheckCircle size={56} style={{ color: 'var(--color-success)', marginBottom: '1rem' }} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
          Message Sent!
        </h3>
        <p style={{ color: 'var(--color-gray-500)' }}>
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <button
          className="btn btn-outline"
          style={{ marginTop: '1.5rem' }}
          onClick={() => setStatus('idle')}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name *</label>
          <input
            id="name" name="name" type="text" required
            className="form-input" placeholder="Your full name"
            value={form.name} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email *</label>
          <input
            id="email" name="email" type="email" required
            className="form-input" placeholder="you@example.com"
            value={form.email} onChange={handleChange}
          />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone</label>
          <input
            id="phone" name="phone" type="tel"
            className="form-input" placeholder="+974 XXXX XXXX"
            value={form.phone} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="subject">Subject *</label>
          <select
            id="subject" name="subject" required
            className="form-select"
            value={form.subject} onChange={handleChange}
          >
            <option value="">Select a topic</option>
            <option value="General Inquiry">General Inquiry</option>
            <option value="Tour Booking">Tour Booking</option>
            <option value="Custom Package">Custom Package</option>
            <option value="Corporate & MICE">Corporate & MICE</option>
            <option value="Partnership">Partnership</option>
            <option value="Feedback">Feedback</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="message">Message *</label>
        <textarea
          id="message" name="message" required rows={5}
          className="form-textarea" placeholder="Tell us about your travel plans..."
          value={form.message} onChange={handleChange}
        />
      </div>

      {status === 'error' && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.75rem 1rem', background: 'hsl(0, 70%, 97%)',
          borderRadius: 'var(--radius-md)', marginBottom: '1rem',
          color: 'var(--color-error)', fontSize: 'var(--font-size-sm)',
        }}>
          <AlertCircle size={16} />
          {errorMsg}
        </div>
      )}

      <button
        type="submit" className="btn btn-accent btn-lg"
        disabled={status === 'loading'}
        style={{ width: '100%' }}
      >
        {status === 'loading' ? (
          'Sending...'
        ) : (
          <>Send Message <Send size={18} /></>
        )}
      </button>
    </form>
  );
}
