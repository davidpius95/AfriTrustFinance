'use client';

import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { Quote } from 'lucide-react';

export function FounderSection() {
  const t = useTranslations('founder');

  return (
    <SectionWrapper id="founder" className="bg-neutral-50">
      <Badge variant="gradient">{t('sectionLabel')}</Badge>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Photo Placeholder */}
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-navy-dark to-navy-800 overflow-hidden relative">
            {/* Decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 to-transparent" />
            <div className="absolute bottom-8 inset-x-8 text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center text-white text-3xl font-bold mb-4">
                CH
              </div>
              <p className="text-white font-semibold text-lg">{t('name')}</p>
              <p className="text-white/60 text-sm">{t('role')}</p>
            </div>
            {/* Abstract pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
              <div className="w-full h-full border-2 border-white rounded-full" />
            </div>
            <div className="absolute top-12 right-12 w-20 h-20 opacity-10">
              <div className="w-full h-full border-2 border-white rounded-full" />
            </div>
          </div>
          {/* Gradient accent */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-coral-red to-sun-yellow rounded-2xl -z-10 opacity-20" />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 leading-tight">
            {t('title')}
          </h2>

          <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
            {t('description')}
          </p>

          {/* Quote */}
          <div className="mt-8 relative ps-6 border-s-2 border-coral-red">
            <Quote className="absolute -top-2 -start-3 w-6 h-6 text-coral-red bg-neutral-50 rounded" />
            <blockquote className="text-xl lg:text-2xl font-medium text-neutral-800 italic leading-relaxed">
              {t('quote')}
            </blockquote>
          </div>

          <div className="mt-8">
            <p className="font-bold text-neutral-900">{t('name')}</p>
            <p className="text-sm text-coral-red font-medium">{t('role')}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
