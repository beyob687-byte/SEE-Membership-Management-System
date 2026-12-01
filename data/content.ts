import { Benefit, ContactInfo, NavLink, Partner, SocialLink, Step } from "@/types";

export const HEADER_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Profile", href: "/profile" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const PARTNERS: Partner[] = [
  {
    id: 1,
    name: "Reach for Change",
    alt: "Reach for Change",
    logoUrl: "/partners/reachForChange.png",
  },
  {
    id: 2,
    name: "Rohobot",
    alt: "Rohobot",
    logoUrl: "/partners/rhobot.png",
  },
  {
    id: 3,
    name: "Schwab Foundation for Social Entrepreneurship",
    alt: "Schwab Foundation for Social Entrepreneurship",
    logoUrl: "/partners/Schwab Foundation for Social Entrepreneurship.png",
  },
  {
    id: 4,
    name: "Swiss Confederation",
    alt: "Swiss Confederation",
    logoUrl: "/partners/partner-4.png",
  },
  {
    id: 5,
    name: "Temsalet Kitchen",
    alt: "Temsalet Kitchen",
    logoUrl: "/partners/Temsalet Kitchen.png",
  },
  {
    id: 6,
    name: "Partner 6",
    alt: "Partner 6",
    logoUrl: "/partners/partner-6.png",
  },
];

export const BENEFITS: Benefit[] = [
  {
    id: 1,
    title: "Networking & Collaboration",
    description:
      "Connect with other social enterprises, entrepreneurs, investors, NGOs, development partners, and relevant institutions to build meaningful relationships and explore collaboration opportunities.",
  },
  {
    id: 2,
    title: "Capacity Building & Empowerment",
    description:
      "Access training programs, workshops, mentorship, coaching, and leadership development opportunities to strengthen business skills, improve organizational management, and increase social impact.",
  },
  {
    id: 3,
    title: "Advocacy & Representation",
    description:
      "Have your organization's interests represented in discussions with government bodies and other stakeholders while contributing to policy reforms, social enterprise recognition, and a supportive regulatory environment.",
  },
  {
    id: 4,
    title: "Market Access & Business Partnerships",
    description:
      "Discover new markets, connect with potential customers and business partners, explore investment opportunities, and develop strategic partnerships that support business growth.",
  },
  {
    id: 5,
    title: "Information & Opportunities",
    description:
      "Stay informed about relevant events, programs, funding opportunities, grants, sector developments, and other resources that can support your organization's growth.",
  },
  {
    id: 6,
    title: "Visibility & Recognition",
    description:
      "Increase your organization's visibility through association directories, events, communication channels, and other promotional activities that showcase your work and achievements.",
  },
  {
    id: 7,
    title: "Knowledge & Experience Sharing",
    description:
      "Learn from fellow members by sharing experiences, challenges, success stories, and practical solutions that encourage innovation and continuous improvement.",
  },
  {
    id: 8,
    title: "Social & Environmental Impact",
    description:
      "Collaborate with other organizations to address social and environmental challenges, develop sustainable business models, and create positive change in communities.",
  },
  {
    id: 9,
    title: "Certification & Verification",
    description:
      "Receive an official membership certificate that recognizes your organization's membership in the association. Each certificate includes a unique identification number (ID) and QR code.",
  },
];

export const HOW_IT_WORKS_STEPS: Step[] = [
  {
    number: 1,
    title: "Register",
    description: "Create your enterprise profile and submit your application.",
  },
  {
    number: 2,
    title: "Pay the annual fee",
    description: "Pay your annual membership fee securely online.",
  },
  {
    number: 3,
    title: "Get verified",
    description: "Your application and documents are reviewed and verified.",
  },
  {
    number: 4,
    title: "Receive your certificate",
    description:
      "Get your official membership certificate with a unique ID and QR code.",
  },
];

export const FOOTER_SOCIALS: SocialLink[] = [
  { label: "Facebook", href: "https://web.facebook.com/SocEntEth/?_rdc=1&_rdr#", ariaLabel: "Follow Social Enterprise Ethiopia on Facebook" },
  { label: "X (Twitter)", href: "https://twitter.com/SocEntEth", ariaLabel: "Follow Social Enterprise Ethiopia on X (Twitter)" },
  { label: "Instagram", href: "https://www.instagram.com/social_enterprise_ethiopia?dmpr=MWt5Nm4zajZhc3J0eg==", ariaLabel: "Follow Social Enterprise Ethiopia on Instagram" },
  { label: "LinkedIn", href: "https://et.linkedin.com/company/social-enterprise-ethiopia", ariaLabel: "Connect with Social Enterprise Ethiopia on LinkedIn" },
  { label: "Telegram", href: "https://t.me/seethiopia", ariaLabel: "Join Social Enterprise Ethiopia on Telegram" },
];

export const CONTACT_INFO: ContactInfo = {
  phone: "+251 90 079 9877",
  phoneHref: "tel:+251900799877",
  email: "info@socialenterpriseethiopia.org",
  emailHref: "mailto:info@socialenterpriseethiopia.org",
  telegram: "@seethiopia",
  telegramHref: "https://t.me/seethiopia",
  linkedin: "Social Enterprise Ethiopia Association",
  linkedinHref: "https://www.linkedin.com/company/social-enterprise-ethiopia",
};
