import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return <section className="not-found page-shell"><div className="not-found-grid" /><span className="eyebrow">404 / off the grid</span><h1>That page took a different path.</h1><p>We could not find the energy story you were looking for. Let&apos;s get you back to something useful.</p><div className="hero-actions"><Link href="/" className="button button--lime">Return home <ArrowUpRight size={17} /></Link><Link href="/projects" className="button button--ghost">Explore projects <ArrowLeft size={17} /></Link></div></section>;
}
