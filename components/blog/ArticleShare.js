'use client';

import { Check, Linkedin, Share2 } from 'lucide-react';
import { useState } from 'react';

export default function ArticleShare({ title }) {
  const [copied, setCopied] = useState(false);
  const share = async () => { if (navigator.share) { await navigator.share({ title, url: window.location.href }).catch(() => {}); } else { await navigator.clipboard?.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1700); } };
  return <div className="article-share"><span>Share</span><button onClick={share} aria-label="Share article">{copied ? <Check size={15} /> : <Share2 size={15} />}</button><button onClick={() => { window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank', 'noopener,noreferrer'); }} aria-label="Share on LinkedIn"><Linkedin size={15} /></button><span className="article-copy-note">{copied ? 'Link copied' : ''}</span></div>;
}
