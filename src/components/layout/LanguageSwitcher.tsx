'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { locales, type Locale } from '@/i18n/config';

const localeLabels: Record<Locale, string> = {
  fr: 'FR',
  en: 'EN',
  ar: 'AR',
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: Locale) {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  }

  return (
    <div className={cn('flex items-center gap-1 rounded-full bg-white/10 p-1', className)}>
      {locales.map((loc) => (
        <button
          key={loc}
          onClick={() => switchLocale(loc)}
          className={cn(
            'px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer',
            locale === loc
              ? 'bg-gradient-to-r from-coral-red to-sun-yellow text-white'
              : 'text-white/70 hover:text-white hover:bg-white/10'
          )}
        >
          {localeLabels[loc]}
        </button>
      ))}
    </div>
  );
}
