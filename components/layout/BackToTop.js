'use client';

import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  return <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">Back to top <ArrowUp size={16} /></button>;
}
