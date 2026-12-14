import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import SectionIntro from '@/components/ui/SectionIntro';
import ProjectGallery from '@/components/projects/ProjectGallery';

export const metadata = { title: 'Solar projects', description: 'Explore fictional SolarVista project stories across homes, workplaces, industrial sites, and community spaces.' };

export default function ProjectsPage() {
  return <div className="page-shell page-kicker"><SectionIntro eyebrow="Selected work" title="Places with a little more sunlight in them." copy="A visual portfolio of fictional projects, each built around a different energy question. Filter, search, and open a story." /><div className="project-gallery-intro"><div className="project-gallery-note"><Sparkles size={16} color="var(--lime)" /><span>All imagery is original SVG artwork made for this demo.</span></div><Link href="/contact" className="text-link">Start a project conversation <ArrowUpRight size={15} /></Link></div><section className="section section--tight"><ProjectGallery /></section></div>;
}
