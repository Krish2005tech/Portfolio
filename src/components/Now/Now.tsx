import React from 'react';
import { Reveal } from '../Reveal/Reveal';

export const Now: React.FC = () => {
    return (
        <section id='now' className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
            <div className='grid md:grid-cols-2 gap-12'>
                <Reveal as='h2' className='font-mono text-sm text-muted'>06 — NOW</Reveal>
                <Reveal className='max-w-xl' delay={0.1}>
                    <p>Currently focused on building high-performance web applications and exploring distributed systems.</p>
                </Reveal>
            </div>
        </section>
    );
};
