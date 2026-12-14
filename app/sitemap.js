import products from '@/data/products.json';
import projects from '@/data/projects.json';
import blogs from '@/data/blogs.json';

export default function sitemap() {
  const base = 'https://solarvista.demo';
  const staticRoutes = ['/', '/about', '/solutions', '/solutions/residential', '/solutions/commercial', '/solutions/industrial', '/products', '/calculator', '/projects', '/dashboard', '/sustainability', '/blog', '/faq', '/contact', '/privacy', '/terms'];
  return [...staticRoutes.map((path) => ({ url: `${base}${path}`, lastModified: new Date('2026-12-01') })), ...products.map((item) => ({ url: `${base}/products/${item.slug}`, lastModified: new Date('2026-11-20') })), ...projects.map((item) => ({ url: `${base}/projects/${item.slug}`, lastModified: new Date(`${item.year}-10-01`) })), ...blogs.map((item) => ({ url: `${base}/blog/${item.slug}`, lastModified: new Date(item.date) }))];
}
