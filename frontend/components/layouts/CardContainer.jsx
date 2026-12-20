import React from 'react';
import { cn } from '@/lib/utils';

export function CardContainer({ className, children }) {
  return (
    <div
      className={cn(
        'p-6 rounded-lg border border-border bg-background-primary shadow-xs',
        className
      )}
    >
      {children}
    </div>
  );
}
