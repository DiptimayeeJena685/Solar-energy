import Link from 'next/link';
import { ArrowUpRight, Check, CircleHelp } from 'lucide-react';
import SectionIntro from '@/components/ui/SectionIntro';
import SolarCalculator from '@/components/calculator/SolarCalculator';

export const metadata = { title: 'Solar savings calculator', description: 'Explore an illustrative solar system size, savings, and payback estimate.' };

export default function CalculatorPage() {
  return <div className="page-shell page-kicker"><SectionIntro eyebrow="Solar savings calculator" title="A first model for a brighter roof." copy="Use the sliders to explore how a few key inputs shape a system. Save a scenario locally when you want to return to it." /><SolarCalculator /><section className="section section--tight"><div className="benefit-grid"><div className="benefit-card"><div className="benefit-icon"><Check size={19} /></div><h3>Transparent assumptions</h3><p>The model shows efficiency, cost, and carbon assumptions so the result has context.</p></div><div className="benefit-card"><div className="benefit-icon"><CircleHelp size={19} /></div><h3>Not a guaranteed quote</h3><p>Real design requires a survey, load profile, approvals, equipment, and a project-specific scope.</p></div><div className="benefit-card"><div className="benefit-icon"><ArrowUpRight size={19} /></div><h3>Ready to go deeper?</h3><p><Link href="/contact" className="text-link">Share your brief <span>↗</span></Link></p></div></div></section></div>;
}
