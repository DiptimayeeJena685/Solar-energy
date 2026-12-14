'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';

export default function TestimonialsCarousel({ testimonials }) {
  const [active, setActive] = useState(0);
  const item = testimonials[active];
  const move = (direction) => setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  return <div><div className="testimonial-quote"><div className="stars">{Array.from({ length: item.rating }).map((_, index) => <Star key={index} size={14} fill="currentColor" />)}</div><blockquote>{item.quote}</blockquote><div className="testimonial-author"><span className={`avatar avatar--${item.tone}`}>{item.initials}</span><span><strong>{item.name}</strong><span>{item.role}</span></span></div></div><div className="testimonial-controls"><button className="round-control" onClick={() => move(-1)} aria-label="Previous testimonial"><ArrowLeft size={16} /></button><button className="round-control" onClick={() => move(1)} aria-label="Next testimonial"><ArrowRight size={16} /></button><span className="muted" style={{ alignSelf: 'center', marginLeft: 8, fontSize: 11 }}>{String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span></div></div>;
}
