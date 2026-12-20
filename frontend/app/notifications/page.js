'use client';

import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { BuyerLayout } from '@/components/layouts/BuyerLayout';
import { EmptyState } from '@/components/data-display/EmptyState';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';

// The API stores notification preferences but has no endpoint that lists notifications yet.
export default function NotificationsPage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const buyerId = authService.getBuyerId();
    if (!buyerId) return;

    profileService
      .getProfile(buyerId)
      .then((res) => setProfile(res?.data))
      .catch(() => null);
  }, []);

  return (
    <BuyerLayout buyerName={profile?.name || 'Buyer'}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-text-primary">Notifications</h1>
          <p className="text-sm text-text-secondary">
            Stay updated on your request offers, orders, and security alerts.
          </p>
        </div>

        <EmptyState
          icon={Bell}
          title="No notifications yet"
          description="When you receive expert offers or order updates, they will appear here."
          actionLabel="View My Requests"
          actionHref="/requests"
        />
      </div>
    </BuyerLayout>
  );
}
