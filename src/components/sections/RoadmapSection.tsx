'use client';

import { useTranslations } from 'next-intl';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { TimelineStep } from '@/components/ui/TimelineStep';

export function RoadmapSection() {
  const t = useTranslations('roadmap');

  const phases = [
    {
      phase: t('phase1Label'),
      amount: t('phase1Amount'),
      title: t('phase1Title'),
      description: t('phase1Description'),
    },
    {
      phase: t('phase2Label'),
      amount: t('phase2Amount'),
      title: t('phase2Title'),
      description: t('phase2Description'),
    },
    {
      phase: t('phase3Label'),
      amount: t('phase3Amount'),
      title: t('phase3Title'),
      description: t('phase3Description'),
    },
  ];

  return (
    <SectionWrapper id="roadmap">
      <div className="text-center mb-16">
        <Badge variant="gradient">{t('sectionLabel')}</Badge>
        <h2 className="mt-6 text-3xl lg:text-5xl font-bold text-neutral-900">
          {t('title')}
        </h2>
      </div>

      <div className="max-w-2xl mx-auto">
        {phases.map((phase, idx) => (
          <TimelineStep
            key={idx}
            phase={phase.phase}
            amount={phase.amount}
            title={phase.title}
            description={phase.description}
            isActive={idx === 0}
            isLast={idx === phases.length - 1}
            index={idx}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
