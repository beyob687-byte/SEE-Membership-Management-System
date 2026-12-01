"use client";

import { useState } from "react";
import type {
  EventRequestItem,
  MemberContactInfo,
  MemberOrganizationInfo,
  MemberProfileBundle,
  PaymentRecord,
  ProfileTabId,
} from "@/types/profile";
import ProfileEventsTab from "./ProfileEventsTab";
import ProfileHeaderCard from "./ProfileHeaderCard";
import ProfileMembershipTab from "./ProfileMembershipTab";
import {
  AnnualPaymentModal,
  EventRequestModal,
  PublicVerifyPreviewModal,
} from "./ProfileModals";
import ProfileNotificationsTab from "./ProfileNotificationsTab";
import ProfileOverviewTab from "./ProfileOverviewTab";
import ProfilePaymentsTab from "./ProfilePaymentsTab";
import ProfileSettingsTab from "./ProfileSettingsTab";
import ProfileSidebarNav from "./ProfileSidebarNav";

type ActiveModal = "pay" | "eventRequest" | "verifyPreview" | null;

interface ProfileDashboardProps {
  initialProfile: MemberProfileBundle;
}

/**
 * Client workspace orchestrator for /profile.
 * Receives an initial typed MemberProfileBundle so real authenticated data
 * fetching can replace mock state with zero structural UI changes.
 */
export default function ProfileDashboard({
  initialProfile,
}: ProfileDashboardProps) {
  const [profile, setProfile] = useState<MemberProfileBundle>(initialProfile);
  const [activeTab, setActiveTab] = useState<ProfileTabId>("overview");
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const unreadCount = profile.notifications.filter((n) => n.unread).length;

  const handlePaymentSuccess = (record: PaymentRecord) => {
    setProfile((prev) => ({
      ...prev,
      status: "active",
      tier: {
        ...prev.tier,
        nextPaymentDeadline: "January 14, 2028",
        daysUntilRenewal: 365,
      },
      certificate: {
        ...prev.certificate,
        expiresDate: "January 14, 2028",
        isActive: true,
      },
      payments: [record, ...prev.payments],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          category: "Payment",
          title: `Payment confirmed (${record.invoiceNumber})`,
          description: `Your ${record.description} has been recorded.`,
          timestamp: "Just now",
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    setActiveModal(null);
    setActiveTab("payments");
  };

  const handleEventRequestSubmitted = (item: EventRequestItem) => {
    setProfile((prev) => ({
      ...prev,
      eventRequests: [item, ...prev.eventRequests],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          category: "Event Request",
          title: `Submitted "${item.eventName}" for review`,
          description:
            "SEE administrators will review your event details before publishing.",
          timestamp: "Just now",
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    setActiveModal(null);
    setActiveTab("events");
  };

  const handleUpdateContact = (contact: MemberContactInfo) => {
    setProfile((prev) => ({ ...prev, contact }));
  };

  const handleUpdateOrganization = (organization: MemberOrganizationInfo) => {
    setProfile((prev) => ({
      ...prev,
      displayName: organization.organizationName || prev.displayName,
      organization,
    }));
  };

  const handleReplaceDocument = (docId: string, fileName: string) => {
    setProfile((prev) => ({
      ...prev,
      documents: prev.documents.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              fileName,
              status: "pending_review",
              uploadedAt: "Just now",
            }
          : doc
      ),
    }));
  };

  const handleMarkAllRead = () => {
    setProfile((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  const handleMarkOneRead = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, unread: false } : n
      ),
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <ProfileHeaderCard
        profile={profile}
        onPayClick={() => setActiveModal("pay")}
        onRequestEventClick={() => setActiveModal("eventRequest")}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
        <ProfileSidebarNav
          activeTab={activeTab}
          unreadCount={unreadCount}
          onSelectTab={setActiveTab}
        />

        <div className="lg:col-span-9 min-w-0">
          {activeTab === "overview" && (
            <ProfileOverviewTab
              profile={profile}
              onNavigateTab={setActiveTab}
              onOpenPayModal={() => setActiveModal("pay")}
              onOpenEventRequestModal={() => setActiveModal("eventRequest")}
              onOpenVerifyPreview={() => setActiveModal("verifyPreview")}
            />
          )}

          {activeTab === "membership" && (
            <ProfileMembershipTab
              profile={profile}
              onOpenPayModal={() => setActiveModal("pay")}
              onOpenVerifyPreview={() => setActiveModal("verifyPreview")}
            />
          )}

          {activeTab === "payments" && (
            <ProfilePaymentsTab
              profile={profile}
              onOpenPayModal={() => setActiveModal("pay")}
            />
          )}

          {activeTab === "events" && (
            <ProfileEventsTab
              profile={profile}
              onOpenEventRequestModal={() => setActiveModal("eventRequest")}
            />
          )}

          {activeTab === "profile" && (
            <ProfileSettingsTab
              profile={profile}
              onUpdateContact={handleUpdateContact}
              onUpdateOrganization={handleUpdateOrganization}
              onReplaceDocument={handleReplaceDocument}
            />
          )}

          {activeTab === "notifications" && (
            <ProfileNotificationsTab
              notifications={profile.notifications}
              onMarkAllRead={handleMarkAllRead}
              onMarkOneRead={handleMarkOneRead}
            />
          )}
        </div>
      </div>

      {/* Modals */}
      {activeModal === "pay" && (
        <AnnualPaymentModal
          profile={profile}
          onClose={() => setActiveModal(null)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {activeModal === "eventRequest" && (
        <EventRequestModal
          defaultOrganization={profile.organization.organizationName}
          onClose={() => setActiveModal(null)}
          onSubmitted={handleEventRequestSubmitted}
        />
      )}

      {activeModal === "verifyPreview" && (
        <PublicVerifyPreviewModal
          profile={profile}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
