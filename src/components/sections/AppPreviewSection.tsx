'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Badge } from '@/components/ui/Badge';
import { Smartphone, ArrowRight, Wifi, QrCode, PiggyBank, Zap } from 'lucide-react';

export function AppPreviewSection() {
  const t = useTranslations('appPreview');

  const features = [
    { key: 'feature1', icon: Wifi },
    { key: 'feature2', icon: Zap },
    { key: 'feature3', icon: PiggyBank },
    { key: 'feature4', icon: QrCode },
  ];

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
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
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-coral-red/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-sun-yellow/10 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <Badge variant="status">{t('sectionLabel')}</Badge>
            <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-white leading-tight">
              {t('title')}
            </h2>
            <p className="mt-6 text-lg text-white/60 leading-relaxed">
              {t('description')}
            </p>

            {/* Features grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map(({ key, icon: Icon }) => (
                <div key={key} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-coral-red" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">
                      {t(key)}
                    </h4>
                    <p className="text-sm text-white/40 mt-1 leading-relaxed">
                      {t(`${key}Desc`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sun-yellow/10 border border-sun-yellow/20 text-sun-yellow text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-sun-yellow animate-pulse" />
                {t('comingSoon')}
              </span>
              <button className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors group cursor-pointer">
                {t('notify')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-[280px] lg:w-[340px]">
              {/* Glow behind phone */}
              <div className="absolute inset-0 scale-110 bg-gradient-to-r from-coral-red/20 to-sun-yellow/20 rounded-[3rem] blur-3xl" />

              {/* Phone image */}
              <div className="relative">
                <Image
                  src="/images/app-mockup.png"
                  alt="AfriTrust Banking App"
                  width={340}
                  height={680}
                  className="relative z-10 drop-shadow-2xl"
                  priority
                />
              </div>

              {/* Floating badges around phone */}
              <div className="absolute -left-8 top-1/4 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-medium z-20 animate-float">
                <Smartphone className="w-4 h-4 inline mr-1 text-coral-red" /> Mobile First
              </div>
              <div className="absolute -right-4 bottom-1/3 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-medium z-20 animate-float-delayed">
                🔒 Bank-Grade Security
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
