import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Constrain content width; use 'prose' for readable text blocks */
  size?: 'default' | 'narrow' | 'wide' | 'full';
}

const sizeClasses: Record<NonNullable<ContainerProps['size']>, string> = {
  default: 'max-w-6xl',
  narrow: 'max-w-2xl',
  wide: 'max-w-7xl',
  full: 'max-w-full',
};

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'default', ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'w-full mx-auto px-4 sm:px-6 lg:px-8',
        sizeClasses[size],
        className
      )}
      {...props}
    />
  )
);
Container.displayName = 'Container';

export { Container };
