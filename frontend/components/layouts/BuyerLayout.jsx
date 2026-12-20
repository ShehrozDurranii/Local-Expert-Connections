'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/navigation/Sidebar';
import { Header } from '@/components/navigation/Header';
import { authService } from '@/services/auth.service';

const noSubscription = () => () => {};

export function BuyerLayout({ children, buyerName = 'Buyer' }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // The token lives in localStorage, so the server render always counts as signed out.
  const isSignedIn = useSyncExternalStore(
    noSubscription,
    () => authService.isAuthenticated(),
    () => false
  );

  useEffect(() => {
    if (!authService.isAuthenticated()) router.replace('/login');
  }, [router]);

  if (!isSignedIn) return null;

  return (
    <div className="min-h-screen bg-background-secondary flex">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Header buyerName={buyerName} onOpenSidebar={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
