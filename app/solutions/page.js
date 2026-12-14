import Link from 'next/link';
import { ArrowUpRight, BatteryCharging, Building2, Factory, Home, Leaf, LineChart } from 'lucide-react';
import SectionIntro from '@/components/ui/SectionIntro';
import Media from '@/components/ui/Media';
import { Reveal } from '@/components/ui/Reveal';
import { solutionData } from '@/components/solutions/SolutionPage';

export const metadata = { title: 'Solar solutions', description: 'Explore SolarVista residential, commercial, and industrial solar solutions.' };

const icons = { residential: Home, commercial: Building2, industrial: Factory };

export default function SolutionsPage() {
  return <div className="page-shell page-kicker"><SectionIntro eyebrow="Solar solutions" title="One sun. Many ways to use it well." copy="Explore systems designed for the roof, load, and ambition of your place. Every option begins with context and ends with a clearer next step." /><section className="section section--tight"><div className="solution-grid">{Object.entries(solutionData).map(([key, data], index) => { const Icon = icons[key]; return <Reveal key={key} delay={index * .08}><Link className="solution-card" href={`/solutions/${key}`}><div className="card-media"><Media src={data.image} alt={`${data.label} solar solution`} sizes="(max-width: 620px) 100vw, 33vw" /></div><div className="card-content"><span className="bento-icon"><Icon size={18} /></span><h3>{data.label}</h3><p>{data.copy}</p><span className="text-link">Explore {key} <ArrowUpRight size={15} /></span></div></Link></Reveal>; })}</div></section><section className="section section--tight"><div className="bento-grid"><div className="bento-card bento-card--dark"><div className="bento-icon"><Leaf size={19} /></div><div><h3>Clean energy should feel like a choice, not a compromise.</h3><p>Start with your priorities. We help shape the system around them.</p></div></div><div className="bento-card bento-card--lime"><div className="bento-icon"><LineChart size={19} /></div><div><h3>Make performance legible.</h3><p>Useful monitoring for real people.</p></div></div><div className="bento-card"><div className="bento-icon"><BatteryCharging size={19} /></div><div><h3>Ready for what changes next.</h3><p>Battery and EV-ready pathways.</p></div></div><div className="bento-card bento-card--image"><Media src="/images/product-monitor.svg" alt="Solar monitoring interface illustration" sizes="40vw" /><div className="bento-icon"><Building2 size={19} /></div><div><h3>One view of the whole system.</h3><p>From roof to grid and back.</p></div></div></div></section></div>;
}
