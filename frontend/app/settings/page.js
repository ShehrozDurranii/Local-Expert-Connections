'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Bell, Lock, Shield, Save, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BuyerLayout } from '@/components/layouts/BuyerLayout';
import { CardContainer } from '@/components/layouts/CardContainer';
import { Badge } from '@/components/foundation/Badge';
import { ToggleSwitch } from '@/components/forms/ToggleSwitch';
import { TextInput } from '@/components/forms/TextInput';
import { Button } from '@/components/foundation/Button';
import { CardSkeleton } from '@/components/feedback/SkeletonLoader';
import { ErrorAlert } from '@/components/feedback/ErrorAlert';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';
import { notificationService } from '@/services/notification.service';
import { cn } from '@/lib/utils';

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, 'Current password must be at least 6 characters'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Please confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default function SettingsPage() {
  const [profile, setProfile] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingNotifs, setIsSavingNotifs] = useState(false);

  // Notification Toggles State
  const [preferences, setPreferences] = useState({
    offer_received_email: true,
    offer_received_push: true,
    order_update_email: true,
    order_update_push: true,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(passwordSchema),
  });

  useEffect(() => {
    async function loadSettings() {
      const buyerId = authService.getBuyerId();
      if (!buyerId) return;

      setIsLoading(true);
      try {
        const res = await profileService.getProfile(buyerId);
        if (res?.data) {
          setProfile(res.data);
        }

        const prefsRes = await notificationService.getNotificationPreferences(buyerId);
        const isOn = (type, channel) =>
          prefsRes.data.find((p) => p.notification_type === type && p.channel === channel)
            ?.is_enabled ?? true;
        setPreferences({
          offer_received_email: isOn('offer_received', 'email'),
          offer_received_push: isOn('offer_received', 'push'),
          order_update_email: isOn('milestone_update', 'email'),
          order_update_push: isOn('milestone_update', 'push'),
        });
      } catch (err) {
        setLoadError(err.message || 'Failed to load settings');
      } finally {
        setIsLoading(false);
      }
    }

    loadSettings();
  }, []);

  const handleToggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSavePreferences = async () => {
    const buyerId = authService.getBuyerId();
    if (!buyerId) return;

    setIsSavingNotifs(true);
    try {
      const payload = [
        {
          notification_type: 'offer_received',
          channel: 'email',
          is_enabled: preferences.offer_received_email,
        },
        {
          notification_type: 'offer_received',
          channel: 'push',
          is_enabled: preferences.offer_received_push,
        },
        // The API has no single "order update" type; this toggle covers progress and reports.
        ...['milestone_update', 'proof_submitted'].flatMap((notification_type) => [
          { notification_type, channel: 'email', is_enabled: preferences.order_update_email },
          { notification_type, channel: 'push', is_enabled: preferences.order_update_push },
        ]),
        { notification_type: 'security_alert', channel: 'email', is_enabled: true },
      ];

      const res = await notificationService.updateNotificationPreferences(buyerId, payload);
      if (res.success) {
        toast.success('Notification preferences saved successfully!');
      } else {
        toast.error(res.message || 'Failed to save preferences');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to save preferences');
    } finally {
      setIsSavingNotifs(false);
    }
  };

  // No password endpoint exists in the API yet, so never claim the password changed.
  const onPasswordSubmit = () => {
    toast.error('Password change is not available yet. Your password was not changed.');
  };

  return (
    <BuyerLayout buyerName={profile?.name || 'Buyer'}>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* HEADER */}
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-text-primary">
            Account & System Settings
          </h1>
          <p className="text-sm text-text-secondary">
            Configure your notification channels, security policies, and password settings.
          </p>
        </div>

        {isLoading ? (
          <CardSkeleton />
        ) : loadError ? (
          <ErrorAlert message={loadError} />
        ) : (
          <div className="space-y-8">
            {/* NOTIFICATION PREFERENCES SECTION */}
            <CardContainer className="md:p-8 space-y-6">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <div className="p-2 rounded-md bg-blue-50 text-primary">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-text-primary">
                    Notification Channel Preferences
                  </h3>
                  <p className="text-xs text-text-muted">
                    Choose how and when Local Expert-Connect sends you alerts.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* OFFER RECEIVED TOGGLES */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-3 border-b border-border">
                  <div>
                    <h4 className="font-bold text-sm text-text-primary">Offer Received Alerts</h4>
                    <p className="text-xs text-text-secondary">
                      Notifications sent when a verified expert submits a proposal for your request.
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <ToggleSwitch
                      label="Email"
                      aria-label="Offer alerts by email"
                      checked={preferences.offer_received_email}
                      onCheckedChange={() => handleToggle('offer_received_email')}
                    />
                    <ToggleSwitch
                      label="Push"
                      aria-label="Offer alerts by push"
                      checked={preferences.offer_received_push}
                      onCheckedChange={() => handleToggle('offer_received_push')}
                    />
                  </div>
                </div>

                {/* ORDER UPDATE TOGGLES */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-3 border-b border-border">
                  <div>
                    <h4 className="font-bold text-sm text-text-primary">
                      Order & Inspection Updates
                    </h4>
                    <p className="text-xs text-text-secondary">
                      Status updates when an inspection job progresses, completes, or uploads a
                      report.
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <ToggleSwitch
                      label="Email"
                      aria-label="Order updates by email"
                      checked={preferences.order_update_email}
                      onCheckedChange={() => handleToggle('order_update_email')}
                    />
                    <ToggleSwitch
                      label="Push"
                      aria-label="Order updates by push"
                      checked={preferences.order_update_push}
                      onCheckedChange={() => handleToggle('order_update_push')}
                    />
                  </div>
                </div>

                {/* SECURITY ALERT TOGGLES (LOCKED PER FR-NOTIF-02) */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-3">
                  <div>
                    <h4 className="font-bold text-sm text-text-primary flex items-center gap-2">
                      Security & Mandatory System Alerts
                      <Badge tone="warning">Mandatory</Badge>
                    </h4>
                    <p className="text-xs text-text-secondary">
                      Security login alerts and critical account security notices cannot be disabled
                      (FR-NOTIF-02).
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <ToggleSwitch
                      label="Email (Required)"
                      aria-label="Security alerts by email (required)"
                      checked
                      disabled
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-end">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleSavePreferences}
                  isLoading={isSavingNotifs}
                >
                  <Save className="w-4 h-4" /> Save Notification Preferences
                </Button>
              </div>
            </CardContainer>

            {/* SECURITY & PASSWORD SECTION */}
            <CardContainer className="md:p-8 space-y-6">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <div className="p-2 rounded-md bg-green-50 text-success">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-text-primary">Password & Security</h3>
                  <p className="text-xs text-text-muted">
                    Update your password regularly to keep your buyer account safe.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-4 max-w-md">
                <TextInput
                  label="Current Password"
                  type="password"
                  required
                  error={errors.currentPassword?.message}
                  {...register('currentPassword')}
                />

                <TextInput
                  label="New Password"
                  type="password"
                  required
                  error={errors.newPassword?.message}
                  {...register('newPassword')}
                />

                <TextInput
                  label="Confirm New Password"
                  type="password"
                  required
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword')}
                />

                <div className="pt-2">
                  <Button type="submit" variant="outline" size="md">
                    <Lock className="w-4 h-4" /> Update Password
                  </Button>
                </div>
              </form>
            </CardContainer>
          </div>
        )}
      </div>
    </BuyerLayout>
  );
}
