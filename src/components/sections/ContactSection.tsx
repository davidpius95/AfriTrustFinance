'use client';

import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { MapPin, Mail, Phone } from 'lucide-react';

export function ContactSection() {
  const t = useTranslations('contact');

  return (
    <SectionWrapper id="contact" className="bg-neutral-50">
      <div className="text-center mb-16">
        <Badge variant="gradient">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
          {t('title')}
        </h2>
        <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
          {t('description')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Contact Form */}
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('nameLabel')}
            </label>
            <input
              type="text"
              placeholder={t('namePlaceholder')}
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-coral-red focus:ring-1 focus:ring-coral-red/20 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('emailLabel')}
            </label>
            <input
              type="email"
              placeholder={t('emailPlaceholder')}
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-coral-red focus:ring-1 focus:ring-coral-red/20 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('orgLabel')}
            </label>
            <input
              type="text"
              placeholder={t('orgPlaceholder')}
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-coral-red focus:ring-1 focus:ring-coral-red/20 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('messageLabel')}
            </label>
            <textarea
              rows={4}
              placeholder={t('messagePlaceholder')}
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-coral-red focus:ring-1 focus:ring-coral-red/20 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-gradient text-white font-semibold py-4 rounded-xl cursor-pointer"
          >
            {t('submit')}
          </button>
        </form>

        {/* Contact Info */}
        <div className="flex flex-col gap-8">
          {/* Status Card */}
          <div className="bg-white rounded-2xl p-8 card-hover">
            <Badge variant="status">{t('status')}</Badge>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              AfriTrust Finance
            </p>
          </div>

          {/* Info Items */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-neutral-900">{t('location')}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-neutral-900">{t('email')}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-coral-red to-sun-yellow flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-neutral-900">{t('phone')}</p>
              </div>
            </div>
          </div>

          {/* CEMAC Map Placeholder */}
          <div className="bg-navy-dark rounded-2xl p-6 flex items-center justify-center min-h-[200px]">
            <div className="text-center">
              <Globe className="w-12 h-12 text-coral-red/40 mx-auto mb-3" />
              <p className="text-white/40 text-sm font-medium">CEMAC Zone</p>
              <p className="text-white/20 text-xs mt-1">
                Cameroun &bull; Tchad &bull; RCA &bull; Congo &bull; Gabon &bull; Guin&eacute;e &Eacute;quatoriale
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function Globe({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
