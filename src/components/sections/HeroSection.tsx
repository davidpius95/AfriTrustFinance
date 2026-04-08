'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { TrustMetric } from '@/components/ui/TrustMetric';
import { MapPin, Target, Briefcase, Shield } from 'lucide-react';

export function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-navy-dark/80" />
        {/* Bottom gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/60 to-navy-dark/40" />
      </div>

      {/* Animated decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-20 w-96 h-96 rounded-full bg-coral-red/8 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 -left-20 w-96 h-96 rounded-full bg-sun-yellow/8 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-accent-blue/5 blur-3xl animate-float" />

        {/* Geometric rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 animate-spin-very-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/3 animate-spin-very-slow" style={{ animationDirection: 'reverse', animationDuration: '90s' }} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 border border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-sun-yellow animate-pulse" />
            <span className="text-xs font-medium text-white/70">{t('title')}</span>
          </div>

          {/* Headlines */}
          <AnimatedText
            text={t('headline')}
            as="h1"
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight"
            delay={0.1}
          />
          <AnimatedText
            text={t('subheadline')}
            as="h1"
            className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mt-2"
            charClassName="gradient-text"
            delay={0.5}
          />

          {/* Description */}
          <p className="mt-8 text-lg lg:text-xl text-white/60 max-w-2xl leading-relaxed">
            {t('description')}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button variant="primary" size="lg" href="#solutions" showArrow>
              {t('cta')}
            </Button>
            <Button variant="secondary" size="lg" href="#partnerships">
              {t('ctaSecondary')}
            </Button>
          </div>
        </div>

        {/* Trust Metrics Strip */}
        <div className="mt-20 pt-10 border-t border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <TrustMetric
              label={t('metricZone')}
              icon={<MapPin className="w-5 h-5" />}
            />
            <TrustMetric
              label={t('metricVision')}
              value="$250M"
              icon={<Target className="w-5 h-5" />}
            />
            <TrustMetric
              label={t('metricProducts')}
              value="4"
              icon={<Briefcase className="w-5 h-5" />}
            />
            <TrustMetric
              label={t('metricEthical')}
              icon={<Shield className="w-5 h-5" />}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/40 rounded-full animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
}
