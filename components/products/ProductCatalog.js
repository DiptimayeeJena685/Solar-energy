'use client';

import Link from 'next/link';
import { ArrowUpRight, BarChart3, Grid2X2, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import products from '@/data/products.json';
import Media from '@/components/ui/Media';
import Badge from '@/components/ui/Badge';
import { readStorage, writeStorage } from '@/utils/storage';

export default function ProductCatalog() {
  const categories = ['All', ...new Set(products.map((product) => product.category))];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(500000);
  const [minPower, setMinPower] = useState(0);
  const [minEfficiency, setMinEfficiency] = useState(0);
  const [sort, setSort] = useState('featured');
  const [view, setView] = useState('grid');
  const [compare, setCompare] = useState([]);
  const [viewedIds, setViewedIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    setCompare(readStorage('solarvista-compare', []));
    setViewedIds(readStorage('solarvista-viewed', []));
  }, []);

  const filtered = useMemo(() => {
    const result = products.filter((product) => {
      const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
      return (!query || haystack.includes(query.toLowerCase())) && (category === 'All' || product.category === category) && product.price <= maxPrice && product.power >= minPower && product.efficiency >= minEfficiency;
    });
    return result.sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : sort === 'efficiency' ? b.efficiency - a.efficiency : b.power - a.power);
  }, [category, maxPrice, minPower, minEfficiency, query, sort]);

  const toggleCompare = (id) => {
    setCompare((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current;
      writeStorage('solarvista-compare', next);
      return next;
    });
  };
  const markViewed = (id) => {
    const current = readStorage('solarvista-viewed', []);
    const next = [id, ...current.filter((item) => item !== id)].slice(0, 4);
    writeStorage('solarvista-viewed', next);
    setViewedIds(next);
  };
  const compared = compare.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const viewed = viewedIds.map((id) => products.find((product) => product.id === id)).filter(Boolean);

  return <>
    <div className="catalog-toolbar"><div className="search-wrap"><Search size={15} /><input className="search-field" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search panels, storage, monitoring..." aria-label="Search products" /></div><select className="filter-select" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">{categories.map((item) => <option key={item}>{item}</option>)}</select><select className="filter-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="efficiency">Efficiency</option><option value="power">Power rating</option></select><button className="filter-select" onClick={() => { setMaxPrice(500000); setMinPower(0); setMinEfficiency(0); setQuery(''); setCategory('All'); }}><SlidersHorizontal size={14} /> Reset</button><div className="view-toggle"><button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Grid view"><Grid2X2 size={15} /></button><button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="List view"><List size={15} /></button></div></div>
    <div className="catalog-filters"><label className="calculator-label"><span>Max illustrative price</span><em>₹ {maxPrice.toLocaleString('en-IN')}</em><input className="range-input" type="range" min="10000" max="500000" step="5000" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} /></label><label className="calculator-label"><span>Minimum power rating</span><em>{minPower === 0 ? 'Any' : `${minPower.toLocaleString('en-IN')} W`}</em><input className="range-input" type="range" min="0" max="50000" step="500" value={minPower} onChange={(e) => setMinPower(Number(e.target.value))} /></label><label className="calculator-label"><span>Minimum efficiency</span><em>{minEfficiency === 0 ? 'Any' : `${minEfficiency}%`}</em><input className="range-input" type="range" min="0" max="99" step=".5" value={minEfficiency} onChange={(e) => setMinEfficiency(Number(e.target.value))} /></label></div>
    <div className="catalog-meta"><p><strong>{filtered.length}</strong> sample products · prices are illustrative</p><span className="muted" style={{ fontSize: 10 }}>Compare up to 3</span></div>
    {filtered.length ? <div className={`catalog-grid ${view === 'list' ? 'catalog-grid--list' : ''}`}>{filtered.map((product, index) => <article className="product-card" key={product.id}><div className="product-image"><Media src={product.image} alt={`${product.name} product illustration`} sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw" /></div><div className="product-info"><Badge tone={index % 3 === 1 ? 'gold' : index % 3 === 2 ? 'soft' : 'lime'}>{product.category}</Badge><h3>{product.name}</h3><p>{product.description}</p><div className="product-meta"><span>{product.power ? `${product.power >= 1000 ? `${product.power / 1000} kW` : `${product.power} W`}` : 'Smart control'}</span><strong>{product.efficiency}% eff.</strong></div><div className="product-actions"><Link href={`/products/${product.slug}`} className="text-link" onClick={() => markViewed(product.id)}>View details <ArrowUpRight size={14} /></Link><button className={`compare-button ${compare.includes(product.id) ? 'active' : ''}`} onClick={() => toggleCompare(product.id)}>{compare.includes(product.id) ? 'Added' : 'Compare'}</button></div></div></article>)}</div> : <div className="catalog-empty"><BarChart3 size={25} color="var(--lime)" /><h3>No product matches that view.</h3><p>Try loosening a filter or searching for a broader category.</p></div>}
    {viewed.length ? <section className="recently-viewed"><div className="feature-row"><div><span className="eyebrow">On this device</span><h3>Recently viewed.</h3></div></div><div className="recently-viewed-grid">{viewed.map((product) => <Link href={`/products/${product.slug}`} className="recent-product" key={product.id}><span>{product.category}</span><strong>{product.name}</strong><ArrowUpRight size={14} /></Link>)}</div></section> : null}
    {compare.length ? <div className="compare-drawer"><strong>Compare / {compare.length} of 3</strong><div className="compare-items">{compared.map((product) => <span className="compare-item" key={product.id}><span>{product.name}</span><button onClick={() => toggleCompare(product.id)} aria-label={`Remove ${product.name}`}><X size={13} /></button></span>)}</div><button className="button button--lime button--compact" onClick={() => setCompareOpen(true)} disabled={compare.length < 2}>Open comparison <ArrowUpRight size={14} /></button></div> : null}
    {compareOpen ? <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setCompareOpen(false)}><section className="quote-modal compare-modal-table" role="dialog" aria-modal="true" aria-labelledby="compare-title"><button className="modal-close" onClick={() => setCompareOpen(false)} aria-label="Close comparison"><X size={20} /></button><span className="eyebrow">Side by side</span><h2 id="compare-title" style={{ margin: '16px 0 0', fontSize: 42 }}>Compare the shortlist.</h2><p>Sample specifications help you see the shape of a decision. Final selection needs a site-specific design.</p><table className="compare-table"><thead><tr><th>Specification</th>{compared.map((product) => <th key={product.id}>{product.name}</th>)}</tr></thead><tbody>{[['Category', (product) => product.category], ['Illustrative price', (product) => `₹ ${product.price.toLocaleString('en-IN')}`], ['Power rating', (product) => product.power ? `${product.power.toLocaleString('en-IN')} W` : 'Smart control'], ['Efficiency', (product) => `${product.efficiency}%`], ['Warranty', (product) => product.warranty]].map(([label, getter]) => <tr key={label}><td>{label}</td>{compared.map((product) => <td key={product.id}>{getter(product)}</td>)}</tr>)}</tbody></table><div className="modal-actions"><span className="muted" style={{ fontSize: 10 }}>Illustrative product data only.</span><button className="button button--dark" onClick={() => setCompareOpen(false)}>Close comparison</button></div></section></div> : null}
  </>;
}
