import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import { notFound } from 'next/navigation';
import blogs from '@/data/blogs.json';
import Media from '@/components/ui/Media';
import Badge from '@/components/ui/Badge';
import ReadingProgress from '@/components/blog/ReadingProgress';
import ArticleShare from '@/components/blog/ArticleShare';

export function generateStaticParams() { return blogs.map((blog) => ({ slug: blog.slug })); }
export async function generateMetadata({ params }) { const blog = blogs.find((item) => item.slug === params.slug); return { title: blog ? blog.title : 'Journal article', description: blog?.excerpt }; }

export default function BlogDetailPage({ params }) {
  const blog = blogs.find((item) => item.slug === params.slug);
  if (!blog) notFound();
  const related = blogs.filter((item) => item.id !== blog.id && item.category === blog.category).slice(0, 3);
  return <div className="page-shell page-kicker"><ReadingProgress /><Link href="/blog" className="text-link"><ArrowLeft size={15} /> Back to journal</Link><article className="article-layout" style={{ marginTop: 44 }}><aside className="article-sidebar"><h3>In this note</h3><nav>{blog.toc.map((item) => <a href={`#${item.toLowerCase().replaceAll(' ', '-')}`} key={item}>{item}</a>)}</nav></aside><div className="article-main"><Badge tone="lime">{blog.category}</Badge><h1>{blog.title}</h1><div className="article-meta"><span>{blog.author}</span><span><CalendarDays size={13} /> {new Date(blog.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span><span>{blog.readingTime}</span></div><div className="article-cover"><Media src={blog.image} alt={blog.title} priority sizes="(max-width: 900px) 100vw, 720px" /></div><div className="article-copy">{blog.body.map((paragraph, index) => <p id={blog.toc[index] ? blog.toc[index].toLowerCase().replaceAll(' ', '-') : undefined} key={paragraph}>{paragraph}</p>)}</div><div className="article-footer-note"><span className="eyebrow">SolarVista / journal</span><p>This article is fictional editorial content created for the SolarVista portfolio demo.</p></div></div><ArticleShare title={blog.title} /></article>{related.length ? <section className="section section--tight"><div className="feature-row"><div><span className="eyebrow">Keep reading</span><h2 style={{ margin: '15px 0 0' }}>More like this.</h2></div><Link href="/blog" className="text-link">All articles <ArrowUpRight size={15} /></Link></div><div className="blog-grid">{related.map((item) => <Link className="blog-card" href={`/blog/${item.slug}`} key={item.id}><div className="blog-card-image"><Media src={item.image} alt={item.title} sizes="33vw" /></div><div className="blog-card-content"><div className="blog-meta"><span>{item.category}</span><span>{item.readingTime}</span></div><h3>{item.title}</h3><span className="text-link">Read article <ArrowUpRight size={14} /></span></div></Link>)}</div></section> : null}</div>;
}
