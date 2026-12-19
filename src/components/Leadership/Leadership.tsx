import React from 'react';
import { portfolio } from '../../data/portfolio';
import { Reveal } from '../Reveal/Reveal';

export const Leadership: React.FC = () => {
    return (
        <section id='leadership' className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
            <div className='grid md:grid-cols-2 gap-12'>
                <Reveal as='h2' className='font-mono text-sm text-muted'>05 — LEADERSHIP + ACHIEVEMENTS</Reveal>
                <div className='flex flex-col gap-12'>
                    <div>
                        {portfolio.leadership.map((item, i) => (
                            <Reveal key={i} className='mb-6' delay={i * 0.08}>
                                <h3 className='font-bold'>{item.title}</h3>
                                <p className='text-muted'>{item.org} ∙ {item.duration}</p>
                            </Reveal>
                        ))}
                    </div>
                    <ul className='list-disc list-inside space-y-2 text-ink/80 dark:text-light/80'>
                        {portfolio.achievements.map((a, i) => (
                            <Reveal as='li' key={i} delay={i * 0.06}>{a}</Reveal>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};
