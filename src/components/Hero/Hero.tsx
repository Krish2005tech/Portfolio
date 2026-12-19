import React, { useEffect, useState } from 'react';
import { portfolio } from '../../data/portfolio';
import { motion, type Variants } from 'framer-motion';
import { HeroBackground } from './HeroBackground';
import { usePrefersReducedMotion } from '../../utils/prefersReducedMotion';

const heroItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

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
      <div className='relative' style={contentStyle}>
      <motion.div
        className='flex flex-col'
        initial={prefersReducedMotion ? false : 'hidden'}
        animate='visible'
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
      >
        <motion.p variants={heroItem} className='flex items-center gap-2 font-mono text-xs text-muted mb-8'>
          <span className='relative flex h-2 w-2'>
            <span className='absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 motion-safe:animate-ping' />
            <span className='relative inline-flex h-2 w-2 rounded-full bg-green-500' />
          </span>
          Open to SDE roles · CSE @ IIT Jodhpur · ex-Google SWE Intern
        </motion.p>
        <motion.h1 variants={heroItem} className='text-6xl md:text-8xl font-display font-bold leading-none mb-6 text-ink dark:text-light'>
          KRISH
          <br />
          <span className='text-muted'>TECKCHANDANI</span>
        </motion.h1>
        <motion.p variants={heroItem} className='text-2xl md:text-4xl font-display font-medium text-ink dark:text-light mb-8'>
          SOFTWARE ENGINEER
          <br />
          <span className='text-muted'>/ BUILDER</span>
        </motion.p>
        <motion.p variants={heroItem} className='text-lg md:text-xl text-ink dark:text-light max-w-lg mb-12'>
          {portfolio.hero.description}
        </motion.p>
        <motion.div variants={heroItem} className='flex flex-wrap gap-3 font-mono text-sm'>
          <a
            href={portfolio.links.github}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-4 py-2 rounded-md transition-colors bg-accent text-white dark:text-bg hover:opacity-90'
          >
            GITHUB ↗
          </a>
          <a
            href={portfolio.links.resume}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-4 py-2 rounded-md transition-colors border border-ink/20 dark:border-light/20 hover:border-accent hover:text-accent'
          >
            RÉSUMÉ ↗
          </a>
          <a
            href={portfolio.links.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-4 py-2 rounded-md transition-colors border border-ink/20 dark:border-light/20 hover:border-accent hover:text-accent'
          >
            LINKEDIN ↗
          </a>
          <a
            href={portfolio.links.linktree}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-4 py-2 rounded-md transition-colors hover:text-accent'
          >
            LINKTREE ↗
          </a>
        </motion.div>
      </motion.div>
      </div>
    </section>
  );
};