'use client';

import { ArrowUpRight } from 'lucide-react';

export default function QuoteTrigger({ children = 'Get a free quote', className = 'button button--dark' }) {
  return <button className={className} onClick={() => window.dispatchEvent(new CustomEvent('solarvista:open-quote'))}>{children} <ArrowUpRight size={17} /></button>;
}
