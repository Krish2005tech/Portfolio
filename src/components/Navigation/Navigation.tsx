import React, { useState, useEffect } from 'react';

export const Navigation: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const baseClasses = 'fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out border-b border-ink/10 dark:border-light/10 backdrop-blur-md bg-paper/80 dark:bg-bg/80';
  const visibilityClasses = isVisible ? 'translate-y-0 opacity-100 py-4' : '-translate-y-full opacity-0 py-0';

  return (
    <nav className={baseClasses + ' ' + visibilityClasses}>
      <div className='container mx-auto px-6 md:px-12 flex justify-between items-center'>
        <a href='#hero' className='font-display font-medium text-lg'>KT / KRISH</a>
        
        <div className='hidden md:flex items-center gap-8 font-mono text-sm'>
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className='hover:text-muted transition-colors'>
              {item.label.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};
