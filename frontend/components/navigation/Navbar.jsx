import React from 'react';
import Link from 'next/link';
import { buttonVariants } from '@/components/foundation/Button';
import { ShieldCheck } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background-primary/95 backdrop-blur supports-[backdrop-filter]:bg-background-primary/60">
      <div className="max-w-container mx-auto flex h-16 items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-1.5 sm:gap-2 font-bold text-sm tracking-tight min-[390px]:text-base min-[390px]:tracking-normal sm:text-xl text-primary whitespace-nowrap"
        >
          <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-primary" />
          <span>
            <span className="max-[359px]:hidden">Local </span>Expert-Connect
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary"
        >
          <Link href="#categories" className="hover:text-primary transition-colors">
            Categories
          </Link>
          <Link href="#how-it-works" className="hover:text-primary transition-colors">
            How It Works
          </Link>
          <Link href="#benefits" className="hover:text-primary transition-colors">
            Benefits
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link href="/login" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Login
          </Link>
          <Link href="/register" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
