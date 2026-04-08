'use client';

import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { Scale, Globe, Zap } from 'lucide-react';

const features = [
  { key: 'ethics', icon: Scale },
  { key: 'expertise', icon: Globe },
  { key: 'innovation', icon: Zap },
] as const;

export function WhyChooseUsSection() {
  const t = useTranslations('whyUs');

  return (
    <SectionWrapper id="why-us">
      <div className="text-center mb-16">
        <Badge variant="gradient">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
          {t('title')}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map(({ key, icon: Icon }, idx) => (
          <div
            key={key}
            className="text-center group"
            style={{ animationDelay: `${idx * 0.15}s` }}
          >
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-3">
              {t(`${key}.title`)}
            </h3>
            <p className="text-neutral-600 leading-relaxed max-w-sm mx-auto">
              {t(`${key}.description`)}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
