import { Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';

export const metadata = { title: 'Contact SolarVista', description: 'Share your property, energy goal, or question with the SolarVista team in this frontend-only demo form.' };

export default function ContactPage() {
  return <div className="page-shell page-kicker"><div className="contact-layout"><div className="contact-copy"><span className="eyebrow">Start a conversation</span><h1>Let&apos;s make your energy plan clearer.</h1><p>Tell us what you are trying to improve. This page shows the form experience; it does not send your enquiry to a server.</p><div className="contact-details"><div className="contact-detail"><span><Mail size={16} /></span><div><strong>Email</strong><p>hello@solarvista.demo</p></div></div><div className="contact-detail"><span><Phone size={16} /></span><div><strong>Phone</strong><p>+91 80 0000 0000</p></div></div><div className="contact-detail"><span><MapPin size={16} /></span><div><strong>Studios</strong><p>Pune · Bengaluru · Everywhere</p></div></div></div><div className="impact-note" style={{ marginTop: 35, background: 'var(--surface-2)', color: 'var(--muted)' }}><Sparkles size={15} color="var(--lime)" /> <span>Personal details are not stored by default.</span></div></div><div className="contact-form-shell"><h2>What can we help you explore?</h2><ContactForm /></div></div></div>;
}
