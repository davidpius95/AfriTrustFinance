'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { Quote } from 'lucide-react';

export function FounderSection() {
  const t = useTranslations('founder');

  return (
    <SectionWrapper id="founder" className="bg-neutral-50">
      <Badge variant="gradient">{t('sectionLabel')}</Badge>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Founder Photo */}
        <div className="relative group">
          {/* Decorative background accent — sits behind the card */}
          <div
            className="absolute -bottom-5 -right-5 w-full h-full rounded-3xl opacity-15 -z-10"
            style={{
              background: 'linear-gradient(135deg, #FF4E5E 0%, #FFB600 100%)',
            }}
          />

          {/* Main image card */}
          <div className="aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl">
            {/* Actual CEO image */}
            <Image
              src="/images/CEO.jpeg"
              alt={t('name')}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              priority
            />

            {/* Subtle gradient overlay — bottom area for text legibility */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(26,26,46,0.85) 0%, rgba(26,26,46,0.45) 30%, transparent 55%)',
              }}
            />

            {/* Name & role overlay at the bottom */}
            <div className="absolute bottom-0 inset-x-0 p-8 text-center">
              <p className="text-white font-semibold text-lg tracking-wide drop-shadow-lg">
                {t('name')}
              </p>
              <p className="text-white/70 text-sm mt-1 font-medium tracking-wider uppercase">
                {t('role')}
              </p>
            </div>

            {/* Decorative corner accents */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-white/20 rounded-tl-xl pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-white/20 rounded-br-xl pointer-events-none" />
          </div>

          {/* Small gradient pill accent */}
          <div
            className="absolute -top-3 -left-3 w-16 h-16 rounded-2xl -z-10 opacity-20 blur-sm"
            style={{
              background: 'linear-gradient(135deg, #2F52D2 0%, #FF4E5E 100%)',
            }}
          />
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

