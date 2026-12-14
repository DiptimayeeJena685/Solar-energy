'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const blank = { name: '', email: '', phone: '', property: 'Residential', bill: '', solution: 'Solar + storage', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(blank);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) {
      setError('Please complete your name, a valid email, and a short message.');
      return;
    }
    setError('');
    setStatus('loading');
    window.setTimeout(() => setStatus('success'), 700);
  };
  if (status === 'success') return <div className="form-success"><div className="success-icon"><Check size={25} /></div><h3>Thanks for sharing your brief.</h3><p>This is a frontend-only demonstration. Your enquiry was not sent to a server or stored persistently.</p><button className="button button--dark" onClick={() => { setForm(blank); setStatus('idle'); }}>Send another message <ArrowRight size={17} /></button></div>;
  return <form className="contact-form" onSubmit={submit} noValidate><div className="form-grid"><label><span>Full name</span><input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" autoComplete="name" /></label><label><span>Email address</span><input value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" type="email" autoComplete="email" /></label><label><span>Phone number <em>optional</em></span><input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91 ..." type="tel" autoComplete="tel" /></label><label><span>Property type</span><select value={form.property} onChange={(e) => update('property', e.target.value)}><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Community</option></select></label><label><span>Monthly electricity bill <em>optional</em></span><input value={form.bill} onChange={(e) => update('bill', e.target.value)} placeholder="₹ 12,000" inputMode="numeric" /></label><label><span>Preferred solution</span><select value={form.solution} onChange={(e) => update('solution', e.target.value)}><option>Solar + storage</option><option>Solar only</option><option>Energy monitoring</option><option>EV charging</option></select></label><label className="span-2"><span>Message</span><textarea value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Tell us about the property, timeline, or energy goal..." rows="6" /></label></div>{error ? <p className="form-error" role="alert">{error}</p> : null}<div className="form-submit-row"><p>We only use this demo form to illustrate the experience. No personal data is retained.</p><button type="submit" className="button button--dark" disabled={status === 'loading'}>{status === 'loading' ? 'Preparing demo...' : 'Submit enquiry'} <ArrowRight size={17} /></button></div></form>;
}
