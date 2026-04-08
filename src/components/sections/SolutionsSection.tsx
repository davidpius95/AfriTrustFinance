'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import { Store, Key, Handshake, Smartphone } from 'lucide-react';

const productKeys = ['murabaha', 'ijara', 'musharaka', 'microfinance'] as const;

const productIcons = {
  murabaha: Store,
  ijara: Key,
  musharaka: Handshake,
  microfinance: Smartphone,
};

export function SolutionsSection() {
  const t = useTranslations('solutions');
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SectionWrapper id="solutions" className="bg-neutral-50">
      <div className="text-center mb-16">
        <Badge variant="gradient">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
          {t('title')}
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {productKeys.map((key, idx) => (
          <button
            key={key}
            onClick={() => setActiveTab(idx)}
            className={cn(
              'px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer',
              activeTab === idx
                ? 'btn-gradient text-white shadow-lg'
                : 'bg-white text-neutral-600 border border-neutral-200 hover:border-coral-red/30'
            )}
          >
            {t(`${key}.name`)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="max-w-3xl mx-auto">
        {productKeys.map((key, idx) => {
          const Icon = productIcons[key];
          return (
            <div
              key={key}
              className={cn(
                'transition-all duration-500',
                activeTab === idx
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4 hidden'
              )}
            >
              <div className="bg-white rounded-3xl p-8 lg:p-12 card-hover">
                <div className="flex flex-col lg:flex-row items-start gap-8">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center shrink-0">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900">
                      {t(`${key}.name`)}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-coral-red uppercase tracking-wider">
                      {t(`${key}.subtitle`)}
                    </p>
                    <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
                      {t(`${key}.description`)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* All products grid (mobile alternative) */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:hidden">
        {productKeys.map((key) => {
          const Icon = productIcons[key];
          return (
            <div key={key} className="bg-white rounded-2xl p-6 card-hover">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-neutral-900">{t(`${key}.name`)}</h4>
              <p className="mt-1 text-xs text-coral-red font-medium uppercase">
                {t(`${key}.subtitle`)}
              </p>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {t(`${key}.description`)}
              </p>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
