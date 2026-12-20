import React from 'react';
import { Search } from 'lucide-react';
import { TextInput } from '@/components/forms/TextInput';

/** `label` names the field for screen readers; the search icon is the visible cue. */
export function SearchInput({ label, ...props }) {
  return (
    <div className="relative w-full">
      <Search
        aria-hidden="true"
        className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
      />
      <TextInput type="search" aria-label={label} className="pl-9" {...props} />
    </div>
  );
}
