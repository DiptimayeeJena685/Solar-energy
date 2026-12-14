'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import QuoteModal from './QuoteModal';

const solutions = [
  { href: '/solutions/residential', label: 'Residential solar', note: 'For homes and families' },
  { href: '/solutions/commercial', label: 'Commercial solar', note: 'For ambitious workplaces' },
  { href: '/solutions/industrial', label: 'Industrial solar', note: 'For high-performance sites' },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const saved = window.localStorage.getItem('solarvista-theme');
    const isDark = saved === 'dark';
    setDark(isDark);
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    const openQuote = () => setQuoteOpen(true);
    window.addEventListener('solarvista:open-quote', openQuote);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('solarvista:open-quote', openQuote);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    window.localStorage.setItem('solarvista-theme', next ? 'dark' : 'light');
  };

  const isActive = (href) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''} ${mobileOpen ? 'site-header--open' : ''}`}>
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="SolarVista home"><span className="brand-mark"><span /></span><span className="brand-copy"><strong>Solar<span>Vista</span></strong><small>Powering a brighter tomorrow.</small></span></Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link className={isActive('/') ? 'active' : ''} href="/">Home</Link>
            <Link className={isActive('/about') ? 'active' : ''} href="/about">About</Link>
            <div className="nav-dropdown" onMouseEnter={() => setSolutionsOpen(true)} onMouseLeave={() => setSolutionsOpen(false)}>
              <button className={isActive('/solutions') ? 'active' : ''} onClick={() => setSolutionsOpen((current) => !current)} aria-expanded={solutionsOpen}>Solutions <ChevronDown size={14} className={solutionsOpen ? 'rotate' : ''} /></button>
              {solutionsOpen ? <div className="dropdown-panel">{solutions.map((item) => <Link href={item.href} key={item.href}><span className="dropdown-icon"><Sparkles size={16} /></span><span><strong>{item.label}</strong><small>{item.note}</small></span><ArrowUpRight size={15} /></Link>)}</div> : null}
            </div>
            <Link className={isActive('/products') ? 'active' : ''} href="/products">Products</Link>
            <Link className={isActive('/projects') ? 'active' : ''} href="/projects">Projects</Link>
            <Link className={isActive('/sustainability') ? 'active' : ''} href="/sustainability">Sustainability</Link>
            <Link className={isActive('/blog') ? 'active' : ''} href="/blog">Journal</Link>
          </nav>
          <div className="header-actions"><button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button><button className="button button--lime button--compact header-quote" onClick={() => setQuoteOpen(true)}>Get a quote <ArrowUpRight size={16} /></button><button className="menu-toggle" onClick={() => setMobileOpen((current) => !current)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>{mobileOpen ? <X /> : <Menu />}</button></div>
        </div>
        {mobileOpen ? <div className="mobile-nav"><Link href="/">Home</Link><Link href="/about">About us</Link><button onClick={() => setSolutionsOpen((current) => !current)}>Solutions <ChevronDown size={15} /></button>{solutionsOpen ? <div className="mobile-solutions">{solutions.map((item) => <Link key={item.href} href={item.href}>{item.label}<ArrowUpRight size={14} /></Link>)}</div> : null}<Link href="/products">Products</Link><Link href="/projects">Projects</Link><Link href="/sustainability">Sustainability</Link><Link href="/blog">Journal</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link><button className="button button--lime mobile-quote" onClick={() => setQuoteOpen(true)}>Get a free quote <ArrowUpRight size={16} /></button></div> : null}
      </header>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
