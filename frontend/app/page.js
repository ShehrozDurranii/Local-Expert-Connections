import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layouts/PublicLayout';
import { SearchBar } from '@/components/forms/SearchBar';
import { CategoryCard } from '@/components/marketplace/CategoryCard';
import { buttonVariants } from '@/components/foundation/Button';
import {
  Car,
  Home,
  Laptop,
  FileCheck,
  Wrench,
  ShieldCheck,
  LayoutGrid,
  MapPin,
  Wallet,
  ArrowRight,
} from 'lucide-react';

// Same categories a buyer can pick on the Create Request page.
const CATEGORIES = [
  {
    icon: Car,
    title: 'Vehicle Inspection',
    description: 'Pre-purchase checks for cars and bikes.',
  },
  {
    icon: Home,
    title: 'Property Viewing',
    description: 'House or apartment viewing with a condition report.',
  },
  {
    icon: Laptop,
    title: 'Electronics Inspection',
    description: 'Inspection of laptops, phones, and gadgets before you buy.',
  },
  {
    icon: FileCheck,
    title: 'Document Collection',
    description: 'Pickup of legal or official documents.',
  },
  {
    icon: Wrench,
    title: 'Custom Request',
    description: 'Any local task the other categories do not cover.',
  },
];

// Every number here must be true of the app. Update the city count with the Create Request page.
const FACTS = [
  {
    icon: LayoutGrid,
    colorClass: 'bg-blue-50 text-primary',
    value: CATEGORIES.length,
    label: 'Service Categories',
  },
  {
    icon: MapPin,
    colorClass: 'bg-green-50 text-success',
    value: 6,
    label: 'Cities to Choose From',
  },
  {
    icon: Wallet,
    colorClass: 'bg-amber-50 text-warning',
    value: 'PKR 0',
    label: 'To Post a Request',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Post Your Service Request',
    description: 'Specify your task requirements, city, and preferred budget.',
  },
  {
    step: '02',
    title: 'Receive & Compare Offers',
    description: 'Verified local experts send competitive proposals with timelines.',
  },
  {
    step: '03',
    title: 'Fund Escrow & Track',
    description: 'Safely fund your order in escrow while the expert completes the job.',
  },
  {
    step: '04',
    title: 'Approve & Release Payment',
    description: 'Inspect submitted proof photos & documents before releasing payment.',
  },
];

const BENEFITS = [
  {
    title: 'Set Your Own Terms',
    description: 'You choose the budget, the city, and the deadline for every request.',
  },
  {
    title: 'Compare Before You Commit',
    description: 'See the price, timeline, and notes on each offer, then accept or decline it.',
  },
];

export default function LandingPage() {
  return (
    <PublicLayout>
      {/* HERO SECTION */}
      <section className="relative bg-background-primary pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-primary text-xs font-semibold mb-6">
            <ShieldCheck className="w-4 h-4" />
            <span>Trusted Local Marketplace</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary tracking-tight max-w-4xl leading-tight mb-6">
            Connect with Verified <span className="text-primary">Local Experts</span> Near You
          </h1>

          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mb-8 leading-relaxed">
            Post inspection, verification, or service requests and receive transparent, competitive
            offers from verified local professionals in your city.
          </p>

          <SearchBar />

          {/* FACTS STRIP */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-8 border-t border-border/60 w-full max-w-3xl">
            {FACTS.map(({ icon: Icon, colorClass, value, label }) => (
              <div key={label} className="flex items-center justify-center gap-3 text-left">
                <div className={`p-2.5 rounded-md ${colorClass}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-text-primary">{value}</div>
                  <div className="text-xs text-text-muted">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section
        id="categories"
        className="py-16 md:py-24 bg-background-primary border-t border-border/40"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
                Popular Categories
              </h2>
              <p className="text-text-secondary text-sm sm:text-base">
                Browse specialized local verification and field service categories.
              </p>
            </div>
            <Link
              href="/register"
              className={buttonVariants({
                variant: 'outline',
                size: 'sm',
                className: 'mt-4 md:mt-0 self-start md:self-auto',
              })}
            >
              View All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, i) => (
              <CategoryCard
                key={i}
                icon={cat.icon}
                title={cat.title}
                description={cat.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="py-16 md:py-24 bg-background-secondary border-t border-border/60"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
              How Local Expert-Connect Works
            </h2>
            <p className="text-text-secondary text-sm sm:text-base">
              A transparent 4-step workflow, from request to finished job.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <div
                key={i}
                className="relative p-6 rounded-lg bg-background-primary border border-border flex flex-col"
              >
                <div className="text-3xl font-bold text-primary/20 mb-3">{s.step}</div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section
        id="benefits"
        className="py-16 md:py-20 bg-background-primary border-t border-border/40"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
              You Stay in Control
            </h2>
            <p className="text-text-secondary text-sm">
              What you decide as a buyer on Local Expert-Connect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="p-6 rounded-lg bg-background-secondary border border-border"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-2">{b.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to Get Expert Assistance in Your City?
          </h2>
          <p className="text-blue-100 max-w-xl mb-8 text-sm sm:text-base">
            Create your buyer account today to post service requests and receive quotes from
            verified local professionals.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/register" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              Create Buyer Account
            </Link>
            <Link
              href="/login"
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: 'border-white text-white hover:bg-white/10',
              })}
            >
              Log In
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
