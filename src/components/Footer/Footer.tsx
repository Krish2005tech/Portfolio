import React from 'react';
import { portfolio } from '../../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className='py-12 px-6 md:px-12 border-t border-ink/10 dark:border-light/10 text-sm font-mono'>
      <div className='flex flex-col md:flex-row gap-4 justify-between md:items-center'>
        <p>KRISH TECKCHANDANI © {new Date().getFullYear()}</p>
        <p className='text-muted text-xs'>
          Built with React · Tailwind · Framer Motion · Canvas · Lenis
        </p>
        {/* <div className='flex gap-6'>
          <a href={portfolio.links.github} target='_blank' rel='noopener noreferrer' className='hover:text-accent'>
            Source ↗
          </a>
          <a href={portfolio.links.resume} target='_blank' rel='noopener noreferrer' className='hover:text-accent'>
            Resume ↗
          </a>
        </div> */}
      </div>
    </footer>
  );
};
