import React from 'react';
import { portfolio } from '../../data/portfolio';

export const Leadership: React.FC = () => {
    return (
        <section id='leadership' className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
            <div className='grid md:grid-cols-2 gap-12'>
                <h2 className='font-mono text-sm text-muted'>05 — LEADERSHIP + ACHIEVEMENTS</h2>
                <div className='flex flex-col gap-12'>
                    <div>
                        {portfolio.leadership.map((item, i) => (
                            <div key={i} className='mb-6'>
                                <h3 className='font-bold'>{item.title}</h3>
                                <p className='text-muted'>{item.org} ∙ {item.duration}</p>
                            </div>
                        ))}
                    </div>
                    <div>
                        <ul className='list-disc list-inside space-y-2 text-ink/80 dark:text-light/80'>
                            {portfolio.achievements.map((a, i) => <li key={i}>{a}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
