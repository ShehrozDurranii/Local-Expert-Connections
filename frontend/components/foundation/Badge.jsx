import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full border text-xs font-semibold',
  {
    variants: {
      tone: {
        neutral: 'bg-slate-100 text-slate-700 border-slate-200',
        slate: 'bg-slate-200 text-slate-700 border-slate-300',
        primary: 'bg-blue-50 text-blue-700 border-blue-200',
        success: 'bg-green-50 text-green-700 border-green-200',
        warning: 'bg-amber-50 text-amber-800 border-amber-200',
        error: 'bg-red-50 text-red-700 border-red-200',
      },
    },
    defaultVariants: { tone: 'neutral' },
  }
);

export function Badge({ tone, className, children }) {
  return <span className={cn(badgeVariants({ tone }), className)}>{children}</span>;
}
