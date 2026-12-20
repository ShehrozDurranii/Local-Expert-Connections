'use client';

import React from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from '@/lib/utils';

// Adapted from shadcn/ui Switch, using this project's tokens.
export function ToggleSwitch({ label, className, ...props }) {
  return (
    <label
      className={cn(
        'flex items-center gap-2 text-xs font-semibold text-text-secondary',
        props.disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <SwitchPrimitive.Root
        className="inline-flex items-center w-9 h-5 shrink-0 rounded-full p-0.5 cursor-[inherit] transition-colors data-[state=checked]:bg-primary data-[state=unchecked]:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50"
        {...props}
      >
        <SwitchPrimitive.Thumb className="block w-4 h-4 rounded-full bg-background-primary transition-transform data-[state=checked]:translate-x-4" />
      </SwitchPrimitive.Root>
      {label}
    </label>
  );
}
