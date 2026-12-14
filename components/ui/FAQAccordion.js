'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function FAQAccordion({ items, limit }) {
  const visible = limit ? items.slice(0, limit) : items;
  const [open, setOpen] = useState(0);
  return <div className="faq-list">{visible.map((item, index) => <div className="faq-item" key={item.question}><button className="faq-question" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}><span>{item.question}</span><Plus size={18} /></button>{open === index ? <div className="faq-answer"><p>{item.answer}</p></div> : null}</div>)}</div>;
}
