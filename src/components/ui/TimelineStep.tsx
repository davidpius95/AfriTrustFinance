'use client';

import { cn } from '@/lib/utils';

type TimelineStepProps = {
  phase: string;
  amount: string;
  title: string;
  description: string;
  isActive?: boolean;
  isLast?: boolean;
  index: number;
};

export function TimelineStep({
  phase,
  amount,
  title,
  description,
  isActive = false,
  isLast = false,
  index,
}: TimelineStepProps) {
  return (
    <div className="relative flex gap-6 lg:gap-8">
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            'w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold z-10 transition-all duration-500',
            isActive
              ? 'bg-gradient-to-r from-coral-red to-sun-yellow text-white shadow-lg shadow-coral-red/30'
              : 'bg-neutral-100 text-neutral-600 border-2 border-neutral-200'
          )}
          style={{ transitionDelay: `${index * 0.2}s` }}
        >
          {index + 1}
        </div>
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gradient-to-b from-coral-red/30 to-sun-yellow/30 min-h-[60px]" />
        )}
      </div>

      {/* Content */}
      <div className="pb-12 lg:pb-16">
        <span className="text-xs font-semibold uppercase tracking-wider text-coral-red">
          {phase}
        </span>
        <div className="mt-1 flex items-baseline gap-3">
          <span className="text-3xl lg:text-4xl font-bold gradient-text">{amount}</span>
        </div>
        <h3 className="mt-2 text-xl font-semibold text-neutral-900">{title}</h3>
        <p className="mt-2 text-neutral-600 max-w-md leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
