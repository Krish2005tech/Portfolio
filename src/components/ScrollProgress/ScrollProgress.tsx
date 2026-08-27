import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../utils/prefersReducedMotion';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollY < 8) {
        setVisible(false);
        return;
      }
      setVisible(true);
      const p = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      setProgress(p);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className='fixed top-0 left-0 right-0 z-[60] pointer-events-none'
      style={{ transition: 'opacity 0.3s', opacity: visible ? 1 : 0 }}
    >
      <div
        className='h-[2px] bg-accent origin-left'
        style={{
          transform: prefersReducedMotion ? undefined : `scaleX(${progress})`,
          width: prefersReducedMotion ? `${progress * 100}%` : '100%',
          transition: 'transform 0.12s linear',
        }}
      />
    </div>
  );
};