'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ClipboardList,
  Handshake,
  Bell,
  UserRound,
  Settings,
  LogOut,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ConfirmationDialog } from '@/components/feedback/ConfirmationDialog';
import { IconButton } from '@/components/foundation/IconButton';
import { authService } from '@/services/auth.service';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Requests', href: '/requests', icon: ClipboardList },
  { label: 'Offers', href: '/offers', icon: Handshake },
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'Profile', href: '/profile', icon: UserRound },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-50 w-64 bg-background-sidebar border-r border-border flex flex-col justify-between overflow-y-auto transition-all duration-200 lg:translate-x-0 lg:visible',
          isOpen ? 'translate-x-0' : '-translate-x-full invisible'
        )}
      >
        <div>
          {/* Header */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-border">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 font-bold text-lg text-primary whitespace-nowrap"
            >
              <ShieldCheck className="w-6 h-6 shrink-0 text-primary" />
              <span>Expert-Connect</span>
            </Link>
            <IconButton icon={X} label="Close menu" onClick={onClose} className="-mr-2 lg:hidden" />
          </div>

          {/* Navigation Links */}
          <nav aria-label="Buyer portal" className="p-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-white font-semibold'
                      : 'text-text-secondary hover:bg-slate-200/60 hover:text-text-primary'
                  )}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout Footer */}
        <div className="p-4 border-t border-border">
          <ConfirmationDialog
            title="Log out?"
            description="You will need to sign in again to see your requests and offers."
            confirmLabel="Logout"
            cancelLabel="Stay Signed In"
            onConfirm={handleLogout}
            trigger={
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-error hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Logout</span>
              </button>
            }
          />
        </div>
      </aside>
    </>
  );
}
