'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight, Calendar } from 'lucide-react';

export function NewsSection() {
  const t = useTranslations('news');

  const articles = [
    { key: 'article1', color: 'from-coral-red to-rose-400' },
    { key: 'article2', color: 'from-accent-blue to-blue-400' },
    { key: 'article3', color: 'from-sun-yellow to-amber-400' },
  ];

  return (
    <SectionWrapper id="news">
      <div className="text-center mb-16">
        <Badge variant="gradient">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
          {t('title')}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map(({ key, color }, idx) => (
          <article
            key={key}
            className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-neutral-200 hover:shadow-xl transition-all duration-500"
          >
            {/* Image area with gradient placeholder + business scene */}
            <div className="relative h-48 overflow-hidden">
              {idx === 0 ? (
                <Image
                  src="/images/business-scene.png"
                  alt=""
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${color} opacity-10`} />
              )}
              <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-${idx === 0 ? '30' : '10'}`} />

              {/* Abstract pattern */}
              <div className="absolute inset-0 opacity-10">
                <div
                  style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                    backgroundSize: '20px 20px',
                  }}
                  className="w-full h-full"
                />
              </div>

              {/* Tag */}
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${color}`}>
                  {t(`${key}Tag`)}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-neutral-400 mb-3">
                <Calendar className="w-3 h-3" />
                {t(`${key}Date`)}
              </div>

              <h3 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-coral-red transition-colors duration-300">
                {t(`${key}Title`)}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                {t(`${key}Desc`)}
              </p>

              <span className="inline-flex items-center gap-1 text-sm font-medium text-coral-red group-hover:gap-2 transition-all duration-300 cursor-pointer">
                Read More <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
