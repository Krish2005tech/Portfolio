import { useEffect } from 'react';
import Lenis from 'lenis';
import { usePrefersReducedMotion } from '../utils/prefersReducedMotion';

/** Smooth scrolling; disabled for reduced-motion users. Handles #anchor links. */
export const useLenis = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const lenis = new Lenis({ anchors: { offset: -96 }, lerp: 0.1 });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);
};
