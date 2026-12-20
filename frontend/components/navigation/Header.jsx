'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Bell } from 'lucide-react';
import { Avatar } from '@/components/foundation/Avatar';
import { IconButton } from '@/components/foundation/IconButton';

export function Header({ onOpenSidebar, buyerName = 'Buyer' }) {
  // Top-level section of the current page, e.g. /requests/create -> requests
  const section = usePathname().split('/')[1];

  return (
    <header className="sticky top-0 z-30 h-16 bg-background-primary/95 backdrop-blur border-b border-border px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <IconButton icon={Menu} label="Open menu" onClick={onOpenSidebar} className="lg:hidden" />
        <div>
          <div className="text-xs text-text-muted hidden sm:block">
            Buyer Portal &gt;{' '}
            <span className="text-text-primary font-medium capitalize">{section}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <IconButton
          icon={Bell}
          label="Notifications"
          href="/notifications"
          className="rounded-full"
        />

        <Link
          href="/profile"
          aria-label={`Profile: ${buyerName}`}
          className="flex items-center gap-2 group"
        >
          <Avatar name={buyerName} />
          <span className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors hidden md:block">
            {buyerName}
          </span>
        </Link>
      </div>
    </header>
  );
}
