import React from 'react';

export const Now: React.FC = () => {
    return (
        <section id='now' className='py-24 px-6 md:px-12 border-t border-ink/10 dark:border-light/10'>
            <div className='grid md:grid-cols-2 gap-12'>
                <h2 className='font-mono text-sm text-muted'>06 — NOW</h2>
                <div className='max-w-xl'>
                    <p>Currently focused on building high-performance web applications and exploring distributed systems.</p>
                </div>
            </div>
        </section>
    );
};
