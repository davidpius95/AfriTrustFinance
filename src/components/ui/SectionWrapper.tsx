'use client';

import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type SectionWrapperProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
};

export function SectionWrapper({ id, children, className, dark = false }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        'py-20 lg:py-32',
        dark ? 'bg-navy-dark text-white' : 'bg-white text-neutral-900',
        className
      )}
    >
      <div
        className={cn(
          'mx-auto max-w-7xl px-5 sm:px-8 lg:px-12',
          'transition-all duration-700 ease-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        )}
      >
        {children}
      </div>
    </section>
  );
}
