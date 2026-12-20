import React from 'react';
import { cn } from '@/lib/utils';

const SIZES = {
  md: 'w-10 h-10 text-sm',
  lg: 'w-24 h-24 text-2xl',
};

const getInitials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

/** Decorative: always shown next to the person's name. */
export function Avatar({ name, size = 'md', className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-full bg-primary text-white font-bold flex items-center justify-center shrink-0',
        SIZES[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
