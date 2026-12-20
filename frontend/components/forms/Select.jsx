import React from 'react';
import { FormField } from '@/components/forms/FormField';
import { controlStyles } from '@/components/forms/controlStyles';
import { cn } from '@/lib/utils';

export const Select = React.forwardRef(
  (
    { label, error, helperText, required, className, id, options = [], children, ...props },
    ref
  ) => (
    <FormField {...{ label, error, helperText, required }} id={id || props.name}>
      {(fieldProps) => (
        <select
          ref={ref}
          className={cn(controlStyles, 'h-10', className)}
          {...fieldProps}
          {...props}
        >
          {children ||
            options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
        </select>
      )}
    </FormField>
  )
);

Select.displayName = 'Select';
