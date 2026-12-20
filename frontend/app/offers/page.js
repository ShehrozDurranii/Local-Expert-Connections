'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Handshake, ArrowRight } from 'lucide-react';
import { BuyerLayout } from '@/components/layouts/BuyerLayout';
import { OfferCard } from '@/components/marketplace/OfferCard';
import { EmptyState } from '@/components/data-display/EmptyState';
import { CardSkeleton } from '@/components/feedback/SkeletonLoader';
import { ErrorAlert } from '@/components/feedback/ErrorAlert';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';
import { offerService } from '@/services/offer.service';

export default function OffersPage() {
  const [profile, setProfile] = useState(null);
  const [offers, setOffers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadOffers() {
      const buyerId = authService.getBuyerId();
      if (!buyerId) return;

      setIsLoading(true);
      try {
        profileService
          .getProfile(buyerId)
          .then((res) => setProfile(res?.data))
          .catch(() => null);

        // Fetch received offers
        setOffers(await offerService.getBuyerOffers(buyerId));
      } catch (err) {
        setError(err.message || 'Failed to load offers');
      } finally {
        setIsLoading(false);
      }
    }

    loadOffers();
  }, []);

  return (
    <BuyerLayout buyerName={profile?.name || 'Buyer'}>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* HEADER */}
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-text-primary">
            Received Expert Offers
          </h1>
          <p className="text-sm text-text-secondary">
            Review price quotes and proposals submitted by verified local experts.
          </p>
        </div>

        {/* OFFERS LIST */}
        {isLoading ? (
          <div className="space-y-4">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : error ? (
          <ErrorAlert message={error} />
        ) : offers.length === 0 ? (
          <EmptyState
            icon={Handshake}
            title="No Received Offers Yet"
            description="When local experts submit proposals for your inspection requests, they will appear here."
            actionLabel="View Active Requests"
            actionHref="/requests"
          />
        ) : (
          <div className="space-y-4">
            {offers.map((offer) => (
              <div key={offer.offer_id || offer.id} className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-text-muted px-1">
                  <span>
                    Request: <strong className="text-text-primary">{offer.request.category}</strong>
                  </span>
                  <Link
                    href={`/requests/${offer.request_id}`}
                    className="text-primary font-semibold hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    View Full Request <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <OfferCard offer={offer} />
              </div>
            ))}
          </div>
        )}
      </div>
    </BuyerLayout>
  );
}
