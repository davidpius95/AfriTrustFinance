'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function PartnershipsSection() {
  const t = useTranslations('partnerships');

  return (
    <section
      id="partnerships"
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy-800 to-navy-dark" />
      <div className="absolute inset-0 opacity-5">
        <div
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
          className="w-full h-full"
        />
      </div>

      {/* Decorative blurs */}
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-coral-red/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-sun-yellow/10 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8 lg:px-12 text-center">
        <Badge variant="status">{t('badge')}</Badge>

        <h2 className="mt-8 text-3xl lg:text-5xl font-bold text-white leading-tight">
          {t('title')}
        </h2>

        <p className="mt-6 text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">
          {t('description')}
        </p>

        <div className="mt-10">
          <Button variant="primary" size="lg" href="#contact" showArrow>
            {t('cta')}
          </Button>
        </div>
      </div>
    </section>
  );
}
