import React from 'react';

/** Soft accent glow behind the hero; the network itself is page-wide (NetworkBackground). */
export const HeroBackground: React.FC = () => (
  <div
    className='absolute inset-0 pointer-events-none'
    aria-hidden='true'
    style={{
      background: 'radial-gradient(ellipse at 75% 35%, rgb(var(--color-accent) / 0.10), transparent 60%)',
    }}
  />
);
