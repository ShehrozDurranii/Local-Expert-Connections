'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { BuyerLayout } from '@/components/layouts/BuyerLayout';
import { RequestCard } from '@/components/marketplace/RequestCard';
import { EmptyState } from '@/components/data-display/EmptyState';
import { Pagination } from '@/components/navigation/Pagination';
import { CardSkeleton } from '@/components/feedback/SkeletonLoader';
import { ErrorAlert } from '@/components/feedback/ErrorAlert';
import { buttonVariants } from '@/components/foundation/Button';
import { SearchInput } from '@/components/forms/SearchInput';
import { Select } from '@/components/forms/Select';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';
import { requestService } from '@/services/request.service';
import { Plus, ClipboardList, Filter } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'offered', label: 'Offered' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'closed', label: 'Closed' },
];

export default function RequestsPage() {
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [selectedStatus, setSelectedStatus] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRequests = useCallback(async (page = 1, status = '') => {
    const buyerId = authService.getBuyerId();
    if (!buyerId) return;

    setIsLoading(true);
    setError(null);

    try {
      const params = { page, limit: 10 };
      if (status) params.status = status;

      const response = await requestService.getBuyerRequests(buyerId, params);

      if (response?.data) {
        setRequests(response.data);
      } else {
        setRequests([]);
      }

      if (response?.pagination) {
        setPagination({
          page: response.pagination.page || page,
          limit: response.pagination.limit || 10,
          total: response.pagination.total || 0,
          totalPages: response.pagination.totalPages || 1,
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch requests');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    async function init() {
      const buyerId = authService.getBuyerId();
      if (buyerId) {
        profileService
          .getProfile(buyerId)
          .then((res) => setProfile(res?.data))
          .catch(() => null);
      }
      fetchRequests(1, selectedStatus);
    }
    init();
  }, [fetchRequests, selectedStatus]);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setSelectedStatus(newStatus);
    fetchRequests(1, newStatus);
  };

  const handlePageChange = (newPage) => {
    fetchRequests(newPage, selectedStatus);
  };

  const filteredRequests = requests.filter((r) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      r.title?.toLowerCase().includes(query) ||
      r.category?.toLowerCase().includes(query) ||
      r.city?.toLowerCase().includes(query)
    );
  });

  return (
    <BuyerLayout buyerName={profile?.name || 'Buyer'}>
      <div className="space-y-6">
        {/* PAGE HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-text-primary">My Requests</h1>
            <p className="text-sm text-text-secondary">
              View, search, and manage all your field service and inspection requests.
            </p>
          </div>
          <Link href="/requests/create" className={buttonVariants({ className: 'shrink-0' })}>
            <Plus className="w-4 h-4" /> Create Request
          </Link>
        </div>

        {/* SEARCH & FILTER CONTROLS */}
        <div className="flex flex-col sm:flex-row items-center gap-3 p-4 rounded-lg bg-background-primary border border-border shadow-xs">
          <SearchInput
            label="Search requests"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, category, or city..."
          />

          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
            <Filter className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
            <Select
              aria-label="Filter by status"
              value={selectedStatus}
              onChange={handleStatusChange}
              options={STATUS_OPTIONS}
              className="sm:w-44"
            />
          </div>
        </div>

        {/* ERROR STATE */}
        {error && <ErrorAlert message={error} onRetry={() => fetchRequests(1, selectedStatus)} />}

        {/* REQUESTS LIST GRID */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : error ? null : filteredRequests.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title={selectedStatus ? `No ${selectedStatus} requests found` : 'No requests found'}
            description={
              selectedStatus
                ? 'Try selecting a different status filter or clear your search query.'
                : 'You have not submitted any service requests yet.'
            }
            actionLabel="Create New Request"
            actionHref="/requests/create"
          />
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRequests.map((req) => (
                <RequestCard key={req.request_id || req.id} request={req} />
              ))}
            </div>

            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </BuyerLayout>
  );
}
