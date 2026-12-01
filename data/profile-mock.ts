import type { MemberProfileBundle } from "@/types/profile";

/**
 * Mock member profile dataset for UI scaffolding.
 * TODO: Remove or keep only as fallback once authentication and Supabase
 * user-scoped queries are wired into /profile.
 */
export const MOCK_MEMBER_PROFILE: MemberProfileBundle = {
  memberId: "SEE-2026-0418",
  displayName: "Green Innovations Ethiopia PLC",
  initials: "GI",
  location: "Addis Ababa, Ethiopia",
  status: "expiring",
  tier: {
    categoryId: "enterprise",
    categoryTitle: "Enterprise Members",
    subcategoryId: "established",
    subcategoryTitle: "Established Enterprises",
    annualFeeEtb: 6000,
    billingCycleLabel: "Annual membership fee (3+ years operating)",
    nextPaymentDeadline: "January 14, 2027",
    daysUntilRenewal: 24,
    benefits: [
      "Official QR-verifiable SEE Membership Certificate",
      "Directory visibility & B2B procurement introductions",
      "Submit member-hosted workshops & events for publication",
      "Policy advocacy & national stakeholder representation",
    ],
  },
  certificate: {
    certificateId: "SEE-2026-0418",
    issuedDate: "January 14, 2026",
    expiresDate: "January 14, 2027",
    isActive: true,
    verifyPath: "/?certificate=SEE-2026-0418",
  },
  lifecycleSteps: [
    {
      number: "01",
      title: "Application Submitted",
      subtitle: "Completed Jan 2024",
      completed: true,
    },
    {
      number: "02",
      title: "Documents Verified",
      subtitle: "Approved by SEE Secretariat",
      completed: true,
    },
    {
      number: "03",
      title: "Annual Fee Active",
      subtitle: "FY 2026 Paid · Renewal due soon",
      completed: true,
    },
    {
      number: "04",
      title: "QR Certificate",
      subtitle: "Active & publicly verifiable",
      completed: true,
    },
  ],
  contact: {
    fullName: "Abebe Bikila",
    email: "abebe@greeninnovations.et",
    phone: "+251 91 123 4567",
    nationalId: "FAN-8492-1104",
  },
  organization: {
    organizationName: "Green Innovations Ethiopia PLC",
    legalStatus: "PLC",
    sector: "Clean Tech & Circular Economy",
    yearEstablished: "2020",
    address: "Bole Sub-City, Woreda 03, Addis Ababa",
    website: "https://greeninnovations.et",
  },
  documents: [
    {
      id: "doc-cr",
      label: "Commercial Registration Certificate",
      fileName: "Commercial_Registration_2026.pdf",
      status: "verified",
      uploadedAt: "Jan 10, 2026",
    },
    {
      id: "doc-tin",
      label: "TIN Certificate",
      fileName: "TIN_Certificate_GIE.pdf",
      status: "verified",
      uploadedAt: "Jan 10, 2026",
    },
  ],
  payments: [
    {
      id: "pay-2026",
      invoiceNumber: "INV-2026-089",
      description: "FY 2026 Annual Membership Renewal",
      method: "Telebirr Business",
      date: "Jan 14, 2026",
      amountEtb: 6000,
      status: "paid",
    },
    {
      id: "pay-2025",
      invoiceNumber: "INV-2025-412",
      description: "FY 2025 Annual Membership Renewal",
      method: "CBE Birr",
      date: "Jan 10, 2025",
      amountEtb: 6000,
      status: "paid",
    },
    {
      id: "pay-2024",
      invoiceNumber: "INV-2024-118",
      description: "Initial Membership Registration",
      method: "Bank Transfer",
      date: "Jan 08, 2024",
      amountEtb: 6000,
      status: "paid",
    },
  ],
  eventRequests: [
    {
      id: "REQ-104",
      eventName: "Circular Packaging Workshop for Addis SMEs",
      proposedDate: "2027-01-22",
      organizationName: "Green Innovations Ethiopia PLC",
      description:
        "Hands-on session for social enterprises transitioning to locally sourced biodegradable packaging.",
      registrationUrl: "https://greeninnovations.et/events/circular-packaging",
      status: "under_review",
      submittedAt: "2 days ago",
      adminNote: "Secretariat review in progress.",
    },
    {
      id: "REQ-091",
      eventName: "Green Innovations Impact Demo Day",
      proposedDate: "2026-11-18",
      organizationName: "Green Innovations Ethiopia PLC",
      description:
        "Showcasing regional circular-economy pilots to ecosystem partners and impact investors.",
      registrationUrl: "https://greeninnovations.et/events/demo-day",
      status: "approved",
      submittedAt: "Oct 24, 2026",
      adminNote: "Approved and published to the SEE Events directory.",
    },
    {
      id: "REQ-078",
      eventName: "Youth Eco-Design Roundtable",
      proposedDate: "2026-10-05",
      organizationName: "Green Innovations Ethiopia PLC",
      description:
        "Collaborative forum connecting university industrial design students with local recyclers.",
      registrationUrl: "",
      status: "changes_requested",
      submittedAt: "Sep 15, 2026",
      adminNote:
        "Please include the confirmed venue address and an active registration link before publishing.",
    },
  ],
  eventParticipation: [
    {
      id: "part-1",
      eventName: "Annual Social Enterprise Summit & Showcase",
      date: "December 12, 2026",
      organizationName: "Social Enterprise Ethiopia",
      role: "Registered Exhibitor",
      status: "upcoming",
      eventHref: "/events",
    },
    {
      id: "part-2",
      eventName: "Investment Readiness & Impact Measurement Clinic",
      date: "September 14, 2026",
      organizationName: "Reach for Change",
      role: "Attended",
      status: "attended",
      eventHref: "/events",
    },
    {
      id: "part-3",
      eventName: "National Policy Dialogue on Social Procurement",
      date: "June 03, 2026",
      organizationName: "Social Enterprise Ethiopia",
      role: "Attended",
      status: "attended",
      eventHref: "/events",
    },
  ],
  notifications: [
    {
      id: "notif-1",
      category: "Event Request",
      title: 'Admin feedback on "Youth Eco-Design Roundtable"',
      description:
        "SEE Secretariat requested a confirmed venue address and registration URL.",
      timestamp: "2 hours ago",
      unread: true,
    },
    {
      id: "notif-2",
      category: "Membership",
      title: "FY 2027 annual renewal due in 24 days",
      description:
        "Renew your Established Enterprises tier (ETB 6,000) before January 14, 2027 to keep certificate SEE-2026-0418 active.",
      timestamp: "1 day ago",
      unread: true,
    },
    {
      id: "notif-3",
      category: "Certificate",
      title: "Certificate SEE-2026-0418 verified",
      description:
        "Your membership credential passed a public QR verification check.",
      timestamp: "Nov 10, 2026",
      unread: false,
    },
    {
      id: "notif-4",
      category: "Payment",
      title: "Receipt INV-2026-089 available",
      description:
        "Your FY 2026 renewal payment of ETB 6,000 was confirmed.",
      timestamp: "Jan 14, 2026",
      unread: false,
    },
  ],
};
