import Link from 'next/link';
import { ArrowUpRight, MessageCircleQuestion } from 'lucide-react';
import SectionIntro from '@/components/ui/SectionIntro';
import FAQAccordion from '@/components/ui/FAQAccordion';
import faqs from '@/data/faqs.json';

export const metadata = { title: 'Frequently asked questions', description: 'Clear answers about solar installation, savings, storage, maintenance, and cloudy-weather production.' };

export default function FAQPage() {
  return <div className="page-shell page-kicker"><div className="faq-grid"><div><MessageCircleQuestion size={30} color="var(--lime)" /><SectionIntro eyebrow="FAQ / the useful stuff" title="Good questions make better systems." copy="A few clear answers to help you understand the shape of a solar decision. For a real property, the details deserve a real survey." /><Link href="/contact" className="text-link">Ask something else <ArrowUpRight size={16} /></Link></div><FAQAccordion items={faqs} /></div></div>;
}
