'use client';

import { useEffect } from 'react';
export default function ScrollOrchestrator() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;
    let context;
    let disposed = false;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, scrollTriggerModule]) => {
      if (disposed) return;
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger || scrollTriggerModule.default;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.utils.toArray('.bento-card').forEach((card, index) => {
          gsap.fromTo(card, { y: 22, opacity: .78 }, { y: 0, opacity: 1, duration: .75, delay: index * .04, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%', once: true } });
        });
      });
    });
    return () => { disposed = true; context?.revert(); };
  }, []);
  return null;
}
