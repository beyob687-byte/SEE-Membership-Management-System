import {
  Award,
  Briefcase,
  Eye,
  Landmark,
  Megaphone,
  Scale,
  Target,
  TrendingUp,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';

export interface MembershipFee {
  label: string;
  amount: string;
  detail?: string;
}

export interface CategoryData {
  id: string;
  code: string;
  title: string;
  tagline: string;
  overview: string;
  whoCanApply: string[];
  benefits: string[];
  fees: MembershipFee[];
  notes?: string[];
  /** Tailwind classes for the icon tile */
  accentBg: string;
  accentText: string;
  /** Gradient classes for the top bar of the card */
  topBar: string;
  /** Background of the whole section */
  sectionBg: string;
  registerHref: string;
  icon: LucideIcon;
}

export const CATEGORIES: CategoryData[] = [
  {
    id: 'enterprise-members',
    code: '01',
    title: 'Enterprise Members',
    tagline: 'For Enterprises at any stage of growth.',
    overview:
      'Open to legally registered enterprises operating in Ethiopia, regardless of legal form. SEE internally classifies enterprises as Social Enterprises or Non-Social Enterprises using their application answers. This classification does not affect eligibility or membership fees.',
    whoCanApply: [
      'Legally registered enterprises operating in Ethiopia, regardless of legal form.',
      'Early-stage and established businesses at any stage of growth.',
      'Businesses with a social or environmental mission, and conventional businesses wishing to engage with SEE and contribute to the social enterprise ecosystem.',
    ],
    benefits: [
      'Connect with social enterprises and ecosystem stakeholders across Ethiopia.',
      'Access networking, peer learning, and knowledge-sharing opportunities.',
      'Engage in advocacy, research, and ecosystem development initiatives.',
      'Explore partnerships and opportunities that support enterprise growth.',
      'Strengthen business capacity, competitiveness, and sustainability.',
    ],
    fees: [
      {
        label: 'Early-stage Enterprise',
        amount: 'ETB 3,000 / year',
        detail: 'Up to and including 3 years since business operations commenced.',
      },
      {
        label: 'Established Enterprise',
        amount: 'ETB 6,000 / year',
        detail: 'More than 3 years since business operations commenced.',
      },
    ],
    notes: [
      'SEE assigns the membership level automatically using the year operations commenced. The level is reassessed at renewal.',
      'Social Enterprise or Non-Social Enterprise classification is for SEE’s internal reporting and programme planning; it does not affect eligibility or fees.',
    ],
    accentBg: 'bg-[#f6eddd]',
    accentText: 'text-[#163149]',
    topBar: 'from-[#163149] to-[#bb853d]',
    sectionBg: 'bg-slate-50/70',
    registerHref: '/member-preview',
    icon: Briefcase,
  },
  {
    id: 'individual-members',
    code: '02',
    title: 'Individual Members',
    tagline: 'For people interested in social entrepreneurship and innovation.',
    overview:
      'Welcomes individuals who want to help grow the social enterprise ecosystem in Ethiopia through their knowledge, skills, experience, learning, and participation.',
    whoCanApply: [
      'Professionals and practitioners interested in social enterprise development.',
      'Researchers and development practitioners.',
      'Students currently enrolled at a recognized educational institution.',
      'Aspiring founders and individuals interested in social entrepreneurship and social innovation.',
    ],
    benefits: [
      'Build professional connections across the social enterprise ecosystem.',
      'Participate in learning, networking, and knowledge-sharing opportunities.',
      'Contribute professional skills and expertise to ecosystem development.',
      'Explore collaboration, research, and partnership opportunities.',
    ],
    fees: [
      {
        label: 'Regular Individual',
        amount: 'ETB 2,600 / year',
        detail: 'For individuals interested in social enterprise development, networking, and learning.',
      },
      {
        label: 'Student',
        amount: 'ETB 800 / year or free',
        detail: 'Students may waive the fee by completing 15 hours of assigned in-kind service during the membership year.',
      },
    ],
    notes: [
      'Student service may include event support, social media content, survey enumeration, or app testing. SEE assigns tasks and records completed hours.',
      'Student status is verified at registration and renewal. After graduation, the member moves to Regular Individual membership at the next renewal.',
    ],
    accentBg: 'bg-[#edf4fa]',
    accentText: 'text-[#16324f]',
    topBar: 'from-[#16324f] to-[#163149]',
    sectionBg: 'bg-white',
    registerHref: '/member-preview',
    icon: UserCheck,
  },
  {
    id: 'institutional-members',
    code: '03',
    title: 'Institutional and Ecosystem Partner Members',
    tagline: 'For organizations supporting and strengthening the ecosystem.',
    overview:
      'For legally established institutions that support, promote, regulate, research, or contribute to the development of social enterprises and the wider ecosystem in Ethiopia.',
    whoCanApply: [
      'NGOs and civil society organizations (CSOs).',
      'Federal and regional government institutions, agencies, and authorities.',
      'Public and private universities, colleges, research, and policy institutions.',
      'Development organizations, international agencies, and business development service providers.',
      'Incubators, accelerators, innovation hubs, foundations, corporations, and other ecosystem enablers.',
    ],
    benefits: [
      'Partner with SEE and social enterprises across Ethiopia.',
      'Take part in ecosystem roundtables, forums, and sector dialogues.',
      'Connect with enterprises for programmes and collaboration.',
      'Contribute through training, mentorship, research, market access, and advocacy.',
      'Build shared impact across Ethiopia’s social enterprise ecosystem.',
    ],
    fees: [
      {
        label: 'Small Institution',
        amount: 'ETB 6,000 / year',
        detail: '1–20 full-time staff.',
      },
      {
        label: 'Medium Institution',
        amount: 'ETB 15,000 / year',
        detail: '21–100 full-time staff.',
      },
      {
        label: 'Large Institution',
        amount: 'ETB 25,000 / year',
        detail: 'More than 100 full-time staff.',
      },
    ],
    notes: [
      'The institutional membership size band is determined by the number of full-time staff.',
    ],
    accentBg: 'bg-[#edf1f2]',
    accentText: 'text-[#16324f]',
    topBar: 'from-[#16324f] to-[#163149]',
    sectionBg: 'bg-slate-50/70',
    registerHref: '/member-preview',
    icon: Landmark,
  },
  {
    id: 'founding-honorary-members',
    code: '04',
    title: 'Founding and Honorary Members',
    tagline: 'Recognizing those who helped establish and support SEE.',
    overview:
      'Recognizes individuals and organizations that established or significantly supported SEE during its inception through strategic governance, institutional leadership, financial support, technical expertise, or other essential contributions.',
    whoCanApply: [
      'Individuals who contributed to SEE’s establishment and early development.',
      'Organizations that provided significant founding or institutional support.',
      'People and organizations whose contributions can be verified through SEE records or credible references.',
    ],
    benefits: [
      'Formal recognition for foundational leadership and support.',
      'Ongoing connection to SEE’s national community and milestones.',
      'Opportunities to contribute through advisory, strategic, and ecosystem engagement.',
      'A lasting place in SEE’s founding and honorary community.',
    ],
    fees: [
      {
        label: 'Founding and Honorary Member',
        amount: 'ETB 10,000 / year',
        detail: 'Annual contribution.',
      },
    ],
    notes: [
      'Founding recognition is for life and has no expiry date.',
      'The annual contribution is payable each year. Member privileges are paused while the contribution is outstanding, but recognition is retained.',
      'This category follows a separate nomination or application and Board-review process.',
    ],
    accentBg: 'bg-[#f6eddd]',
    accentText: 'text-[#163149]',
    topBar: 'from-[#163149] via-[#16324f] to-[#16324f]',
    sectionBg: 'bg-white',
    registerHref: '/member-preview',
    icon: Award,
  },
];

export interface PurposeCardData {
  id: 'mission' | 'vision';
  title: string;
  body: string;
  icon: LucideIcon;
}

export const PURPOSE_CARDS: PurposeCardData[] = [
  {
    id: 'mission',
    title: 'Our Mission',
    body: 'To build a strong social enterprise ecosystem in Ethiopia by advocating for supportive policies, strengthening business capacity, raising awareness, and connecting members with markets, finance, and partners.',
    icon: Target,
  },
  {
    id: 'vision',
    title: 'Our Vision',
    body: 'A sustainable and inclusive Ethiopian economy where social enterprises thrive—creating meaningful jobs, protecting communities and the environment, and driving lasting positive change.',
    icon: Eye,
  },
];

export interface CoreAreaData {
  title: string;
  body: string;
  icon: LucideIcon;
}

export const CORE_AREAS: CoreAreaData[] = [
  {
    title: 'Policy Advocacy',
    body: 'Working for legal recognition, tax/regulatory support, and better access to finance and markets.',
    icon: Scale,
  },
  {
    title: 'Awareness & Networking',
    body: 'Growing awareness through events, community connections, and the national Business Directory.',
    icon: Megaphone,
  },
  {
    title: 'Business Capacity',
    body: 'Supporting enterprises with mentorship, training, consultancy, and marketing help.',
    icon: TrendingUp,
  },
];

export const SECTORS = [
  'Manufacturing & Artisans',
  'Education & EdTech',
  'Health & Nutrition',
  'Agriculture & Agro-forestry',
  'Software Development / ICT',
  'Consultancy & HR',
  'Clean Energy',
  'Sanitation',
  'Creative & Culture',
  'Media',
  'Hospitality & Conference Tourism',
];
