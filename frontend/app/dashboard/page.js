'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BuyerLayout } from '@/components/layouts/BuyerLayout';
import { StatisticsCard } from '@/components/marketplace/StatisticsCard';
import { RequestCard } from '@/components/marketplace/RequestCard';
import { EmptyState } from '@/components/data-display/EmptyState';
import { CardSkeleton } from '@/components/feedback/SkeletonLoader';
import { ErrorAlert } from '@/components/feedback/ErrorAlert';
import { buttonVariants } from '@/components/foundation/Button';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';
import { requestService } from '@/services/request.service';
import { offerService } from '@/services/offer.service';
import { orderService } from '@/services/order.service';
import { FileText, Tag, CheckCircle2, Plus, Clock } from 'lucide-react';

export default function DashboardPage() {
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [totalRequests, setTotalRequests] = useState(0);
  const [offerCount, setOfferCount] = useState(0);
  const [completedServices, setCompletedServices] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadDashboardData() {
      const buyerId = authService.getBuyerId();
      if (!buyerId) return;

      setIsLoading(true);
      setError(null);

      try {
        const profileRes = await profileService.getProfile(buyerId).catch(() => null);
        if (profileRes?.data) {
          setProfile(profileRes.data);
        }

        const requestsRes = await requestService.getBuyerRequests(buyerId, { limit: 50 });
        if (requestsRes?.data) {
          setRequests(requestsRes.data);
          setTotalRequests(requestsRes.pagination.total);
        }

        const offers = await offerService.getBuyerOffers(buyerId);
        setOfferCount(offers.length);

        const completed = await orderService.getBuyerOrders(buyerId, {
          state: 'completed',
          limit: 1,
        });
        setCompletedServices(completed.pagination.total);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const showStat = (value) => (isLoading ? '...' : error ? '—' : value);
  const activeRequests = requests.filter((r) =>
    ['submitted', 'offered', 'accepted'].includes(r.status?.toLowerCase())
  ).length;

  return (
    <BuyerLayout buyerName={profile?.name || 'Buyer'}>
      <div className="space-y-8">
        {/* WELCOME BANNER & QUICK ACTION */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-lg bg-primary text-white shadow-xs">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">
              Welcome back, {profile?.name || 'Valued Buyer'} 👋
            </h1>
            <p className="text-blue-100 text-sm mt-1">
              Manage your local inspection requests, review expert quotes, and track active orders.
            </p>
          </div>
          <Link
            href="/requests/create"
            className={buttonVariants({ variant: 'secondary', className: 'shrink-0' })}
          >
            <Plus className="w-4 h-4" /> Create Request
          </Link>
        </div>

        {/* STATISTICS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatisticsCard
            title="Total Requests"
            value={showStat(totalRequests)}
            icon={FileText}
            colorClass="bg-blue-50 text-primary"
          />
          <StatisticsCard
            title="Active Requests"
            value={showStat(activeRequests)}
            icon={Clock}
            colorClass="bg-amber-50 text-warning"
          />
          <StatisticsCard
            title="Offers Received"
            value={showStat(offerCount)}
            icon={Tag}
            colorClass="bg-sky-50 text-info"
          />
          <StatisticsCard
            title="Completed Services"
            value={showStat(completedServices)}
            icon={CheckCircle2}
            colorClass="bg-green-50 text-success"
          />
        </div>

        {/* ERROR STATE */}
        {error && <ErrorAlert message={error} />}

        {/* RECENT REQUESTS SECTION */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">Recent Requests</h2>
            {requests.length > 0 && (
              <Link href="/requests" className="text-sm font-semibold text-primary hover:underline">
                View All Requests &rarr;
              </Link>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CardSkeleton />
              <CardSkeleton />
            </div>
          ) : error ? null : requests.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No Requests Created Yet"
              description="You haven't posted any inspection or verification requests yet. Post a request to receive offers from verified experts."
              actionLabel="Create Your First Request"
              actionHref="/requests/create"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {requests.slice(0, 4).map((req) => (
                <RequestCard key={req.request_id || req.id} request={req} />
              ))}
            </div>
          )}
        </div>
      </div>
    </BuyerLayout>
  );
}
