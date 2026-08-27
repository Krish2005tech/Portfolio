import React from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { portfolio } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { headingVariants, ruleVariants } from '../../lib/motion';

interface ProjectRowProps {
  title: string;
  description: string;
  technologies: string[];
  index: number;
  progress: MotionValue<number>;
}

const ProjectRow: React.FC<ProjectRowProps> = ({ title, description, technologies, index, progress }) => {
  // Subtle parallax: each row drifts at a slightly different rate
  const y = useTransform(progress, [0, 1], [Math.pow(-1, index) * 14, Math.pow(-1, index) * -14]);

  return (
    <motion.div
      style={{ y }}
      className='group cursor-pointer'
      data-cursor='project'
    >
      <div className='border-b border-ink/10 dark:border-light/10 pb-8 mb-8 transition-colors duration-300'>
        <div className='flex items-baseline justify-between gap-4 pb-2'>
          <motion.h3
            className='text-4xl md:text-5xl font-display group-hover:text-accent transition-colors duration-300'
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
          >
            {title}
          </motion.h3>
          {/* expanding decorative rule on hover */}
          <motion.div
            className='h-1 bg-accent origin-left'
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '3rem' }}
          />
        </div>
        <motion.p
          className='text-ink/70 dark:text-light/70 max-w-2xl mb-4'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.15 + index * 0.05 }}
        >
          {description}
        </motion.p>
        <motion.div
          className='flex gap-2'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.25 + index * 0.05 }}
        >
          {technologies.map((t) => (
            <span key={t} className='font-mono text-xs px-2 py-1 border border-ink/20 dark:border-light/20 rounded'>
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export const SelectedWork: React.FC = () => {
  const { ref, isVisible } = useScrollReveal();
  const show = isVisible ? 'visible' : 'hidden';
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  return (
    <section id='work' ref={ref} className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
      {/* editorial heading */}
      <div className='mb-14 overflow-hidden'>
        <motion.h2
          className='text-sm font-mono text-muted mb-3'
          variants={headingVariants}
          initial='hidden'
          animate={show}
        >
          02 — SELECTED WORK
        </motion.h2>
        <motion.div
          className='h-px bg-ink/15 dark:bg-light/15 origin-left'
          variants={ruleVariants}
          initial='hidden'
          animate={show}
        />
        <span className='block overflow-hidden mt-8'>
          <motion.span
            className='block text-5xl md:text-7xl font-display text-ink dark:text-light'
            variants={{
              hidden: { y: '100%' },
              visible: { y: '0%', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
            }}
            initial='hidden'
            animate={show}
          >
            SELECTED
          </motion.span>
        </span>
        <span className='block overflow-hidden'>
          <motion.span
            className='block text-5xl md:text-7xl font-display text-ink dark:text-light'
            variants={{
              hidden: { y: '100%' },
              visible: { y: '0%', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 } },
            }}
            initial='hidden'
            animate={show}
          >
            WORK
          </motion.span>
        </span>
      </div>

      <div className='grid gap-8'>
        {portfolio.work.map((work, i) => (
          <ProjectRow
            key={work.title}
            title={work.title}
            description={work.description}
            technologies={work.techologies}
            index={i}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
};