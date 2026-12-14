'use client';

import Link from 'next/link';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import projects from '@/data/projects.json';
import Media from '@/components/ui/Media';

export default function ProjectGallery() {
  const categories = ['All', ...new Set(projects.map((project) => project.category))];
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const [lightbox, setLightbox] = useState(null);
  const filtered = useMemo(() => projects.filter((project) => (active === 'All' || project.category === active) && `${project.title} ${project.location} ${project.summary}`.toLowerCase().includes(query.toLowerCase())), [active, query]);
  return <><div className="project-gallery-toolbar"><div className="project-filter-row">{categories.map((category) => <button key={category} className={`filter-pill ${active === category ? 'active' : ''}`} onClick={() => setActive(category)}>{category}</button>)}</div><div className="search-wrap"><Search size={15} /><input className="search-field" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects..." aria-label="Search projects" /></div></div><div className="project-grid">{filtered.map((project) => <article className="project-tile" key={project.id}><button className="project-tile-media" onClick={() => setLightbox(project)} aria-label={`Open ${project.title} image`}><Media src={project.image} alt={`${project.title} solar project`} sizes="(max-width: 620px) 100vw, 60vw" /></button><div className="project-tile-top"><span>{project.category}</span><span>{project.year}</span></div><div className="project-tile-content"><h3>{project.title}</h3><p>{project.location} · {project.capacity} · {project.generation}</p><Link href={`/projects/${project.slug}`} className="text-link" style={{ color: '#fff', marginTop: 13 }}>View project <ArrowUpRight size={15} /></Link></div></article>)}</div>{filtered.length === 0 ? <div className="catalog-empty" style={{ marginTop: 20 }}><h3>No project matches that search.</h3><p>Try a different location, category, or project name.</p></div> : null}{lightbox ? <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setLightbox(null)}><section className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" style={{ padding: 15 }}><button className="modal-close" onClick={() => setLightbox(null)} aria-label="Close image viewer"><X size={20} /></button><div className="gallery-image" style={{ minHeight: 430, borderRadius: 16 }}><Media src={lightbox.image} alt={`${lightbox.title} solar project detail`} sizes="90vw" /></div><div style={{ padding: '18px 10px 5px' }}><span className="eyebrow">{lightbox.category} / {lightbox.location}</span><h2 id="lightbox-title" style={{ fontSize: 30, margin: '10px 0 0' }}>{lightbox.title}</h2></div></section></div> : null}</>;
}
