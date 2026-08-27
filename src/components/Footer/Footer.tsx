import React from 'react';
import { portfolio } from '../../data/portfolio';

export const Footer: React.FC = () => {
    return (
        <footer className='py-12 px-6 md:px-12 border-t border-ink/10 dark:border-light/10 text-sm font-mono'>
            <div className='flex justify-between items-center'>
                <p>KRISH TECKCHANDANI. © 2026</p>
                <a href={portfolio.links.resume} className='hover:underline'>Resume ↗</a>
            </div>
        </footer>
    );
};
