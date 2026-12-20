import React, { useId } from 'react';

/**
 * Label, helper text and error shared by every form control.
 * `children` is a function that receives the id and ARIA props to put on the control.
 */
export function FormField({ id, label, error, helperText, required, children }) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const messageId = `${fieldId}-message`;
  const hasMessage = Boolean(error || helperText);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={fieldId} className="text-sm font-medium text-text-primary">
          {label}{' '}
          {required && (
            <span className="text-error" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children({
        id: fieldId,
        'aria-invalid': error ? true : undefined,
        'aria-required': required || undefined,
        'aria-describedby': hasMessage ? messageId : undefined,
      })}
      {hasMessage && (
        <p
          id={messageId}
          className={error ? 'text-xs text-error font-medium' : 'text-xs text-text-muted'}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
}
