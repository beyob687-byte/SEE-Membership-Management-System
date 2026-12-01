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


export interface CategoryData {
  id: string;
  code: string;
  title: string;
  tagline: string;
  overview: string;
  whoCanApply: string[];
  benefits: string[];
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
    id: 'enterprise',
    code: '01',
    title: 'Enterprise Members',
    tagline: 'For social enterprises at any stage of growth.',
    overview:
      'Built for businesses in Ethiopia that pair steady revenue with real social or environmental impact—living out “We Impact, We Profit.”',
    whoCanApply: [
      'Early, growing, or scaling social enterprises',
      'Mission-driven businesses that reinvest profits into social or environmental impact',
      'Teams in manufacturing, education, health, nutrition, agriculture, energy, ICT, arts, or hospitality',
    ],
    benefits: [
      'Listed in the national Social Enterprise Ethiopia Business Directory',
      'Advocacy for legal recognition, tax/regulatory support, and market access',
      'Mentorship, practical training, and business development support',
      'Visibility through SEE events, publications, and partner networks',
    ],
    accentBg: 'bg-[#E6F4F0]',
    accentText: 'text-[#047857]',
    topBar: 'from-[#047857] to-[#10B981]',
    sectionBg: 'bg-[#FAFDFC]',
    registerHref: '/register?category=enterprise',
    icon: Briefcase,
  },
  {
    id: 'individual',
    code: '02',
    title: 'Individual Members',
    tagline: 'For students and changemakers curious about social enterprise.',
    overview:
      'A welcoming space for learners, future founders, and supporters who want to understand social enterprise and connect with people making a difference.',
    whoCanApply: [
      'Students interested in impact and entrepreneurship',
      'Aspiring founders exploring social business ideas',
      'Professionals, researchers, mentors, and community supporters',
    ],
    benefits: [
      'Learn from SEE guides, stories, and ecosystem insights',
      'Join workshops, talks, and community networking events',
      'Connect with mentors, peers, and social innovators',
      'Stay up to date on programs and opportunities across Ethiopia',
    ],
    accentBg: 'bg-[#ECFDF5]',
    accentText: 'text-[#065F46]',
    topBar: 'from-[#0F766E] to-[#047857]',
    sectionBg: 'bg-white',
    registerHref: '/register?category=individual',
    icon: UserCheck,
  },
  {
    id: 'institutional',
    code: '03',
    title: 'Institutional Members',
    tagline: 'For hubs, partners, and organizations supporting the ecosystem.',
    overview:
      'Designed for organizations that nurture, fund, research, or partner with social enterprises to help inclusive businesses grow across Ethiopia.',
    whoCanApply: [
      'Hubs, incubators, accelerators, and training centers',
      'NGOs, foundations, universities, and research groups',
      'Service providers and partners supporting enterprise growth',
    ],
    benefits: [
      'Partner with SEE and mission-driven enterprises nationwide',
      'Take part in ecosystem roundtables, forums, and sector dialogues',
      'Connect directly with enterprises for programs and collaboration',
      'Build shared impact across Ethiopia’s social economy',
    ],
    accentBg: 'bg-[#F0F9FF]',
    accentText: 'text-[#0F2942]',
    topBar: 'from-[#0F2942] to-[#047857]',
    sectionBg: 'bg-[#FAFDFC]',
    registerHref: '/register?category=institutional',
    icon: Landmark,
  },
  {
    id: 'founding-honorary',
    code: '04',
    title: 'Founding and Honorary Members',
    tagline: 'Honoring those who helped build and shape SEE.',
    overview:
      'Recognizes founders, early champions, and leaders whose dedication and vision helped establish Social Enterprise Ethiopia and move the sector forward.',
    whoCanApply: [
      'Founders and early builders of Social Enterprise Ethiopia',
      'Champions recognized by SEE for lasting ecosystem contributions',
      'Leaders aligned with SEE’s mission and values',
    ],
    benefits: [
      'Formal recognition for foundational leadership and support',
      'Ongoing connection to SEE’s national community and milestones',
      'Opportunities to mentor and guide emerging social entrepreneurs',
      'A lasting place in SEE’s story and legacy',
    ],
    accentBg: 'bg-[#F4FAF8]',
    accentText: 'text-[#047857]',
    topBar: 'from-[#047857] via-[#0F2942] to-[#0F2942]',
    sectionBg: 'bg-white',
    registerHref: '/register?category=founding-honorary',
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
