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
  { id: 'services', label: 'Services', hasDropdown: true },
  { id: 'work', label: 'Our Work' },
  { id: 'about', label: 'About' },
  { id: 'insights', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-marketing',
    label: 'DIGITAL MARKETING',
    shortDesc: 'Full-funnel growth architecture',
    targetCard: 'team',
  },
  {
    id: 'social-media',
    label: 'SOCIAL MEDIA MARKETING',
    shortDesc: 'Culture-first social storytelling',
    targetCard: 'smartphone',
  },
  {
    id: 'email-marketing',
    label: 'EMAIL MARKETING',
    shortDesc: 'High-converting lifecycle flows',
    targetCard: 'smartphone',
  },
  {
    id: 'paid-advertising',
    label: 'PAID ADVERTISING',
    shortDesc: 'Performance media & creative testing',
    targetCard: 'portrait',
  },
  {
    id: 'seo',
    label: 'SEO',
    shortDesc: 'Search authority & organic demand',
    targetCard: 'building',
  },
  {
    id: 'branding',
    label: 'BRANDING',
    shortDesc: 'Distinctive visual & verbal identity',
    targetCard: 'building',
  },
  {
    id: 'web-development',
    label: 'WEB DEVELOPMENT',
    shortDesc: 'Editorial web experiences built to convert',
    targetCard: 'team',
  },
];
