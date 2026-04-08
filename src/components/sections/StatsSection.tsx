'use client';

import { useTranslations } from 'next-intl';
import { useRef, useEffect, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Globe, Target, Briefcase, Users } from 'lucide-react';

function AnimatedCounter({ target, suffix = '', prefix = '' }: { target: string; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  const numericValue = parseInt(target.replace(/[^0-9]/g, ''));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = numericValue / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              setCount(numericValue);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericValue, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
}

export function StatsSection() {
  const t = useTranslations('stats');

  const stats = [
    {
      value: t('countries'),
      label: t('countriesLabel'),
      desc: t('countriesDesc'),
      icon: Globe,
      suffix: '',
      prefix: '',
    },
    {
      value: '250',
      label: t('targetLabel'),
      desc: t('targetDesc'),
      icon: Target,
      suffix: 'M',
      prefix: '$',
    },
    {
      value: t('products'),
      label: t('productsLabel'),
      desc: t('productsDesc'),
      icon: Briefcase,
      suffix: '',
      prefix: '',
    },
    {
      value: '60',
      label: t('populationLabel'),
      desc: t('populationDesc'),
      icon: Users,
      suffix: 'M+',
      prefix: '',
    },
  ];

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50 to-white" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.3) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <Badge variant="gradient">{t('sectionLabel')}</Badge>
          <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
            {t('title')}
          </h2>
          <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl p-6 lg:p-8 border border-neutral-100 hover:border-coral-red/20 transition-all duration-500 hover:shadow-xl hover:shadow-coral-red/5 hover:-translate-y-1"
              >
                {/* Decorative gradient line at top */}
                <div className="absolute top-0 inset-x-0 h-1 rounded-t-2xl bg-gradient-to-r from-coral-red to-sun-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-coral-red/10 to-sun-yellow/10 flex items-center justify-center mb-4 group-hover:from-coral-red/20 group-hover:to-sun-yellow/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-coral-red" />
                </div>

                <div className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-1">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                  />
                </div>

                <p className="font-semibold text-neutral-800 mb-2">{stat.label}</p>
                <p className="text-sm text-neutral-500 leading-relaxed">{stat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
