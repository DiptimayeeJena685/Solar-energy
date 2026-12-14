'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import Media from '@/components/ui/Media';

export default function ProjectShowcase({ projects }) {
  const categories = ['All', ...new Set(projects.map((project) => project.category))];
  const [active, setActive] = useState('All');
  const visible = projects.filter((project) => active === 'All' || project.category === active).slice(0, 4);
  return <div><div className="project-filter-row">{categories.map((category) => <button key={category} className={`filter-pill ${active === category ? 'active' : ''}`} onClick={() => setActive(category)}>{category}</button>)}</div><div className="project-grid">{visible.map((project) => <Link className="project-tile" href={`/projects/${project.slug}`} key={project.id}><div className="project-tile-media"><Media src={project.image} alt={`${project.title} solar project`} sizes="(max-width: 620px) 100vw, 60vw" /></div><div className="project-tile-top"><span>{project.category}</span><span>{project.capacity}</span></div><div className="project-tile-content"><h3>{project.title}</h3><p>{project.location} · {project.generation}</p><span className="text-link" style={{ color: '#fff', marginTop: 13 }}>View project <ArrowUpRight size={15} /></span></div></Link>)}</div></div>;
}
