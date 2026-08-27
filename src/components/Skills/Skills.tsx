import React from 'react';
import { motion } from 'framer-motion';
import { portfolio } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { headingVariants, ruleVariants } from '../../lib/motion';

export const Skills: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const show = isVisible ? 'visible' : 'hidden';

  return (
    <section id='skills' ref={ref} className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
      <div className='grid md:grid-cols-2 gap-12'>
        <div>
          <motion.h2
            className='font-mono text-sm text-muted'
            variants={headingVariants}
            initial='hidden'
            animate={show}
          >
            04 — TOOLBOX
          </motion.h2>
          <motion.div
            className='h-px bg-ink/15 dark:bg-light/15 origin-left mt-3'
            variants={ruleVariants}
            initial='hidden'
            animate={show}
            style={{ width: '6rem' }}
          />
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-8'>
          {Object.entries(portfolio.skills).map(([category, items], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: catIdx * 0.08 }}
            >
              <h3 className='font-mono text-xs text-muted mb-3 uppercase'>{category}</h3>
              <ul className='text-sm space-y-1'>
                {items.map((item) => (
                  <li key={item} className='text-ink dark:text-light'>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};