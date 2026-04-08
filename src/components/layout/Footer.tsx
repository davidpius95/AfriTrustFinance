'use client';

import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white">
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <span className="text-2xl font-bold">
              Afri<span className="gradient-text">Trust</span>
            </span>
            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-sm">
              {t('description')}
            </p>

            {/* Newsletter signup */}
            <div className="mt-8">
              <p className="text-sm font-semibold text-white/80 mb-2">{t('newsletter')}</p>
              <p className="text-xs text-white/40 mb-3">{t('newsletterDesc')}</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder={t('newsletterPlaceholder')}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-coral-red/50 focus:ring-1 focus:ring-coral-red/20 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl btn-gradient text-white text-sm font-medium shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  {t('subscribe')}
                  <ArrowRight className="w-3 h-3" />
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-3">
              {[
                { key: 'about' as const, href: '#founder' },
                { key: 'roadmap' as const, href: '#roadmap' },
                { key: 'solutions' as const, href: '#solutions' },
                { key: 'partnerships' as const, href: '#partnerships' },
                { key: 'contact' as const, href: '#contact' },
              ].map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-coral-red transition-colors duration-200"
                  >
                    {nav(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t('about')}
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-white/60 hover:text-coral-red transition-colors duration-200">{t('legal')}</a>
              </li>
              <li>
                <a href="#" className="text-sm text-white/60 hover:text-coral-red transition-colors duration-200">{t('privacy')}</a>
              </li>
              <li>
                <a href="#" className="text-sm text-white/60 hover:text-coral-red transition-colors duration-200">{t('terms')}</a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t('followUs')}
            </h4>
            <div className="flex gap-3">
              {/* LinkedIn */}
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-coral-red hover:bg-coral-red/10 transition-all duration-200">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-coral-red hover:bg-coral-red/10 transition-all duration-200">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              {/* X (Twitter) */}
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-coral-red hover:bg-coral-red/10 transition-all duration-200">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              {/* Facebook */}
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-coral-red hover:bg-coral-red/10 transition-all duration-200">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Regulatory disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-white/30 leading-relaxed max-w-4xl">
            {t('regulatoryText')}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {year} AfriTrust Finance. {t('rights')}
          </p>
          <p className="text-xs text-sun-yellow/60 font-medium">
            Cameroun — Zone CEMAC
          </p>
        </div>
      </div>
    </footer>
  );
}
