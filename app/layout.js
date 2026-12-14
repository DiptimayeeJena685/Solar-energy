import './globals.css';
import SiteNav from '@/components/layout/SiteNav';
import SiteFooter from '@/components/layout/SiteFooter';
import SmoothScroll from '@/components/layout/SmoothScroll';
import ScrollOrchestrator from '@/components/layout/ScrollOrchestrator';

export const metadata = {
  metadataBase: new URL('https://solarvista.demo'),
  title: { default: 'SolarVista — Powering a brighter tomorrow', template: '%s — SolarVista' },
  description: 'Intelligent solar energy solutions designed to reduce costs, increase efficiency, and build a sustainable tomorrow.',
  keywords: ['solar energy', 'renewable energy', 'solar solutions', 'energy monitoring', 'battery storage'],
  openGraph: { title: 'SolarVista — Powering a brighter tomorrow', description: 'Thoughtful solar systems for people, places, and the planet.', type: 'website', siteName: 'SolarVista' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="en" data-theme="light"><body><SmoothScroll /><ScrollOrchestrator /><SiteNav /><main>{children}</main><SiteFooter /></body></html>;
}
