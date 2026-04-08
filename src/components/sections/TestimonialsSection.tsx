'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export function TestimonialsSection() {
  const t = useTranslations('testimonials');
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    { quoteKey: 'quote1', authorKey: 'author1', roleKey: 'role1', initials: 'AB' },
    { quoteKey: 'quote2', authorKey: 'author2', roleKey: 'role2', initials: 'MN' },
    { quoteKey: 'quote3', authorKey: 'author3', roleKey: 'role3', initials: 'IM' },
  ];

  const goTo = (idx: number) => {
    setCurrentIndex((idx + testimonials.length) % testimonials.length);
  };

  return (
    <SectionWrapper id="testimonials" className="bg-neutral-50">
      <div className="text-center mb-16">
        <Badge variant="gradient">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
          {t('title')}
        </h2>
      </div>

      {/* Testimonial Card */}
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-white rounded-3xl p-8 lg:p-12 shadow-lg shadow-neutral-200/50 border border-neutral-100">
          {/* Quote icon */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center mb-8">
            <Quote className="w-7 h-7 text-white" />
          </div>

          {/* Quote text */}
          <blockquote className="text-xl lg:text-2xl font-medium text-neutral-800 leading-relaxed italic min-h-[120px] transition-all duration-500">
            &ldquo;{t(testimonials[currentIndex].quoteKey)}&rdquo;
          </blockquote>

          {/* Author */}
          <div className="mt-8 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center text-white font-bold text-lg">
              {testimonials[currentIndex].initials}
            </div>
            <div>
              <p className="font-bold text-neutral-900">
                {t(testimonials[currentIndex].authorKey)}
              </p>
              <p className="text-sm text-coral-red font-medium">
                {t(testimonials[currentIndex].roleKey)}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-5 lg:-left-6">
            <button
              onClick={() => goTo(currentIndex - 1)}
              className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white shadow-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-coral-red hover:border-coral-red/30 transition-all duration-300 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-5 lg:-right-6">
            <button
              onClick={() => goTo(currentIndex + 1)}
              className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white shadow-lg border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-coral-red hover:border-coral-red/30 transition-all duration-300 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? 'w-8 bg-gradient-to-r from-coral-red to-sun-yellow'
                  : 'w-2 bg-neutral-300 hover:bg-neutral-400'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
