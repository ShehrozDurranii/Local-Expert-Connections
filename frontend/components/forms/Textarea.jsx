import React from 'react';
import { FormField } from '@/components/forms/FormField';
import { controlStyles } from '@/components/forms/controlStyles';
import { cn } from '@/lib/utils';

export const Textarea = React.forwardRef(
  ({ label, error, helperText, required, className, id, rows = 4, ...props }, ref) => (
    <FormField {...{ label, error, helperText, required }} id={id || props.name}>
      {(fieldProps) => (
        <textarea
          ref={ref}
          rows={rows}
          className={cn(controlStyles, className)}
          {...fieldProps}
          {...props}
        />
      )}
    </FormField>
  )
);

Textarea.displayName = 'Textarea';
