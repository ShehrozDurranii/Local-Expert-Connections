import React from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { StatusBadge } from '@/components/data-display/StatusBadge';
import { Avatar } from '@/components/foundation/Avatar';
import { buttonVariants } from '@/components/foundation/Button';
import { CardContainer } from '@/components/layouts/CardContainer';

/** Links to the offer on its request page. `actions` replaces that link where the offer is already open. */
export function OfferCard({ offer, actions }) {
  const expertName = offer.expert_name || offer.expert?.name || 'Local Expert';
  const price = offer.price || offer.offered_price || 0;

  return (
    <CardContainer className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Avatar name={expertName} />
          <h4 className="font-bold text-text-primary text-base">{expertName}</h4>
          <StatusBadge status={offer.status} />
        </div>

        <div className="flex items-center gap-4 sm:text-right">
          <div>
            <div className="text-xs text-text-muted">Price Quote</div>
            <div className="text-xl font-bold text-primary">
              PKR {Number(price).toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <div className="text-sm text-text-secondary leading-relaxed">
        {offer.scope_notes || 'No proposal notes provided.'}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-border/50 text-xs">
        <div className="flex items-center gap-2 text-text-muted">
          <Clock className="w-4 h-4 text-primary shrink-0" />
          <span>
            Proposed Timeline: <strong className="text-text-primary">{offer.eta}</strong>
          </span>
        </div>

        {actions === undefined ? (
          <Link
            href={`/requests/${offer.request_id}#offer-${offer.id}`}
            className={buttonVariants({ size: 'sm' })}
          >
            View Offer
          </Link>
        ) : (
          actions
        )}
      </div>
    </CardContainer>
  );
}
