'use client';

import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { FileText, UserCheck, Settings, TrendingUp } from 'lucide-react';

export function HowItWorksSection() {
  const t = useTranslations('howItWorks');

  const steps = [
    { key: 'step1', icon: FileText, color: 'from-coral-red to-rose-400' },
    { key: 'step2', icon: UserCheck, color: 'from-sun-yellow to-amber-400' },
    { key: 'step3', icon: Settings, color: 'from-accent-blue to-blue-400' },
    { key: 'step4', icon: TrendingUp, color: 'from-emerald-500 to-green-400' },
  ];

  return (
    <SectionWrapper id="how-it-works">
      <div className="text-center mb-16">
        <Badge variant="gradient">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
          {t('title')}
        </h2>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Connection line (desktop) */}
        <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-[2px]">
          <div className="w-full h-full bg-gradient-to-r from-coral-red via-sun-yellow via-accent-blue to-emerald-500 opacity-20" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map(({ key, icon: Icon, color }, idx) => (
            <div key={key} className="relative group text-center">
              {/* Step number */}
              <div className="relative z-10 mx-auto w-20 h-20 rounded-2xl bg-white shadow-lg border border-neutral-100 flex items-center justify-center mb-6 group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                {/* Number badge */}
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-neutral-900 flex items-center justify-center text-white text-xs font-bold">
                  {idx + 1}
                </div>
              </div>

              <h3 className="text-lg font-bold text-neutral-900 mb-2">
                {t(`${key}Title`)}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed max-w-xs mx-auto">
                {t(`${key}Desc`)}
              </p>

              {/* Arrow (between cards on mobile) */}
              {idx < steps.length - 1 && (
                <div className="lg:hidden flex justify-center my-4">
                  <div className="w-[2px] h-8 bg-gradient-to-b from-neutral-300 to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
