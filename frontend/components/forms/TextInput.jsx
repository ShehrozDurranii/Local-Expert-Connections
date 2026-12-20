import React from 'react';
import { FormField } from '@/components/forms/FormField';
import { controlStyles } from '@/components/forms/controlStyles';
import { cn } from '@/lib/utils';

export const TextInput = React.forwardRef(
  ({ label, error, helperText, required, className, id, type = 'text', ...props }, ref) => (
    <FormField {...{ label, error, helperText, required }} id={id || props.name}>
      {(fieldProps) => (
        <input
          ref={ref}
          type={type}
          className={cn(controlStyles, 'h-10', className)}
          {...fieldProps}
          {...props}
        />
      )}
    </FormField>
  )
);

TextInput.displayName = 'TextInput';
