const s02Digital = 'https://hadicpanetwork.com/media/assets/extracted/sections/s02-digital.webp';
const s02Email = 'https://hadicpanetwork.com/media/assets/extracted/sections/s02-email.webp';
const s02Social = 'https://hadicpanetwork.com/media/assets/extracted/sections/s02-social.webp';
const s03HeroLaptop = 'https://hadicpanetwork.com/media/assets/extracted/sections/s03-hero-laptop.webp';
const s03Step1 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s03-step1-discuss.webp';
const s03Step2 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s03-step2-plan.webp';
const s03Step3 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s03-step3-execute.webp';
const s03Step4 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s03-step4-optimize.webp';
const s04Digital = 'https://hadicpanetwork.com/media/assets/extracted/sections/s04-digital.webp';
const s04Email = 'https://hadicpanetwork.com/media/assets/extracted/sections/s04-email.webp';
const s04Social = 'https://hadicpanetwork.com/media/assets/extracted/sections/s04-social.webp';
const s05Work1 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s05-work-1-brand.webp';
const s05Work2 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s05-work-2-ecommerce.webp';
const s05Work3 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s05-work-3-social.webp';
const s05Work4 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s05-work-4-digital.webp';
const s05Work5 = 'https://hadicpanetwork.com/media/assets/extracted/sections/s05-work-5-email.webp';

export const AGENCY_META = {
  legalName: 'Hadicpa Network LLC',
  brandName: 'Hadicpa Network',
  tagline: 'More reach. More leads. More growth.',
  phoneDisplay: '+1 747-345-8905',
  phoneHref: 'tel:+17473458905',
  email: 'haiderhai@hadicpanetwork.com',
  emailHref: 'mailto:haiderhai@hadicpanetwork.com',
  teamsId: 'haider-hadi511',
  teamsHref: 'https://teams.live.com/l/invite/FEAEbvvPQfCxAfFQA?v=g1',
  address: '1500 N GRANT STE 5328 DENVER CO 80203 US',
  whatsappDisplay: '+92 326 6610009',
  whatsappHref:
    'https://wa.me/923266610009?text=Hi%20Hadicpa%20Network%2C%20I%27d%20like%20to%20discuss%20growing%20my%20business.',
  workingHours: 'Monday to Friday · 10:00–18:00',
  replyWindow: 'Reply within 1 working day',
  regions: 'Denver HQ · Serving Brands Worldwide',
  copyrightYear: '2026',
} as const;

export interface MarketingToolItem {
  name: string;
  channel: 'Digital' | 'Email' | 'Social';
}

export const MARKETING_TOOLS: MarketingToolItem[] = [
  { name: 'Google Ads', channel: 'Digital' },
  { name: 'Google Analytics 4', channel: 'Digital' },
  { name: 'Search Console', channel: 'Digital' },
  { name: 'Tag Manager', channel: 'Digital' },
  { name: 'SEMrush', channel: 'Digital' },
  { name: 'Klaviyo', channel: 'Email' },
  { name: 'Mailchimp', channel: 'Email' },
  { name: 'HubSpot', channel: 'Email' },
  { name: 'Brevo', channel: 'Email' },
  { name: 'ActiveCampaign', channel: 'Email' },
  { name: 'Meta Business Suite', channel: 'Social' },
  { name: 'TikTok Ads', channel: 'Social' },
  { name: 'LinkedIn Ads', channel: 'Social' },
  { name: 'YouTube Studio', channel: 'Social' },
  { name: 'Buffer', channel: 'Social' },
];

export interface CoreServiceCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tiltClass: string;
  hasVermilionPeek?: boolean;
  deliverables: string[];
  subDisciplines?: string[];
  platforms?: string[];
  transparencyNote: string;
  outcomeStat: string;
}

export const CORE_SERVICES: CoreServiceCard[] = [
  {
    id: 'digital-marketing',
    tag: '01 / GROW',
    title: 'Digital Marketing',
    description: 'Build visibility. Generate qualified enquiries.',
    image: s02Digital,
    imageAlt: 'Monochrome upward view of modern skyscrapers representing digital visibility',
    tiltClass: '-rotate-[4.2deg]',
    hasVermilionPeek: true,
    subDisciplines: ['Strategy & Audits', 'Technical & Local SEO', 'Google & Meta Paid Ads', 'Landing Page CRO', 'GA4 & Tag Manager'],
    deliverables: [
      'Audience, competitor & channel audit with a focused growth roadmap',
      'Technical, on-page, content & local SEO (built for steady compounding gains)',
      'Paid Search, YouTube, Meta & LinkedIn campaign setup and optimization',
      'Conversion-focused landing pages, GA4 & monthly outcome reporting',
    ],
    transparencyNote:
      'Ad spend is paid directly to Google, Meta, LinkedIn, or TikTok—separate from our management fee.',
    outcomeStat: '+148% Qualified Pipeline in 6 Months',
  },
  {
    id: 'email-marketing',
    tag: '02 / CONNECT',
    title: 'Email Marketing',
    description: 'Turn leads into loyal customers.',
    image: s02Email,
    imageAlt: 'Monochrome laptop displaying an email envelope icon',
    tiltClass: '-rotate-[2.4deg]',
    subDisciplines: ['List & Deliverability Audits', 'Automation Flows', 'Campaign Copy & Design', 'Segmentation'],
    deliverables: [
      'Platform, list health, consent record & SPF/DKIM/DMARC review',
      'Newsletters, announcements, promotions & educational email series',
      'Welcome, lead nurture, customer onboarding, win-back & cart recovery flows',
      'Responsive template design, segmentation & click/conversion reporting',
    ],
    transparencyNote:
      'Strictly permission-based subscriber lists with working unsubscribe links—never scraped or bought lists.',
    outcomeStat: '41% Repeat Purchase Attribution',
  },
  {
    id: 'social-media',
    tag: '03 / ENGAGE',
    title: 'Social Media Marketing',
    description: 'Build your presence. Create demand.',
    image: s02Social,
    imageAlt: 'Smartphone showing Instagram, TikTok, LinkedIn, and YouTube icons',
    tiltClass: 'rotate-[0.8deg]',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok', 'YouTube'],
    deliverables: [
      'Channel strategy, audience positioning, profile setup & brand voice',
      'Carousels, short-form videos, graphics, stories & editorial calendars',
      'Scheduled publishing with your approval + comment/DM community replies',
      'Paid social amplification across Meta, LinkedIn & TikTok with monthly reporting',
    ],
    transparencyNote:
      'Organic content builds demand while optional paid social budgets go directly to the platforms.',
    outcomeStat: '3.8x Organic Reach & Engagement Lift',
  },
];

export type CoreChannelName =
  | 'Digital Marketing'
  | 'Email Marketing'
  | 'Social Media Marketing';

export interface WhoWeHelpGroup {
  number: string;
  segment: string;
  shortLabel: string;
  summary: string;
  channels: string;
  leadChannels: CoreChannelName[];
  focusPoints: string[];
  globalAngle: string;
}

export const WHO_WE_HELP_GROUPS: WhoWeHelpGroup[] = [
  {
    number: '01',
    segment: 'E-Commerce & Consumer Brands',
    shortLabel: 'E-Commerce',
    summary:
      'Pair short-form social discovery and shopping ads with automated welcome, cart-recovery, and repeat-purchase email journeys.',
    channels: 'Social Discovery · Paid Media · Lifecycle Email',
    leadChannels: ['Social Media Marketing', 'Digital Marketing', 'Email Marketing'],
    focusPoints: [
      'Short-form reels & UGC creative testing paired with Meta/TikTok acquisition',
      'Automated welcome, browse/cart abandonment & VIP repeat-buyer email flows',
      'Product-page CRO & GA4 purchase attribution across every campaign',
    ],
    globalAngle: 'Time-zone matched drop calendars & multi-currency ad pacing across international storefronts.',
  },
  {
    number: '02',
    segment: 'B2B, SaaS & Professional Practices',
    shortLabel: 'B2B & SaaS',
    summary:
      'Capture high-intent search queries, sharpen service landing pages, and nurture prospects cleanly toward booked strategy calls.',
    channels: 'Search & LinkedIn · Landing Pages · Lead Nurture',
    leadChannels: ['Digital Marketing', 'Email Marketing'],
    focusPoints: [
      'High-intent Google Search & LinkedIn campaigns aimed at qualified decision-makers',
      'Conversion-focused service landing pages built to turn clicks into booked calls',
      'Behavior-driven educational email sequences that warm up longer sales cycles',
    ],
    globalAngle: 'Region-targeted search intent and executive LinkedIn positioning for B2B buyers worldwide.',
  },
  {
    number: '03',
    segment: 'Service & Multi-Location Businesses',
    shortLabel: 'Service & Local',
    summary:
      'Strengthen local search visibility and pair targeted ads with quick WhatsApp, form, and email follow-up that converts enquiries.',
    channels: 'Local SEO · Paid Search · Enquiry Funnels',
    leadChannels: ['Digital Marketing', 'Social Media Marketing'],
    focusPoints: [
      'Local SEO architecture & geo-fenced paid search per city or service branch',
      'Fast WhatsApp, form & callback funnels tracked directly to booked appointments',
      'Consistent local proof on Instagram, Facebook & YouTube to build immediate trust',
    ],
    globalAngle: 'Multi-city and cross-border campaign segmentation built for high-intent local enquiries anywhere.',
  },
  {
    number: '04',
    segment: 'Scaling Teams Seeking One Partner',
    shortLabel: 'Scaling Teams',
    summary:
      'Replace three disconnected agencies with one in-house team running Digital, Email, and Social under one plan and one monthly report.',
    channels: 'Unified Strategy · In-House Execution · Clear KPIs',
    leadChannels: ['Digital Marketing', 'Email Marketing', 'Social Media Marketing'],
    focusPoints: [
      'Single growth roadmap aligning creative, paid media, SEO & lifecycle retention',
      'Zero agency handoff friction—one dedicated strategist & one weekly rhythm',
      'Consolidated monthly reporting focused strictly on pipeline & enquiry cost',
    ],
    globalAngle: 'Headquartered in Denver, CO with cross-timezone scheduling and 1-working-day global replies.',
  },
];

export interface PricingModelItem {
  id: string;
  tag: string;
  title: string;
  idealFor: string;
  summary: string;
  included: string[];
}

export const PRICING_ENGAGEMENT_MODELS: PricingModelItem[] = [
  {
    id: 'retainer',
    tag: '01 / CONNECTED SYSTEM',
    title: 'Monthly Growth Retainer',
    idealFor: 'Businesses uniting Digital, Email & Social under one team',
    summary:
      'Custom-scoped monthly collaboration covering strategy, creative execution, campaign management, and outcome-focused monthly reporting.',
    included: [
      'Dedicated strategy & in-house execution across chosen channels',
      'Monthly content/campaign calendar & priority testing roadmap',
      'Transparent reporting on qualified enquiries, bookings & revenue signals',
    ],
  },
  {
    id: 'sprint',
    tag: '02 / FIXED SCOPE',
    title: 'Audit, Setup & Launch Sprint',
    idealFor: 'Teams needing rapid infrastructure or conversion fixes',
    summary:
      'Defined one-time engagement to audit tracking, build core email automations, refine landing pages, or structure your 90-day growth plan.',
    included: [
      'Full GA4, Tag Manager, SEO & funnel friction diagnostic',
      'Core welcome / lead-nurture email flows & deliverability checks',
      'Actionable handoff roadmap or seamless transition into retainer',
    ],
  },
  {
    id: 'paid-media',
    tag: '03 / PAID ACQUISITION',
    title: 'Ad Management + Separate Spend',
    idealFor: 'Brands scaling Google Search, Meta, LinkedIn or TikTok Ads',
    summary:
      'Focused campaign setup, audience targeting, ad creative testing, and conversion tracking with zero hidden media markups.',
    included: [
      'Ad spend is paid directly by you to the ad platforms',
      'Clear separation between management fee and platform media budget',
      'Cost-per-enquiry, conversion quality & landing page alignment',
    ],
  },
];

export const PRICING_SCOPE_FACTORS = [
  'Whether you activate one core channel or all three connected services',
  'Monthly content output (reels, graphics, newsletters, automation flows)',
  'Paid media complexity, active ad platforms & landing page needs',
  'Target countries, languages & regional campaign coverage worldwide',
] as const;

export interface ProcessStepItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  side: 'right' | 'left';
  photoTilt: string;
  hasTape?: boolean;
  hasVermilionBacking?: boolean;
  hasTopBurst?: boolean;
  hasBottomScribble?: boolean;
}

export const PROCESS_HEADER_IMAGE = s03HeroLaptop;

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    tag: '01 / DISCUSS',
    title: 'We listen.',
    description: 'We understand your business, goals and challenges before recommending anything.',
    image: s03Step1,
    imageAlt: 'Creative strategists reviewing notes together at a table',
    side: 'right',
    photoTilt: '-rotate-[7.5deg]',
    hasTape: true,
  },
  {
    number: '02',
    tag: '02 / PLAN',
    title: 'We strategize.',
    description: 'We connect digital, email and social into one focused marketing plan.',
    image: s03Step2,
    imageAlt: 'Notebook sketch mapping Reach, Nurture, and Convert stages',
    side: 'left',
    photoTilt: 'rotate-[6.5deg]',
    hasTopBurst: true,
  },
  {
    number: '03',
    tag: '03 / EXECUTE',
    title: 'We make it happen.',
    description: 'Our team creates, launches and manages campaigns across your selected channels.',
    image: s03Step3,
    imageAlt: 'Monochrome rocket launching into clouds representing campaign launch',
    side: 'right',
    photoTilt: '-rotate-[8deg]',
    hasVermilionBacking: true,
  },
  {
    number: '04',
    tag: '04 / OPTIMIZE',
    title: 'We keep improving.',
    description: 'We measure performance, report what matters and refine the strategy for even better results.',
    image: s03Step4,
    imageAlt: 'Laptop showing analytics growth charts and audience breakdown',
    side: 'left',
    photoTilt: 'rotate-[5.5deg]',
    hasBottomScribble: true,
  },
];

export const CONNECTED_CHANNELS = [
  {
    id: 'digital-marketing',
    shortLabel: 'Digital',
    title: 'Digital Marketing',
    subtitle: 'Get found. Grow faster.',
    hubNote: 'Search, Paid Ads & CRO capture active buyer intent.',
    image: s04Digital,
    imageAlt: 'Growth analytics chart on laptop screen',
    iconType: 'chart' as const,
  },
  {
    id: 'email-marketing',
    shortLabel: 'Email',
    title: 'Email Marketing',
    subtitle: 'Turn leads into loyal customers.',
    hubNote: 'Lifecycle automation nurtures enquiries into repeat revenue.',
    image: s04Email,
    imageAlt: 'Hand holding smartphone with email envelope',
    iconType: 'mail' as const,
  },
  {
    id: 'social-media',
    shortLabel: 'Social',
    title: 'Social Media Marketing',
    subtitle: 'Build your brand, reach more people.',
    hubNote: 'Short-form reach & social proof compound demand daily.',
    image: s04Social,
    imageAlt: 'Hand holding smartphone showing social network apps',
    iconType: 'users' as const,
  },
];

export const ADVANTAGE_PILLARS = [
  {
    id: 'data',
    title: 'One Team & One Plan',
    subtitle: 'Social, email and digital aligned.',
    icon: 'target' as const,
  },
  {
    id: 'creative',
    title: 'In-House Creative & CRO',
    subtitle: 'Ideas built to convert.',
    icon: 'bulb' as const,
  },
  {
    id: 'partner',
    title: 'Clear Outcome Reporting',
    subtitle: 'Enquiries & ROI, not vanity metrics.',
    icon: 'handshake' as const,
  },
];

export interface ProjectCaseStudy {
  number: string;
  category: string;
  client: string;
  headline: string;
  image: string;
  imageAlt: string;
  primaryMetric: string;
  secondaryMetrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  channels: string[];
}

export const WORK_METRICS = [
  { value: '50+', label: 'Projects' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '5x', label: 'Average Growth' },
];

export const SELECTED_WORK: ProjectCaseStudy[] = [
  {
    number: '01',
    category: 'Brand Growth',
    client: 'Kinetix Footwear',
    headline: 'Repositioning a heritage sneaker drop into a sell-out omnichannel launch.',
    image: s05Work1,
    imageAlt: 'Monochrome low-top sneaker photography on bold vermilion slash',
    primaryMetric: '4.6x Launch ROAS',
    secondaryMetrics: [
      { label: 'Drop Sell-Through', value: '72 hrs' },
      { label: 'Waitlist Signups', value: '38,400' },
      { label: 'Repeat Buyers', value: '34%' },
    ],
    challenge:
      'Kinetix needed to transition from wholesale reliance to a high-margin direct-to-consumer flagship release without diluting brand prestige.',
    solution:
      'We unified teaser short-form reels, VIP early-access email sequences, and precision paid social retargeting around an editorial product identity.',
    channels: ['Brand Strategy', 'Paid Social', 'Email Launch Flows'],
  },
  {
    number: '02',
    category: 'E-Commerce',
    client: 'Sona Acoustics',
    headline: 'Mobile-first product storytelling and checkout funnel overhaul for flagship audio.',
    image: s05Work2,
    imageAlt: 'Smartphone showcasing monochrome wireless headphones product page',
    primaryMetric: '+162% Mobile Conversion',
    secondaryMetrics: [
      { label: 'Cart Recovery', value: '29%' },
      { label: 'Avg. Order Value', value: '+24%' },
      { label: 'Revenue Growth', value: '3.9x YoY' },
    ],
    challenge:
      'High paid traffic volume was bouncing on a slow, generic product detail experience that failed to communicate acoustic craftsmanship.',
    solution:
      'Redesigned the mobile PDP hierarchy, paired interactive comparison blocks with post-click abandoned cart sequences, and scaled high-intent shopping ads.',
    channels: ['CRO & UX', 'Paid Search', 'Lifecycle Email'],
  },
  {
    number: '03',
    category: 'Social Media',
    client: 'Verve Studio',
    headline: 'Building an always-on multi-platform social engine that turns views into inbound pipeline.',
    image: s05Work3,
    imageAlt: 'Dark tactile tiles featuring Instagram, TikTok, LinkedIn, and YouTube logos',
    primaryMetric: '12.4M Organic Views',
    secondaryMetrics: [
      { label: 'Follower Growth', value: '+215%' },
      { label: 'Inbound Enquiries', value: '+140%' },
      { label: 'Engagement Rate', value: '6.8%' },
    ],
    challenge:
      'Inconsistent posting across disconnected social channels left Verve invisible to younger buyers and creative decision-makers.',
    solution:
      'Built a modular content studio workflow producing weekly platform-native edits across TikTok, Reels, LinkedIn thought leadership, and YouTube Shorts.',
    channels: ['Social Strategy', 'Short-Form Video', 'Community Management'],
  },
  {
    number: '04',
    category: 'Digital Marketing',
    client: 'Apex Cloud Systems',
    headline: 'Full-funnel search and paid acquisition scaling qualified B2B pipeline by +124%.',
    image: s05Work4,
    imageAlt: 'Laptop displaying ascending bar chart with +124% growth indicator',
    primaryMetric: '+124% Qualified Leads',
    secondaryMetrics: [
      { label: 'Cost Per Lead', value: '-38%' },
      { label: 'Organic Traffic', value: '+190%' },
      { label: 'SQL Close Rate', value: '27%' },
    ],
    challenge:
      'Rising acquisition costs and stagnant organic rankings capped pipeline velocity across competitive enterprise search terms.',
    solution:
      'Rebuilt technical SEO topic clusters alongside intent-tiered search campaigns and high-converting landing pages wired directly to CRM scoring.',
    channels: ['Technical SEO', 'Search Advertising', 'Analytics & Attribution'],
  },
  {
    number: '05',
    category: 'Email Strategy',
    client: 'Atelier Botanica',
    headline: 'Segmented lifecycle automation turning first-time buyers into multi-year subscribers.',
    image: s05Work5,
    imageAlt: 'Crisp white envelope resting over textured vermilion and charcoal paper',
    primaryMetric: '44% Email Revenue Share',
    secondaryMetrics: [
      { label: 'Open Rate', value: '52.4%' },
      { label: 'Flow Revenue Lift', value: '+210%' },
      { label: 'Churn Reduction', value: '-31%' },
    ],
    challenge:
      'One-size-fits-all weekly blasts caused rising unsubscribes and left 70% of first-time shoppers without a structured second-purchase path.',
    solution:
      'Architected behavior-triggered welcome, replenishment, and VIP win-back journeys with editorial storytelling and zero discount dependency.',
    channels: ['Email Automation', 'Segmentation', 'Editorial Copywriting'],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: string;
  monogramType: 'nova' | 'brightpath' | 'luma' | 'kinetix' | 'sona' | 'atelier';
  impactTag: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sarah-mitchell',
    quote:
      'Hadicpa Network completely transformed our online presence. Their strategy is sharp, creative, and delivers real results.',
    author: 'Sarah Mitchell',
    role: 'Founder, Nova Studio',
    company: 'Nova Studio',
    rating: '5.0',
    monogramType: 'nova',
    impactTag: '+185% Inbound Revenue in 5 Months',
  },
  {
    id: 'david-kim',
    quote:
      'Professional, responsive and incredibly creative. Working with Hadicpa Network has been one of our best business decisions.',
    author: 'David Kim',
    role: 'CEO, BrightPath',
    company: 'BrightPath',
    rating: '5.0',
    monogramType: 'brightpath',
    impactTag: '3.4x Qualified Demo Pipeline',
  },
  {
    id: 'emily-carter',
    quote:
      "They don't just deliver marketing services — they understand your brand. Highly recommend the team at Hadicpa.",
    author: 'Emily Carter',
    role: 'Marketing Lead, Luma',
    company: 'Luma',
    rating: '5.0',
    monogramType: 'luma',
    impactTag: '4.2x Blended Campaign ROAS',
  },
  {
    id: 'marcus-vance',
    quote:
      'Connecting our SEO, paid acquisition, and email retention under one team eliminated wasted spend inside the first 60 days.',
    author: 'Marcus Vance',
    role: 'VP Growth, Kinetix',
    company: 'Kinetix',
    rating: '5.0',
    monogramType: 'kinetix',
    impactTag: '4.6x Product Launch Return',
  },
  {
    id: 'claire-bennett',
    quote:
      'Every creative review feels intentional. Our social channels finally drive measurable sales instead of vanity impressions.',
    author: 'Claire Bennett',
    role: 'Co-Founder, Atelier Botanica',
    company: 'Atelier Botanica',
    rating: '5.0',
    monogramType: 'atelier',
    impactTag: '44% Revenue from Lifecycle Email',
  },
  {
    id: 'daniel-okafor',
    quote:
      'Their reporting clarity and execution speed set them apart from every legacy agency we worked with previously.',
    author: 'Daniel Okafor',
    role: 'Head of Digital, Sona Acoustics',
    company: 'Sona Acoustics',
    rating: '5.0',
    monogramType: 'sona',
    impactTag: '+162% Mobile Conversion Lift',
  },
];

export type FaqTopic = 'services' | 'pricing' | 'timelines';

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
  topic: FaqTopic;
  isExtended?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    topic: 'services',
    question: 'What services does Hadicpa Network offer?',
    answer:
      'Our in-house team delivers three connected services equally: Digital Marketing (strategy, SEO, Google & social ads, landing page CRO, content, and analytics), Email Marketing (newsletters, automated flows, segmentation, and deliverability), and Social Media Marketing (content production, calendars, community replies, and paid social).',
  },
  {
    number: '02',
    topic: 'pricing',
    question: 'How does pricing work—do you show fixed packages?',
    answer:
      'Every business has different channel needs, so every project starts with a short discovery call and receives a custom quote based on selected services, creative volume, and campaign scope—with clear inclusions and zero hidden retainers.',
  },
  {
    number: '03',
    topic: 'pricing',
    question: 'Do I pay for ad spend separately from agency fees?',
    answer:
      'Yes. Your advertising budget is paid directly to Google, Meta, LinkedIn, or TikTok from your own ad account, completely separate from our management fee so you keep full ownership and billing transparency.',
  },
  {
    number: '04',
    topic: 'timelines',
    question: 'How soon will I see results—and do you guarantee rankings?',
    answer:
      'Paid ads and email lifecycle automations typically generate measurable traction within 2 to 4 weeks. SEO and organic social authority compound steadily over 3 to 6+ months. No responsible agency guarantees instant #1 rankings or fixed sales, so we focus on clear testing and qualified enquiries.',
  },
  {
    number: '05',
    topic: 'services',
    question: 'Do you buy email lists or work with our existing tool?',
    answer:
      'We never buy or scrape email lists. We build strictly permission-based subscriber lists with proper authentication (SPF, DKIM, DMARC) and clear unsubscribes, and we can work inside Mailchimp, Klaviyo, Brevo, HubSpot, or ActiveCampaign.',
  },
  {
    number: '06',
    topic: 'timelines',
    question: 'Which platforms and countries do you work with?',
    answer:
      'Headquartered in Denver, CO, we partner with brands worldwide across North America, Europe, the Gulf & MENA, Asia-Pacific, and Latin America—running Instagram, Facebook, LinkedIn, TikTok, YouTube, and Google campaigns with 1-working-day replies.',
    isExtended: true,
  },
  {
    number: '07',
    topic: 'services',
    question: 'What makes Hadicpa Network different from separate freelancers?',
    answer:
      'Instead of hiring three disconnected vendors, our in-house team runs social reach, email nurture, and digital conversion together under one unified plan and one monthly report built around qualified enquiries.',
    isExtended: true,
  },
];
