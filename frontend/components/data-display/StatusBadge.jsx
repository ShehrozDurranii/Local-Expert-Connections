import React from 'react';
import { Badge } from '@/components/foundation/Badge';
import { STATUS_TONES } from '@/constants/status';

/** Shows a backend status. Statuses the style guide does not list stay neutral. */
export function StatusBadge({ status }) {
  if (!status) return null;

  const value = status.toLowerCase();
  const label = value.charAt(0).toUpperCase() + value.slice(1).replaceAll('_', ' ');

  return <Badge tone={STATUS_TONES[value]}>{label}</Badge>;
}
