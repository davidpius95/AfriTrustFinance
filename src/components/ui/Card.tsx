import { cn } from '@/lib/utils';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
};

export function Card({ children, className, accent = false }: CardProps) {
  return (
    <div
      className={cn(
        'card-hover rounded-2xl bg-white p-6 lg:p-8',
        accent && 'overflow-hidden',
        className
      )}
    >
      {accent && (
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-coral-red to-sun-yellow" />
      )}
      {children}
    </div>
  );
}
