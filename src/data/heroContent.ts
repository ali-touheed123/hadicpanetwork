export interface ServiceItem {
  id: string;
  label: string;
  shortDesc: string;
  targetCard: 'smartphone' | 'team' | 'building' | 'portrait';
}

export interface NavLinkItem {
  id: string;
  label: string;
  hasDropdown?: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services', hasDropdown: true },
  { id: 'pricing', label: 'Pricing' },
  { id: 'work', label: 'Our Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-marketing',
    label: 'DIGITAL MARKETING',
    shortDesc: 'SEO, Paid Ads, Content, CRO & Analytics',
    targetCard: 'team',
  },
  {
    id: 'email-marketing',
    label: 'EMAIL MARKETING',
    shortDesc: 'Campaigns, Automation & Segmentation',
    targetCard: 'smartphone',
  },
  {
    id: 'social-media',
    label: 'SOCIAL MEDIA MARKETING',
    shortDesc: 'Instagram, Facebook, LinkedIn, TikTok & YouTube',
    targetCard: 'portrait',
  },
];

export const DIGITAL_DISCIPLINES = [
  'SEO',
  'Paid Ads',
  'Content',
  'CRO',
  'Analytics',
] as const;
