import React from 'react';
import { motion } from 'framer-motion';
import { portfolio } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { headingVariants, ruleVariants } from '../../lib/motion';

export const Experience: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const show = isVisible ? 'visible' : 'hidden';

  return (
    <section id='experience' ref={ref} className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
      <div className='grid md:grid-cols-2 gap-12'>
        <div>
          <motion.h2
            className='font-mono text-sm text-muted'
            variants={headingVariants}
            initial='hidden'
            animate={show}
          >
            03 — EXPERIENCE
          </motion.h2>
          <motion.div
            className='h-px bg-ink/15 dark:bg-light/15 origin-left mt-3'
            variants={ruleVariants}
            initial='hidden'
            animate={show}
            style={{ width: '6rem' }}
          />
        </div>
        <div className='flex flex-col gap-12'>
          {portfolio.experience.map((exp, i) => (
            <div key={i} className='relative pl-6 sm:pl-8'>
              {/* Timeline rule that grows downward */}
              <motion.div
                className='absolute left-0 top-1 bottom-1 w-px bg-ink/15 dark:bg-light/15'
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { scaleY: 0 },
                  visible: {
                    scaleY: 1,
                    originY: 0,
                    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
                  },
                }}
              />
              {/* Node dot on the timeline */}
              <motion.span
                className='absolute left-0 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-accent'
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 0.25 }}
              />
              <div>
                <motion.h3
                  className='text-3xl font-display mb-2 text-ink dark:text-light'
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                >
                  {exp.company}
                </motion.h3>
                <motion.p
                  className='font-mono text-sm text-muted mb-4'
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.4 }}
                >
                  {exp.role} ∙ {exp.duration}
                </motion.p>
                <motion.ul
                  className='list-disc list-inside space-y-2 text-ink/80 dark:text-light/80'
                  initial='hidden'
                  whileInView='visible'
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.45 } },
                  }}
                >
                  {exp.bullets.map((b, j) => (
                    <motion.li
                      key={j}
                      className='text-ink/80 dark:text-light/80'
                      variants={{
                        hidden: { opacity: 0, y: 8 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                    >
                      {b}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};