'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, X } from 'lucide-react';

const initial = { name: '', email: '', property: 'Residential', goal: 'Lower electricity costs', bill: '', message: '' };

export default function QuoteModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initial);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('modal-open');
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setStep(1);
      setSubmitted(false);
      setError('');
      setForm(initial);
    }
  }, [open]);

  if (!open) return null;

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const next = () => {
    if (step === 1 && (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setStep(2);
  };
  const submit = (event) => {
    event.preventDefault();
    if (!form.message.trim()) {
      setError('Tell us a little about the property or your energy goal.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close quote form"><X size={20} /></button>
        {!submitted ? (
          <>
            <div className="modal-topline"><span>SolarVista / {step} of 2</span><div className="modal-progress"><span style={{ width: `${step * 50}%` }} /></div></div>
            <div className="modal-heading"><span className="eyebrow">Start a conversation</span><h2 id="quote-modal-title">Let&apos;s make your energy plan clearer.</h2><p>This short demo form helps us understand what you want to improve. It does not send data to a server.</p></div>
            <form onSubmit={submit}>
              {step === 1 ? (
                <div className="form-grid">
                  <label><span>Full name</span><input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" autoComplete="name" /></label>
                  <label><span>Email address</span><input value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" type="email" autoComplete="email" /></label>
                  <label><span>Property type</span><select value={form.property} onChange={(e) => update('property', e.target.value)}><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Community</option></select></label>
                  <label><span>Primary goal</span><select value={form.goal} onChange={(e) => update('goal', e.target.value)}><option>Lower electricity costs</option><option>Backup power</option><option>EV charging</option><option>Build a cleaner site</option></select></label>
                </div>
              ) : (
                <div className="form-grid">
                  <label><span>Approx. monthly bill</span><input value={form.bill} onChange={(e) => update('bill', e.target.value)} placeholder="₹ 12,000" inputMode="numeric" /></label>
                  <label className="span-2"><span>What would you like to explore?</span><textarea value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Tell us about the building, timeline, or energy goal..." rows="5" /></label>
                </div>
              )}
              {error ? <p className="form-error" role="alert">{error}</p> : null}
              <div className="modal-actions">
                {step === 2 ? <button type="button" className="button button--ghost" onClick={() => setStep(1)}><ChevronLeft size={17} /> Back</button> : <span />}
                {step === 1 ? <button type="button" className="button button--dark" onClick={next}>Continue <ArrowRight size={17} /></button> : <button type="submit" className="button button--dark">Review demo enquiry <ArrowRight size={17} /></button>}
              </div>
            </form>
          </>
        ) : (
          <div className="modal-success"><div className="success-icon"><Check size={27} /></div><span className="eyebrow">Demo message</span><h2>Thanks — your plan is ready to discuss.</h2><p>This frontend-only demo has captured the form in memory only. No enquiry was sent to a server and your personal details were not stored.</p><button className="button button--dark" onClick={onClose}>Close window <ArrowRight size={17} /></button></div>
        )}
      </section>
    </div>
  );
}
