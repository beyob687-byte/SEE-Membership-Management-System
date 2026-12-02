import { MOCK_MEMBER_PROFILE } from "@/data/profile-mock";
import type {
  MemberContactInfo,
  MemberOrganizationInfo,
  MemberProfileBundle,
  MembershipHealthStatus,
  MembershipTierSummary,
} from "@/types/profile";

export interface MockMember {
  id: string;
  role: "member";
  email: string;
  password: string;
  memberId: string;
  displayName: string;
  initials: string;
  location: string;
  status: MembershipHealthStatus;
  tier: Partial<MembershipTierSummary>;
  contact: MemberContactInfo;
  organization: MemberOrganizationInfo;
}

export interface MockStaffUser {
  id: string;
  loginId: string;
  role: "admin" | "finance";
  email: string;
  password: string;
  displayName: string;
  initials: string;
}

export type MockUser = MockMember | MockStaffUser;

export const MOCK_MEMBERS: readonly MockMember[] = [
  {
    id: "member-green-innovation",
    role: "member",
    email: "abebe@greeninnovation.et",
    password: "Green2026!",
    memberId: "SEE-2026-0418",
    displayName: "Green Innovation Ethiopia PLC",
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
    },
    contact: {
      fullName: "Abebe Bikila",
      email: "abebe@greeninnovation.et",
      phone: "+251 91 123 4567",
      nationalId: "FAN-8492-1104",
    },
    organization: {
      organizationName: "Green Innovation Ethiopia PLC",
      legalStatus: "PLC",
      sector: "Clean Tech & Circular Economy",
      yearEstablished: "2020",
      address: "Bole Sub-City, Woreda 03, Addis Ababa",
      website: "https://greeninnovation.et",
    },
  },
  {
    id: "member-blue-nile-health",
    role: "member",
    email: "selam@bluenilehealth.et",
    password: "Health2026!",
    memberId: "SEE-2026-0274",
    displayName: "Blue Nile Health Solutions PLC",
    initials: "BN",
    location: "Bahir Dar, Ethiopia",
    status: "active",
    tier: {
      categoryId: "enterprise",
      categoryTitle: "Enterprise Members",
      subcategoryId: "early-stage",
      subcategoryTitle: "Early-Stage Enterprises",
      annualFeeEtb: 3000,
      billingCycleLabel: "Annual membership fee (under 3 years operating)",
      nextPaymentDeadline: "May 20, 2027",
      daysUntilRenewal: 189,
    },
    contact: {
      fullName: "Selam Tesfaye",
      email: "selam@bluenilehealth.et",
      phone: "+251 92 456 7812",
      nationalId: "FAN-2714-6620",
    },
    organization: {
      organizationName: "Blue Nile Health Solutions PLC",
      legalStatus: "PLC",
      sector: "Community Health Technology",
      yearEstablished: "2024",
      address: "Kebele 14, Bahir Dar",
      website: "https://bluenilehealth.et",
    },
  },
  {
    id: "member-dawit-alemu",
    role: "member",
    email: "dawit@impactbridge.org",
    password: "Impact2026!",
    memberId: "SEE-2026-0531",
    displayName: "Dawit Alemu",
    initials: "DA",
    location: "Hawassa, Ethiopia",
    status: "active",
    tier: {
      categoryId: "individual",
      categoryTitle: "Individual Members",
      subcategoryId: "professional",
      subcategoryTitle: "Professional Member",
      annualFeeEtb: 1500,
      billingCycleLabel: "Annual individual membership fee",
      nextPaymentDeadline: "August 02, 2027",
      daysUntilRenewal: 263,
      volunteerHoursLogged: 12,
      volunteerHoursTarget: 24,
    },
    contact: {
      fullName: "Dawit Alemu",
      email: "dawit@impactbridge.org",
      phone: "+251 91 782 3401",
      nationalId: "FAN-3308-5162",
    },
    organization: {
      organizationName: "Dawit Alemu - Individual Member",
      legalStatus: "Individual Member",
      sector: "Impact Investing & Social Innovation",
      yearEstablished: "2021",
      address: "Tabor Sub-City, Hawassa",
      website: "https://impactbridge.org",
    },
  },
  {
    id: "member-mariam-tadesse",
    role: "member",
    email: "mariam@astu.edu.et",
    password: "Student2026!",
    memberId: "SEE-2026-0612",
    displayName: "Mariam Tadesse",
    initials: "MT",
    location: "Adama, Ethiopia",
    status: "pending",
    tier: {
      categoryId: "individual",
      categoryTitle: "Individual Members",
      subcategoryId: "student",
      subcategoryTitle: "Student Member",
      annualFeeEtb: 500,
      billingCycleLabel: "Annual student membership fee",
      nextPaymentDeadline: "Pending verification",
      daysUntilRenewal: 0,
      volunteerHoursLogged: 4,
      volunteerHoursTarget: 12,
    },
    contact: {
      fullName: "Mariam Tadesse",
      email: "mariam@astu.edu.et",
      phone: "+251 93 164 2805",
      nationalId: "FAN-1950-4473",
    },
    organization: {
      organizationName: "Adama Science and Technology University",
      legalStatus: "Student Member",
      sector: "Engineering & Sustainable Design",
      yearEstablished: "2023",
      address: "Adama Science and Technology University, Adama",
      website: "https://www.astu.edu.et",
    },
  },
  {
    id: "member-ethiopia-community-fund",
    role: "member",
    email: "fitsum@ethiopiacommunityfund.org",
    password: "Community2026!",
    memberId: "SEE-2026-0199",
    displayName: "Ethiopia Community Fund",
    initials: "EC",
    location: "Addis Ababa, Ethiopia",
    status: "active",
    tier: {
      categoryId: "institutional",
      categoryTitle: "Institutional Members",
      subcategoryId: "small-institution",
      subcategoryTitle: "Small Institution",
      annualFeeEtb: 8000,
      billingCycleLabel: "Annual institutional membership fee",
      nextPaymentDeadline: "March 11, 2027",
      daysUntilRenewal: 80,
    },
    contact: {
      fullName: "Fitsum Girma",
      email: "fitsum@ethiopiacommunityfund.org",
      phone: "+251 94 620 1837",
      nationalId: "FAN-7813-0295",
    },
    organization: {
      organizationName: "Ethiopia Community Fund",
      legalStatus: "Non-governmental organization",
      sector: "Community Development & Livelihoods",
      yearEstablished: "2016",
      address: "Kirkos Sub-City, Addis Ababa",
      website: "https://ethiopiacommunityfund.org",
    },
  },
];

export const MOCK_STAFF_USERS: readonly MockStaffUser[] = [
  {
    id: "staff-admin-see",
    loginId: "ADM-001",
    role: "admin",
    email: "admin@see.com",
    password: "1234",
    displayName: "SEE Registry Administrator",
    initials: "SA",
  },
  {
    id: "staff-finance-see",
    loginId: "FIN-001",
    role: "finance",
    email: "finance@see.com",
    password: "1234",
    displayName: "SEE Finance Officer",
    initials: "FO",
  },
];

export const MOCK_USERS: readonly MockUser[] = [
  ...MOCK_MEMBERS,
  ...MOCK_STAFF_USERS,
];

export function authenticateMockUser(
  identifier: string,
  password: string
): MockUser | undefined {
  const normalizedIdentifier = identifier.trim().toLowerCase();
  return MOCK_USERS.find((user) => {
    const loginId =
      user.role === "member" ? user.memberId : user.loginId;
    return (
      (user.email.toLowerCase() === normalizedIdentifier ||
        loginId.toLowerCase() === normalizedIdentifier) &&
      user.password === password
    );
  });
}

export function findMockMemberById(id: string): MockMember | undefined {
  return MOCK_MEMBERS.find((member) => member.id === id);
}

export function findMockUserById(id: string): MockUser | undefined {
  return MOCK_USERS.find((user) => user.id === id);
}

export function createMockMemberProfile(
  member: MockMember
): MemberProfileBundle {
  const profile = structuredClone(MOCK_MEMBER_PROFILE);
  const certificateIsActive = member.status !== "pending";
  const invoiceSuffix = member.memberId.slice(-4);
  const tier = {
    ...profile.tier,
    ...member.tier,
    benefits: member.tier.benefits ?? profile.tier.benefits,
  };
  const expiresDate = tier.nextPaymentDeadline;

  return {
    ...profile,
    memberId: member.memberId,
    displayName: member.displayName,
    initials: member.initials,
    location: member.location,
    status: member.status,
    tier,
    certificate: {
      ...profile.certificate,
      certificateId: member.memberId,
      expiresDate,
      isActive: certificateIsActive,
      verifyPath: `/?certificate=${encodeURIComponent(member.memberId)}`,
    },
    lifecycleSteps: profile.lifecycleSteps.map((step, index) => ({
      ...step,
      completed: certificateIsActive || index < 2,
      subtitle:
        member.status === "pending" && index === 2
          ? "Awaiting annual fee confirmation"
          : member.status === "pending" && index === 3
            ? "Certificate pending review"
            : step.subtitle,
    })),
    contact: { ...member.contact },
    organization: { ...member.organization },
    documents: profile.documents.map((document) => ({
      ...document,
      id: `${member.id}-${document.id}`,
      status:
        member.status === "pending" ? "pending_review" : document.status,
    })),
    payments: profile.payments.map((payment, index) => ({
      ...payment,
      id: `${member.id}-${payment.id}`,
      invoiceNumber: `INV-2026-${invoiceSuffix}-${index + 1}`,
      amountEtb: member.tier.annualFeeEtb ?? payment.amountEtb,
      status:
        member.status === "pending" && index === 0
          ? "pending"
          : payment.status,
    })),
    eventRequests: profile.eventRequests.map((request) => ({
      ...request,
      id: `${member.id}-${request.id}`,
      eventName: request.eventName.replaceAll(
        "Green Innovation",
        member.organization.organizationName
      ),
      organizationName: member.organization.organizationName,
    })),
    eventParticipation: profile.eventParticipation.map((event) => ({
      ...event,
      id: `${member.id}-${event.id}`,
    })),
    notifications: profile.notifications.map((notification) => {
      const membershipUpdate = notification.id === "notif-2";
      const paymentUpdate = notification.id === "notif-4";
      const annualFee = tier.annualFeeEtb.toLocaleString("en-US");

      return {
        ...notification,
        id: `${member.id}-${notification.id}`,
        title: membershipUpdate
          ? member.status === "expiring"
            ? `FY 2027 annual renewal due in ${tier.daysUntilRenewal} days`
            : member.status === "pending"
              ? "Membership application pending review"
              : "Your SEE membership is active"
          : paymentUpdate
            ? `${member.status === "pending" ? "Invoice" : "Receipt"} INV-2026-${invoiceSuffix}-1 available`
            : notification.title
                .replaceAll(
                  MOCK_MEMBER_PROFILE.memberId,
                  member.memberId
                )
                .replaceAll(
                  "Green Innovation",
                  member.organization.organizationName
                ),
        description: membershipUpdate
          ? member.status === "expiring"
            ? `Renew your ${tier.subcategoryTitle} tier (ETB ${annualFee}) before ${tier.nextPaymentDeadline} to keep certificate ${member.memberId} active.`
            : member.status === "pending"
              ? "Your membership application is being reviewed by the SEE Secretariat."
              : `Your ${tier.subcategoryTitle} membership is active. Certificate ${member.memberId} expires on ${expiresDate}.`
          : paymentUpdate
            ? member.status === "pending"
              ? `Your annual membership fee of ETB ${annualFee} is awaiting confirmation.`
              : `Your annual membership fee of ETB ${annualFee} was confirmed.`
            : notification.description
                .replaceAll(MOCK_MEMBER_PROFILE.memberId, member.memberId)
                .replaceAll(
                  "Green Innovation",
                  member.organization.organizationName
                ),
      };
    }),
  };
}
