import type { ReactNode } from 'react';

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export function BentoGrid({ children, className = 'gap-4' }: BentoGridProps) {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 ${className}`}>
      {children}
    </div>
  );
}

interface BentoGridItemProps {
  children: ReactNode;
  className?: string;
  compact?: boolean;
}

export function BentoGridItem({
  children,
  className = '',
  compact = false,
}: BentoGridItemProps) {
  return (
    <div
      className={`group/bento relative overflow-hidden rounded-xl border border-white/10 bg-[#101210] transition-colors hover:border-[#e09b4b]/45 ${
        compact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}
