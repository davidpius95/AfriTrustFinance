'use client';

import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type AnimatedTextProps = {
  text: string;
  className?: string;
  charClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  staggerAmount?: number;
};

export function AnimatedText({
  text,
  className,
  charClassName,
  as: Tag = 'h2',
  delay = 0,
  staggerAmount = 0.6,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '50px' }
    );

    // Small delay to ensure layout is complete after hydration
    const timer = requestAnimationFrame(() => observer.observe(el));
    return () => {
      cancelAnimationFrame(timer);
      observer.disconnect();
    };
  }, []);

  const words = text.split(' ');
  const totalChars = text.replace(/ /g, '').length;
  const delayPerChar = totalChars > 0 ? staggerAmount / totalChars : 0;

  let charIndex = 0;

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={cn('overflow-hidden', className)}>
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block overflow-hidden">
          {word.split('').map((char) => {
            const currentDelay = delay + charIndex * delayPerChar;
            charIndex++;
            return (
              <span
                key={`${wordIdx}-${charIndex}`}
                className={cn('inline-block transition-transform duration-300 ease-out', charClassName)}
                style={{
                  transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
                  opacity: isVisible ? 1 : 0,
                  transitionDelay: `${currentDelay}s`,
                }}
              >
                {char}
              </span>
            );
          })}
          {wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
