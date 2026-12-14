'use client';

import { useEffect } from 'react';
export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;
    let lenis;
    let frame;
    let disposed = false;
    import('lenis').then((module) => {
      if (disposed) return;
      const Lenis = module.default;
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false });
      const raf = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });
    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
