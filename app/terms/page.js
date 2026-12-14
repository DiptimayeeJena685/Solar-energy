import Link from 'next/link';

export const metadata = { title: 'Terms' };

export default function TermsPage() {
  return <section className="legal-page page-shell"><span className="eyebrow">A useful boundary</span><h1>Use the estimates as a starting point.</h1><p className="lede">All prices, savings, generation, capacity, environmental impact, and performance figures on this site are illustrative demo data.</p><div className="legal-card"><h2>No project guarantee</h2><p>Real projects need a site survey, structural and electrical review, local approvals, equipment availability, and a detailed financial model. Nothing in this demo is a quote, warranty, or promise of production.</p><h2>Sample content</h2><p>Partner names, customer stories, project details, and monitoring readings are fictional examples created for the interface. They do not represent actual partnerships or live systems.</p><Link href="/faq" className="text-link">Read common questions <span>↗</span></Link></div></section>;
}
