import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  overline?: string;
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  overline,
  title,
  description,
  className,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 sm:mb-14 lg:mb-16',
        align === 'center' && 'text-center mx-auto max-w-2xl',
        align === 'left' && 'max-w-2xl',
        className
      )}
    >
      {overline && (
        <p
          className={cn(
            'text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3',
            align === 'center' && 'sm:text-sm'
          )}
        >
          {overline}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
