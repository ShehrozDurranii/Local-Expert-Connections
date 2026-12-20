'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Ban,
  CircleCheck,
  ExternalLink,
  Handshake,
  XCircle,
} from 'lucide-react';
import { BuyerLayout } from '@/components/layouts/BuyerLayout';
import { CardContainer } from '@/components/layouts/CardContainer';
import { OfferCard } from '@/components/marketplace/OfferCard';
import { StatusBadge } from '@/components/data-display/StatusBadge';
import { EmptyState } from '@/components/data-display/EmptyState';
import { CardSkeleton } from '@/components/feedback/SkeletonLoader';
import { ConfirmationDialog } from '@/components/feedback/ConfirmationDialog';
import { ErrorAlert } from '@/components/feedback/ErrorAlert';
import { Button } from '@/components/foundation/Button';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';
import { requestService } from '@/services/request.service';
import { offerService } from '@/services/offer.service';

export default function RequestDetailsPage({ params }) {
  const unwrappedParams = use(params);
  const requestId = unwrappedParams.id;
  const router = useRouter();

  const [profile, setProfile] = useState(null);
  const [request, setRequest] = useState(null);
  const [offers, setOffers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      const buyerId = authService.getBuyerId();
      if (!buyerId) return;

      setIsLoading(true);
      setError(null);

      try {
        profileService
          .getProfile(buyerId)
          .then((res) => setProfile(res?.data))
          .catch(() => null);

        const reqRes = await requestService.getRequestById(requestId);
        if (reqRes?.data) {
          setRequest(reqRes.data);
        }

        const offersRes = await offerService.getOffersForRequest(requestId);
        if (offersRes?.data) {
          setOffers(offersRes.data);
        }
      } catch (err) {
        setError(err.message || 'Failed to load request details');
      } finally {
        setIsLoading(false);
      }
    }

    if (requestId) {
      loadData();
    }
  }, [requestId]);

  // Links from the offers page point at one offer, which only exists once loading has finished.
  useEffect(() => {
    if (!isLoading && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, [isLoading]);

  const handleCancelRequest = async () => {
    setIsProcessing(true);
    try {
      const res = await requestService.cancelRequest(requestId);
      toast.success(res.message || 'Request cancelled successfully');
      setRequest((prev) => (prev ? { ...prev, status: 'cancelled' } : null));
    } catch (err) {
      toast.error(err.message || 'Failed to cancel request');
    } finally {
      setIsLoading(false);
      setIsProcessing(false);
    }
  };

  const handleAcceptOffer = async (offerId) => {
    setIsProcessing(true);
    try {
      const res = await offerService.acceptOffer(offerId);
      toast.success(res.message || 'Offer accepted! Order created.');
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Failed to accept offer');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeclineOffer = async (offerId) => {
    setIsProcessing(true);
    try {
      const res = await offerService.declineOffer(offerId);
      toast.success(res.message || 'Offer declined');
      setOffers((prev) =>
        prev.map((o) =>
          o.offer_id === offerId || o.id === offerId ? { ...o, status: 'declined' } : o
        )
      );
    } catch (err) {
      toast.error(err.message || 'Failed to decline offer');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <BuyerLayout buyerName={profile?.name || 'Buyer'}>
      <div className="space-y-8">
        {/* HEADER & BREADCRUMB */}
        <div>
          <Link
            href="/requests"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted hover:text-primary mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Requests
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl md:text-4xl font-bold text-text-primary">
                {request?.title || request?.category || 'Service Request Details'}
              </h1>
              <StatusBadge status={request?.status} />
            </div>

            {request && ['draft', 'submitted'].includes(request.status?.toLowerCase()) && (
              <ConfirmationDialog
                title="Cancel this request?"
                description="Its status will change to Cancelled. You cannot undo this."
                confirmLabel="Cancel Request"
                cancelLabel="Keep Request"
                onConfirm={handleCancelRequest}
                trigger={
                  <Button variant="outline" size="sm" className="shrink-0" disabled={isProcessing}>
                    <Ban className="w-4 h-4" /> Cancel Request
                  </Button>
                }
              />
            )}
          </div>
        </div>

        {/* ERROR STATE */}
        {error && <ErrorAlert message={error} />}

        {/* REQUEST SUMMARY CARD */}
        {isLoading ? (
          <CardSkeleton />
        ) : request ? (
          <CardContainer className="md:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-border">
              <div>
                <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
                  Target Budget
                </div>
                <div className="text-xl font-bold text-primary">
                  PKR {Number(request.budget || 0).toLocaleString()}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
                  Location / City
                </div>
                <div className="text-sm font-bold text-text-primary flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-secondary" />
                  <span>{request.city || 'Location unspecified'}</span>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
                  Desired Deadline
                </div>
                <div className="text-sm font-bold text-text-primary flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-secondary" />
                  <span>
                    {request.timeline
                      ? new Date(request.timeline).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : 'Flexible'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-text-primary uppercase tracking-wider">
                Detailed Description
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
                {request.description || 'No description provided.'}
              </p>
            </div>

            {request.item_links && (
              <div className="pt-4 border-t border-border/50">
                <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-1">
                  Reference / Item Link
                </h4>
                <a
                  href={request.item_links}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1"
                >
                  {request.item_links} <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </CardContainer>
        ) : null}

        {/* OFFERS SECTION */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary flex items-center gap-2">
              <Handshake className="w-5 h-5 shrink-0 text-primary" /> Received Expert Offers{' '}
              {!error && `(${offers.length})`}
            </h2>
          </div>

          {isLoading ? (
            <CardSkeleton />
          ) : error ? null : offers.length === 0 ? (
            <EmptyState
              icon={Handshake}
              title="No Offers Received Yet"
              description="Offers from local experts will appear here when they send them."
            />
          ) : (
            <div className="space-y-4">
              {offers.map((offer) => (
                <div key={offer.id} id={`offer-${offer.id}`} className="scroll-mt-20">
                  <OfferCard
                    offer={offer}
                    actions={
                      offer.status === 'pending' ? (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 sm:flex-none"
                            onClick={() => handleDeclineOffer(offer.id)}
                            disabled={isProcessing}
                          >
                            <XCircle className="w-4 h-4" /> Decline
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 sm:flex-none"
                            onClick={() => handleAcceptOffer(offer.id)}
                            isLoading={isProcessing}
                          >
                            <CircleCheck className="w-4 h-4" /> Accept Offer
                          </Button>
                        </div>
                      ) : null
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </BuyerLayout>
  );
}
