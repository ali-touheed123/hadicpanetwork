import s02Digital from '../assets/extracted/sections/s02-digital.webp';
import s02Email from '../assets/extracted/sections/s02-email.webp';
import s02Social from '../assets/extracted/sections/s02-social.webp';
import s03HeroLaptop from '../assets/extracted/sections/s03-hero-laptop.webp';
import s03Step1 from '../assets/extracted/sections/s03-step1-discuss.webp';
import s03Step2 from '../assets/extracted/sections/s03-step2-plan.webp';
import s03Step3 from '../assets/extracted/sections/s03-step3-execute.webp';
import s03Step4 from '../assets/extracted/sections/s03-step4-optimize.webp';
import s04Digital from '../assets/extracted/sections/s04-digital.webp';
import s04Email from '../assets/extracted/sections/s04-email.webp';
import s04Social from '../assets/extracted/sections/s04-social.webp';
import s05Work1 from '../assets/extracted/sections/s05-work-1-brand.webp';
import s05Work2 from '../assets/extracted/sections/s05-work-2-ecommerce.webp';
import s05Work3 from '../assets/extracted/sections/s05-work-3-social.webp';
import s05Work4 from '../assets/extracted/sections/s05-work-4-digital.webp';
import s05Work5 from '../assets/extracted/sections/s05-work-5-email.webp';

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
    deliverables: ['Search Engine Optimization (SEO)', 'Paid Search & Paid Social', 'Conversion Rate Optimization', 'Full-Funnel Attribution'],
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
    deliverables: ['Lifecycle Welcome & Nurture Flows', 'Segmented Retention Campaigns', 'A/B Subject & Creative Testing', 'Deliverability & Revenue Tracking'],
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
    deliverables: ['Short-Form Video & Reels Production', 'Editorial Grid & Brand Voice', 'Community Growth & Creator Seeding', 'Social Demand Analytics'],
    outcomeStat: '3.8x Organic Reach & Engagement Lift',
  },
];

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
    title: 'Digital Marketing',
    subtitle: 'Get found. Grow faster.',
    image: s04Digital,
    imageAlt: 'Growth analytics chart on laptop screen',
    iconType: 'chart' as const,
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    subtitle: 'Turn leads into loyal customers.',
    image: s04Email,
    imageAlt: 'Hand holding smartphone with email envelope',
    iconType: 'mail' as const,
  },
  {
    id: 'social-media',
    title: 'Social Media Marketing',
    subtitle: 'Build your brand, reach more people.',
    image: s04Social,
    imageAlt: 'Hand holding smartphone showing social network apps',
    iconType: 'users' as const,
  },
];

export const ADVANTAGE_PILLARS = [
  {
    id: 'data',
    title: 'Data-Driven Strategy',
    subtitle: 'Backed by real insights.',
    icon: 'target' as const,
  },
  {
    id: 'creative',
    title: 'Creative Solutions',
    subtitle: 'Ideas that convert.',
    icon: 'bulb' as const,
  },
  {
    id: 'partner',
    title: 'Dedicated Partner',
    subtitle: 'Your growth is our goal.',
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

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
  isExtended?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    question: 'What services does Hadicpa Network offer?',
    answer:
      'We specialize in connected digital growth across Digital Marketing (SEO & paid acquisition), Email Marketing (lifecycle flows & retention campaigns), Social Media Marketing (creative strategy & short-form production), Brand Strategy, and high-converting Web Development.',
  },
  {
    number: '02',
    question: 'How do you measure success?',
    answer:
      'We track revenue-tied metrics rather than vanity numbers: qualified enquiries, customer acquisition cost (CAC), return on ad spend (ROAS), email-attributed revenue, organic search pipeline, and repeat customer retention—shared in transparent monthly reporting.',
  },
  {
    number: '03',
    question: 'How long does it take to see results?',
    answer:
      'Paid media and email lifecycle optimizations typically show measurable traction within 2 to 4 weeks. Compounding channels like SEO, organic social authority, and brand positioning build strong momentum over 60 to 90 days.',
  },
  {
    number: '04',
    question: 'Can you work with small businesses?',
    answer:
      'Yes. We partner with ambitious small businesses, emerging DTC brands, and scaling B2B teams. Our modular retainers let you start with your highest-leverage channel and expand into a connected multi-channel strategy as you grow.',
  },
  {
    number: '05',
    question: 'What makes Hadicpa Network different?',
    answer:
      'Instead of siloed freelancers or generic templates, we unite brand storytelling, performance media, and lifecycle retention under one cohesive strategy—ensuring every touchpoint reinforces the next.',
  },
  {
    number: '06',
    question: 'Do you handle creative production and copywriting?',
    answer:
      'Completely. From editorial visual direction, ad creative testing, and email design to landing page copywriting, our in-house team handles strategy and execution end to end.',
    isExtended: true,
  },
  {
    number: '07',
    question: 'What does onboarding look like after our first call?',
    answer:
      'Within the first 10 days we audit your current channels, analytics, and customer journey, present a clear 90-day roadmap in our Strategize session, and begin campaign production immediately upon sign-off.',
    isExtended: true,
  },
];
