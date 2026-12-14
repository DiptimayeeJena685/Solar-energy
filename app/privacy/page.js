import Link from 'next/link';

export const metadata = { title: 'Privacy' };

export default function PrivacyPage() {
  return <section className="legal-page page-shell"><span className="eyebrow">A clear note</span><h1>Privacy, in plain language.</h1><p className="lede">SolarVista is a frontend-only demonstration. Forms show the interaction but do not send information to a server.</p><div className="legal-card"><h2>What stays in your browser</h2><p>The theme preference, saved calculator scenarios, and product comparison list can use local storage on your device. Contact and quote form details are held in memory only while you interact with the page.</p><h2>What is not connected</h2><p>There is no database, account system, analytics pipeline, or email delivery service connected to this demo. The fictional brand, project stories, testimonials, and statistics are clearly sample content.</p><Link href="/contact" className="text-link">Return to contact <span>↗</span></Link></div></section>;
}
