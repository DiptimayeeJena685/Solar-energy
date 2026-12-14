import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BarChart3, BatteryCharging, Building2, Factory, Home, ShieldCheck, SunMedium, Zap } from 'lucide-react';
import Media from '@/components/ui/Media';
import SectionIntro from '@/components/ui/SectionIntro';
import { Reveal } from '@/components/ui/Reveal';
import Badge from '@/components/ui/Badge';
import QuoteTrigger from '@/components/ui/QuoteTrigger';
import FAQAccordion from '@/components/ui/FAQAccordion';
import faqs from '@/data/faqs.json';

export const solutionData = {
  residential: {
    label: 'Residential solar',
    title: 'Make your home a little more self-reliant.',
    copy: 'Solar that works with the way your family actually lives — from the first coffee to the last light left on.',
    image: '/images/rooftop.svg',
    icon: Home,
    facts: ['3–15 kW typical system', 'Battery-ready', 'Designed around your roof'],
    benefits: [['Lower monthly bills', 'Use more of your own energy, when it is being made.', SunMedium], ['Ready for the evening', 'Add storage when your resilience goals call for it.', BatteryCharging], ['A calmer home energy view', 'See production, usage, and the next useful action.', BarChart3]],
    options: [['Essential', '4.8 kW', 'For a compact home and daytime loads'], ['Balanced', '8.4 kW', 'For a family home with an EV-ready future'], ['Independent', '12.6 kW + storage', 'For higher self-use and selected backup']],
    project: 'cedar-house',
  },
  commercial: {
    label: 'Commercial solar',
    title: 'Turn your roof into a better operating decision.',
    copy: 'A commercial system should do more than generate energy. It should fit the building, the maintenance plan, and the way your team works.',
    image: '/images/commercial.svg',
    icon: Building2,
    facts: ['30–500 kW typical system', 'Phased delivery', 'Monitoring included'],
    benefits: [['Reduce daytime peaks', 'Put the roof to work while cooling, lighting, and teams are active.', Zap], ['Make performance visible', 'Give facilities teams a clean view of production and demand.', BarChart3], ['Plan around operations', 'Design for access, safety, and the building you already have.', ShieldCheck]],
    options: [['Focused', '72 kW', 'For daytime office and retail loads'], ['Performance', '248 kW', 'For active commercial rooftops'], ['Portfolio', '500 kW+', 'For multi-building programs and phased growth']],
    project: 'harbor-office',
  },
  industrial: {
    label: 'Industrial solar',
    title: 'Generation with uptime and access in mind.',
    copy: 'Large sites need a solar partner who can think in blocks, service paths, operating windows, and long-term performance.',
    image: '/images/industrial.svg',
    icon: Factory,
    facts: ['500 kW–20 MW', 'Bifacial-ready', 'Serviceable by design'],
    benefits: [['Make the roof work harder', 'Use expansive roof or land assets without losing the operating plan.', SunMedium], ['Protect the service path', 'String layouts, access routes, and handover documents stay visible.', ShieldCheck], ['Measure the whole site', 'Connect generation, consumption, and maintenance signals.', BarChart3]],
    options: [['Core', '620 kW', 'For a large warehouse or processing roof'], ['Scale', '1.8 MW', 'For a high-load industrial campus'], ['Program', '5 MW+', 'For multi-site or phased generation goals']],
    project: 'northfield-works',
  },
};

export default function SolutionPage({ type }) {
  const data = solutionData[type];
  const Icon = data.icon;
  return <div className="page-shell solutions-page page-kicker"><div className="detail-hero"><div className="detail-image"><Media src={data.image} alt={`${data.label} solar illustration`} priority sizes="(max-width: 900px) 100vw, 90vw" /></div><div className="detail-hero-content"><Badge tone="lime">{data.label}</Badge><h1>{data.title}</h1><p>{data.copy}</p><div className="detail-facts">{data.facts.map((fact) => <span className="detail-fact" key={fact}>{fact}</span>)}</div></div></div><section className="section section--tight"><SectionIntro eyebrow="The good fit" title="Designed around the way your site already works." copy="Every SolarVista conversation starts with context: the roof, the load, the people, and the decisions that matter after installation." /><div className="benefit-grid">{data.benefits.map(([title, copy, BenefitIcon], index) => <Reveal className="benefit-card" delay={index * .08} key={title}><div className="benefit-icon"><BenefitIcon size={19} /></div><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></section><section className="section section--tight"><div className="split-layout"><div className="copy-block"><SectionIntro eyebrow="A system with a starting point" title="Choose the scale that matches the question." copy="These options are illustrative examples, not packaged quotes. A real system should follow a survey, load review, and clear scope." /><div className="option-list">{data.options.map(([name, size, copy], index) => <div className="option-row" key={name}><span className="process-number">0{index + 1}</span><div><h3>{name} <span>{size}</span></h3><p>{copy}</p></div><ArrowRight size={17} color="var(--muted)" /></div>)}</div></div><div className="media-card"><Media src={type === 'industrial' ? '/images/project-industrial.svg' : data.image} alt={`${data.label} sample installation`} sizes="(max-width: 900px) 100vw, 50vw" /><div className="media-caption"><strong>Good systems stay useful.</strong><span>Clear design, clear handover, clear next step.</span></div></div></div></section><section className="section section--tight"><SectionIntro eyebrow="How it comes together" title="A simple path from first question to first kilowatt-hour." /><div className="step-timeline"><div className="timeline-item"><h3>01 / Listen</h3><p>Understand the building, energy goals, and constraints.</p></div><div className="timeline-item"><h3>02 / Shape</h3><p>Model the roof, load, equipment, and operating plan.</p></div><div className="timeline-item"><h3>03 / Build</h3><p>Install with safety, communication, and clean documentation.</p></div><div className="timeline-item"><h3>04 / Tune</h3><p>Commission the system and make performance legible.</p></div></div></section><section className="section section--tight"><div className="project-details-grid"><div className="project-story"><SectionIntro eyebrow="A related story" title="See the idea in a place." copy="Every project starts with its own constraints. This fictional example shows how the same design principles can meet a specific site." /><Link href={`/projects/${data.project}`} className="text-link">View the project story <ArrowUpRight size={16} /></Link></div><div className="project-side-card"><Icon size={20} color="var(--lime)" /><h3>{data.label} in practice</h3><div className="project-side-stat"><span>Design lens</span><strong>{type === 'residential' ? 'Self-use first' : type === 'commercial' ? 'Operations first' : 'Uptime first'}</strong></div><div className="project-side-stat"><span>Illustrative focus</span><strong>{type === 'residential' ? 'Comfort + resilience' : type === 'commercial' ? 'Daytime demand' : 'Scale + serviceability'}</strong></div></div></div></section><section className="section section--tight"><div className="faq-grid"><div><SectionIntro eyebrow="Still curious?" title="Start with the question you have." copy="These common answers are general guidance. The details of a real site deserve a real conversation." /><QuoteTrigger className="button button--dark">Request a consultation</QuoteTrigger></div><FAQAccordion items={faqs.slice(0, 4)} /></div></section></div>;
}
