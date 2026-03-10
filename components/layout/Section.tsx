import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Alternate background for visual rhythm */
  variant?: 'default' | 'muted' | 'primary';
}

const variantClasses: Record<NonNullable<SectionProps['variant']>, string> = {
  default: 'bg-background',
  muted: 'bg-card/50',
  primary: 'bg-primary/10',
};

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <section
      ref={ref}
      className={cn(
        'py-14 sm:py-20 lg:py-28 border-b border-border/50',
        variantClasses[variant],
        className
      )}
      {...props}
    />
  )
);
Section.displayName = 'Section';

export { Section };
