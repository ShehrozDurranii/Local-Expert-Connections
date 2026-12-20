import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Icon-only control. `label` is required: it is the only name screen readers get. */
export const IconButton = React.forwardRef(
  ({ icon: Icon, label, href, className, ...props }, ref) => {
    const Component = href ? Link : 'button';
    const elementProps = href ? { href } : { type: 'button' };

    return (
      <Component
        ref={ref}
        aria-label={label}
        className={cn(
          'inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-md text-text-muted transition-colors hover:bg-slate-100 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          className
        )}
        {...elementProps}
        {...props}
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </Component>
    );
  }
);

IconButton.displayName = 'IconButton';
