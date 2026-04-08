'use client';

import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { Shield, Building2, BookOpen, Scale, Award, Heart } from 'lucide-react';

export function TrustSection() {
  const t = useTranslations('trust');

  const trustItems = [
    { key: 'cobac', icon: Building2 },
    { key: 'beac', icon: Scale },
    { key: 'sharia', icon: BookOpen },
    { key: 'aml', icon: Shield },
    { key: 'iso', icon: Award },
    { key: 'ethical', icon: Heart },
  ] as const;

  return (
    <SectionWrapper id="trust" dark>
      <div className="text-center mb-16">
        <Badge variant="status">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-white">
          {t('title')}
        </h2>
        <p className="mt-4 text-lg text-white/60 max-w-2xl mx-auto">
          {t('description')}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trustItems.map(({ key, icon: Icon }, idx) => (
          <div
            key={key}
            className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 lg:p-8 hover:border-coral-red/30 hover:bg-white/10 transition-all duration-500"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Icon className="w-6 h-6 text-white" />
            </div>

            <h3 className="text-lg font-bold text-white mb-2">
              {t(key)}
            </h3>
            <p className="text-sm text-white/50 leading-relaxed">
              {t(`${key}Desc`)}
            </p>

            {/* Subtle glow on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-coral-red/5 to-sun-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
