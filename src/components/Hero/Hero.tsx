import React, { useEffect, useState } from 'react';
import { portfolio } from '../../data/portfolio';
import { HeroBackground } from './HeroBackground';
import { usePrefersReducedMotion } from '../../utils/prefersReducedMotion';

export const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Parallax + fade as user scrolls into the page
  const progress = Math.min(scrollY / 500, 1);
  const contentStyle = prefersReducedMotion
    ? {}
    : {
        transform: `translateY(${progress * -60}px) scale(${1 - progress * 0.02})`,
        opacity: 1 - progress * 0.35,
        transition: 'transform 0.2s ease-out, opacity 0.2s ease-out',
      };

  return (
    <section
      id='hero'
      className='min-h-screen flex flex-col justify-center items-start pt-32 pb-20 px-6 md:px-12 relative overflow-hidden'
    >
      <HeroBackground />
      <div
        className='absolute inset-0 pointer-events-none dark:opacity-[0.6] opacity-[0.5]'
        style={{
          backgroundImage:
            'linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />
      <div className='flex flex-col relative' style={contentStyle}>
        <h1 className='text-6xl md:text-8xl font-display font-bold leading-none mb-6 text-ink dark:text-light'>
          KRISH
          <br />
          <span className='text-muted'>TECKCHANDANI</span>
        </h1>
        <p className='text-2xl md:text-4xl font-display font-medium text-ink dark:text-light mb-8'>
          SOFTWARE ENGINEER
          <br />
          <span className='text-muted'>/ BUILDER</span>
        </p>
        <p className='text-lg md:text-xl text-ink dark:text-light max-w-lg mb-12'>
          {portfolio.hero.description}
        </p>
        <div className='flex gap-6 font-mono text-sm'>
          <a
            href={portfolio.links.github}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-accent transition-colors'
          >
            GITHUB ↗
          </a>
          <a
            href={portfolio.links.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-accent transition-colors'
          >
            LINKEDIN ↗
          </a>
          <a
            href={portfolio.links.linktree}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-accent transition-colors'
          >
            LINKTREE ↗
          </a>
        </div>
      </div>
    </section>
  );
};