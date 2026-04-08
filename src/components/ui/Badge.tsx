import { cn } from '@/lib/utils';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'gradient' | 'outline' | 'status';
  className?: string;
};

export function Badge({ children, variant = 'gradient', className }: BadgeProps) {
  const variants = {
    gradient:
      'gradient-border rounded-full px-4 py-1.5 text-sm font-medium text-neutral-900 bg-white',
    outline:
      'rounded-full px-4 py-1.5 text-sm font-medium border border-light-blue-border text-neutral-600',
    status:
      'rounded-full px-4 py-1.5 text-sm font-medium bg-sun-yellow/10 text-sun-yellow border border-sun-yellow/20',
  };

  return <span className={cn(variants[variant], className)}>{children}</span>;
}
