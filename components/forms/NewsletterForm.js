'use client';

import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (event) => { event.preventDefault(); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setSent(true); };
  if (sent) return <p className="newsletter-success"><Check size={16} /> You&apos;re on the demo list.</p>;
  return <form className="newsletter-form" onSubmit={submit}><input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Your email address" aria-label="Email address" /><button aria-label="Subscribe"><ArrowUpRight size={18} /></button></form>;
}
