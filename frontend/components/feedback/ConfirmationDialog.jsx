'use client';

import React, { useState } from 'react';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import { Button } from '@/components/foundation/Button';

// Adapted from shadcn/ui Alert Dialog, using this project's tokens and Button.
/**
 * `trigger` is the element that opens the dialog. The dialog stays open, with a loading
 * button, until `onConfirm` settles. `onConfirm` must handle its own errors.
 */
export function ConfirmationDialog({
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  onConfirm,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleConfirm = async () => {
    setIsPending(true);
    try {
      await onConfirm();
    } finally {
      setIsPending(false);
      setIsOpen(false);
    }
  };

  return (
    <AlertDialog.Root open={isOpen} onOpenChange={(open) => !isPending && setIsOpen(open)}>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-slate-900/50 transition-opacity duration-150 starting:opacity-0" />
        <AlertDialog.Content className="fixed top-1/2 left-1/2 z-50 w-full max-w-[calc(100%-2rem)] sm:max-w-md -translate-x-1/2 -translate-y-1/2 p-6 rounded-xl border border-border bg-background-primary shadow-lg transition-opacity duration-150 starting:opacity-0 focus:outline-none">
          <AlertDialog.Title className="text-lg font-semibold text-text-primary">
            {title}
          </AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-sm text-text-secondary">
            {description}
          </AlertDialog.Description>
          <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <AlertDialog.Cancel asChild>
              <Button variant="outline" disabled={isPending}>
                {cancelLabel}
              </Button>
            </AlertDialog.Cancel>
            <Button variant="danger" onClick={handleConfirm} isLoading={isPending}>
              {confirmLabel}
            </Button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
