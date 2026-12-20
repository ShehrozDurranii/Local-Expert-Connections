'use client';

import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/foundation/Button';

export function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ query, city });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-center gap-2 p-2 bg-background-primary rounded-lg border border-border shadow-lg max-w-2xl w-full"
    >
      <div className="flex items-center gap-2 px-3 py-2 w-full flex-1 rounded-sm focus-within:ring-2 focus-within:ring-primary">
        <Search className="w-5 h-5 text-text-muted shrink-0" />
        <input
          type="text"
          aria-label="Search services"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search inspection, verification, or service..."
          className="w-full text-base md:text-sm text-ellipsis bg-transparent text-text-primary focus:outline-none placeholder:text-text-disabled"
        />
      </div>

      <div className="h-px w-full sm:h-6 sm:w-px shrink-0 bg-border" />

      <div className="flex items-center gap-2 px-3 py-2 rounded-sm focus-within:ring-2 focus-within:ring-primary w-full sm:w-48 shrink-0">
        <MapPin className="w-5 h-5 text-text-muted shrink-0" />
        <input
          type="text"
          aria-label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City (e.g. Lahore)"
          className="w-full text-base md:text-sm text-ellipsis bg-transparent text-text-primary focus:outline-none placeholder:text-text-disabled"
        />
      </div>

      <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto shrink-0">
        Search
      </Button>
    </form>
  );
}
