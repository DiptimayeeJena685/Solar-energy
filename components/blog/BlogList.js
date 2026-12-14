'use client';

import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import blogs from '@/data/blogs.json';
import Media from '@/components/ui/Media';
import Badge from '@/components/ui/Badge';

export default function BlogList() {
  const categories = ['All', ...new Set(blogs.map((blog) => blog.category))];
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => blogs.filter((blog) => (active === 'All' || blog.category === active) && `${blog.title} ${blog.excerpt} ${blog.category}`.toLowerCase().includes(query.toLowerCase())), [active, query]);
  const featured = blogs[0];
  return <><div className="blog-layout"><Link href={`/blog/${featured.slug}`} className="featured-blog"><div className="blog-card-image"><Media src={featured.image} alt={featured.title} sizes="(max-width: 900px) 100vw, 70vw" /></div><div className="blog-card-content"><Badge tone="lime">Featured / {featured.category}</Badge><h2>{featured.title}</h2><p>{featured.excerpt}</p><div className="blog-meta"><span>{featured.author}</span><span>{featured.readingTime}</span></div></div></Link><div className="blog-side-list">{blogs.slice(1, 4).map((blog) => <Link href={`/blog/${blog.slug}`} className="blog-side-card" key={blog.id}><div className="blog-card-image"><Media src={blog.image} alt={blog.title} sizes="120px" /></div><div><div className="blog-meta"><span>{blog.category}</span></div><h3>{blog.title}</h3><p>{blog.readingTime}</p></div></Link>)}</div></div><div className="blog-filter-row"><div className="blog-filter">{categories.map((category) => <button className={`filter-pill ${active === category ? 'active' : ''}`} key={category} onClick={() => setActive(category)}>{category}</button>)}</div><div className="search-wrap"><Search size={14} /><input className="blog-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the journal" aria-label="Search the journal" /></div></div><div className="blog-grid">{filtered.map((blog) => <Link href={`/blog/${blog.slug}`} className="blog-card" key={blog.id}><div className="blog-card-image"><Media src={blog.image} alt={blog.title} sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw" /></div><div className="blog-card-content"><div className="blog-meta"><span>{blog.category}</span><span>{blog.readingTime}</span></div><h3>{blog.title}</h3><p>{blog.excerpt}</p><span className="text-link">Read article <ArrowUpRight size={14} /></span></div></Link>)}</div>{filtered.length === 0 ? <div className="catalog-empty"><h3>No article matches that search.</h3><p>Try another phrase or category.</p></div> : null}</>;
}
