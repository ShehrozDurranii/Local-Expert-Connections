import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/foundation/Button';

export function ErrorAlert({ message, onRetry = () => window.location.reload() }) {
  return (
    <div
      role="alert"
      className="p-4 rounded-md bg-red-50 border border-red-200 text-error text-sm flex items-center justify-between gap-4"
    >
      <div className="flex items-center gap-2">
        <AlertCircle className="w-5 h-5 shrink-0" />
        <span>{message}</span>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
