'use client';

import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type TrustMetricProps = {
  label: string;
  value?: string;
  icon?: React.ReactNode;
  className?: string;
};

export function TrustMetric({ label, value, icon, className }: TrustMetricProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center gap-2 transition-all duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        className
      )}
    >
      {icon && <div className="text-sun-yellow">{icon}</div>}
      {value && (
        <span className="text-2xl lg:text-3xl font-bold gradient-text">{value}</span>
      )}
      <span className="text-sm text-white/70 text-center">{label}</span>
    </div>
  );
}
