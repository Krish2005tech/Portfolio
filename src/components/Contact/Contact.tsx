import React from 'react';
import { motion } from 'framer-motion';
import { portfolio } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { headingVariants, ruleVariants, displayLine } from '../../lib/motion';

export const Contact: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const show = isVisible ? 'visible' : 'hidden';

  return (
    <section id='contact' ref={ref} className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
      <div className='grid md:grid-cols-2 gap-12'>
        <div>
          <motion.h2
            className='font-mono text-sm text-muted'
            variants={headingVariants}
            initial='hidden'
            animate={show}
          >
            07 — CONTACT
          </motion.h2>
          <motion.div
            className='h-px bg-ink/15 dark:bg-light/15 origin-left mt-3'
            variants={ruleVariants}
            initial='hidden'
            animate={show}
            style={{ width: '6rem' }}
          />
        </div>
        <div className='max-w-xl'>
          <h3 className='text-4xl md:text-5xl font-display mb-12 text-ink dark:text-light'>
            <span className='block overflow-hidden'>
              <motion.span className='block' variants={displayLine} initial='hidden' animate={show}>
                HAVE SOMETHING
              </motion.span>
            </span>
            <span className='block overflow-hidden'>
              <motion.span className='block' variants={displayLine} initial='hidden' animate={show}>
                INTERESTING
              </motion.span>
            </span>
            <span className='block overflow-hidden'>
              <motion.span className='block' variants={displayLine} initial='hidden' animate={show}>
                IN MIND?
              </motion.span>
            </span>
          </h3>
          <motion.a
            href={'mailto:' + portfolio.email}
            className='text-xl hover:text-accent transition-colors mb-8 block cursor-pointer'
            initial={{ opacity: 0, y: 10 }}
            animate={show ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            {portfolio.email} ↗
          </motion.a>
          <motion.div
            className='flex gap-6 font-mono text-sm'
            initial={{ opacity: 0 }}
            animate={show ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <a href={portfolio.links.github} className='hover:text-accent transition-colors'>GITHUB ↗</a>
            <a href={portfolio.links.linkedin} className='hover:text-accent transition-colors'>LINKEDIN ↗</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};