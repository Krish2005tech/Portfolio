import React from 'react';
import { motion } from 'framer-motion';
import { portfolio } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { headingVariants, bodyVariants, ruleVariants } from '../../lib/motion';

export const About: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const show = isVisible ? 'visible' : 'hidden';

  return (
    <section id='about' ref={ref} className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
      <div className='grid md:grid-cols-2 gap-12'>
        <div>
          <motion.h2
            className='font-mono text-sm text-muted'
            variants={headingVariants}
            initial='hidden'
            animate={show}
          >
            01 — ABOUT
          </motion.h2>
          {/* expanding rule under heading */}
          <motion.div
            className='h-px bg-ink/15 dark:bg-light/15 origin-left mt-3'
            variants={ruleVariants}
            initial='hidden'
            animate={show}
            style={{ width: '6rem' }}
          />
        </div>
        <motion.div className='max-w-xl' variants={bodyVariants} initial='hidden' animate={show}>
          <p className='text-xl md:text-2xl font-display leading-relaxed'>
            {portfolio.about.paragraph}
          </p>
        </motion.div>
      </div>
    </section>
  );
};