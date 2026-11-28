export interface NavLink {
  label: string;
  href: string;
}

export interface Benefit {
  id: number;
  title: string;
  description: string;
}

export interface Partner {
  id: number;
  name: string;
  alt: string;
  logoUrl: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  ariaLabel: string;
}

export interface ContactInfo {
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  telegram: string;
  telegramHref: string;
  linkedin: string;
  linkedinHref: string;
}
