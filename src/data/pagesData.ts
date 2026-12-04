const s02Digital = 'https://hadicpanetwork.com/media/assets/extracted/sections/s02-digital.webp';
const s02Email = 'https://hadicpanetwork.com/media/assets/extracted/sections/s02-email.webp';
const s02Social = 'https://hadicpanetwork.com/media/assets/extracted/sections/s02-social.webp';
const s04Digital = 'https://hadicpanetwork.com/media/assets/extracted/sections/s04-digital.webp';
const s04Email = 'https://hadicpanetwork.com/media/assets/extracted/sections/s04-email.webp';
const s04Social = 'https://hadicpanetwork.com/media/assets/extracted/sections/s04-social.webp';

export interface ServicePillarDetail {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ServicePageData {
  slug: '/services/digital-marketing' | '/services/email-marketing' | '/services/social-media-marketing';
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  lead: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  metrics: { value: string; label: string }[];
  pillars: ServicePillarDetail[];
  interactiveHeading: string;
  interactiveSubtext: string;
  interactiveTabs: {
    id: string;
    label: string;
    kicker: string;
    title: string;
    summary: string;
    bullets: string[];
  }[];
  transparencyHeading: string;
  transparencyBody: string;
  tools: string[];
  featuredCaseNumber: string;
  faqNumbers: string[];
}

export const SERVICE_PAGES: Record<ServicePageData['slug'], ServicePageData> = {
  '/services/digital-marketing': {
    slug: '/services/digital-marketing',
    eyebrow: '01 / DIGITAL MARKETING',
    headlineTop: 'Capture active demand.',
    headlineAccent: 'Turn clicks into enquiries.',
    lead: 'We build search visibility, run intent-driven paid campaigns, sharpen landing page conversion, and wire accurate analytics across the US and Gulf.',
    image: s02Digital,
    imageAlt: 'Monochrome architectural skyline representing high-intent search visibility',
    secondaryImage: s04Digital,
    metrics: [
      { value: '+148%', label: 'Qualified pipeline in 6 months' },
      { value: '-38%', label: 'Average cost per enquiry' },
      { value: '100%', label: 'Direct client-owned ad accounts' },
    ],
    pillars: [
      {
        number: '01',
        title: 'Strategy & Channel Audits',
        summary:
          'Diagnose wasted ad spend, keyword gaps, and funnel drop-offs before launching new campaigns.',
        deliverables: [
          'Competitor & market demand mapping (US & GCC)',
          '90-day prioritized channel execution roadmap',
          'Weekly lead-quality tracking & budget pacing',
        ],
      },
      {
        number: '02',
        title: 'Technical & Local SEO',
        summary:
          'Build compounding organic authority across technical structure, service clusters, and local map visibility.',
        deliverables: [
          'Core Web Vitals, crawl health & schema architecture',
          'High-intent service & comparison landing content',
          'Local SEO & multi-city profile optimization',
        ],
      },
      {
        number: '03',
        title: 'Paid Search, Meta & LinkedIn Ads',
        summary:
          'Target ready-to-buy queries and decision-makers with structured creative testing and clean attribution.',
        deliverables: [
          'Google Search & Shopping campaign structuring',
          'Paid social acquisition & retargeting audiences',
          'Clear separation between fee and ad spend',
        ],
      },
      {
        number: '04',
        title: 'Landing Page CRO & GA4 Tracking',
        summary:
          'Fix leaky landing pages and ensure every booked call, form, and WhatsApp click tracks cleanly.',
        deliverables: [
          'GA4, Google Tag Manager & server/conversion events',
          'Wireframe & copy improvements for key lead pages',
          'Outcome-focused monthly reporting without vanity charts',
        ],
      },
    ],
    interactiveHeading: 'How Your First 90 Days Unfold',
    interactiveSubtext: 'Inspect each rollout stage from technical foundation to scalable enquiry growth.',
    interactiveTabs: [
      {
        id: 'month-1',
        label: 'Days 1–30 · Foundation & Audit',
        kicker: 'PHASE 01 / CLEAN TRACKING',
        title: 'Audit tracking, stop wasted spend, launch core campaigns.',
        summary:
          'We verify GA4, Tag Manager, and call/form events first so every dollar invested from day one measures real enquiries.',
        bullets: [
          'Full SEO crawl, keyword intent cluster map & ad account audit',
          'GA4 + GTM conversion setup across quote, call & WhatsApp events',
          'High-intent Google Search & core landing page launch',
        ],
      },
      {
        id: 'month-2',
        label: 'Days 31–60 · Optimization & CRO',
        kicker: 'PHASE 02 / CONVERSION LIFT',
        title: 'Prune low-intent queries and tighten landing conversion.',
        summary:
          'Real search query and heatmap signals show what buyers respond to—we cut non-converting clicks and test sharper offers.',
        bullets: [
          'Negative keyword sculpting & ad creative A/B iteration',
          'Landing page headline, proof placement & form friction fixes',
          'Paid retargeting aligned with Email & Social touchpoints',
        ],
      },
      {
        id: 'month-3',
        label: 'Days 61–90 · Scale What Converts',
        kicker: 'PHASE 03 / COMPOUNDING PIPELINE',
        title: 'Scale winning ad sets as organic authority compounds.',
        summary:
          'Paid channels expand into proven keywords and regions while SEO content begins capturing non-paid bottom-funnel demand.',
        bullets: [
          'Budget reallocation toward lowest cost-per-qualified-enquiry',
          'Expanded service-cluster & regional SEO authority pages',
          'Clear Q2 roadmap tied to SQL close rate and pipeline return',
        ],
      },
    ],
    transparencyHeading: 'Client-Owned Ad Spend & Ethical Expectations',
    transparencyBody:
      'Your advertising budget is billed directly by Google, Meta, LinkedIn, or TikTok on your own ad account—completely separate from our management fee. And because search algorithms evolve constantly, we focus on measurable testing and qualified enquiries rather than fake "#1 overnight" guarantees.',
    tools: ['Google Ads', 'Google Analytics 4', 'Search Console', 'Tag Manager', 'SEMrush'],
    featuredCaseNumber: '04',
    faqNumbers: ['01', '03', '04'],
  },

  '/services/email-marketing': {
    slug: '/services/email-marketing',
    eyebrow: '02 / EMAIL MARKETING',
    headlineTop: 'Turn enquiries into',
    headlineAccent: 'long-term customers.',
    lead: 'From clean SPF/DKIM/DMARC deliverability to automated welcome, nurture, and retention flows—every email is permission-based and built to convert.',
    image: s02Email,
    imageAlt: 'Monochrome laptop screen displaying an email envelope icon',
    secondaryImage: s04Email,
    metrics: [
      { value: '44%', label: 'Client revenue from lifecycle flows' },
      { value: '52.4%', label: 'Average automated open rate' },
      { value: '0%', label: 'Purchased or scraped lists—ever' },
    ],
    pillars: [
      {
        number: '01',
        title: 'Deliverability & Domain Authentication',
        summary:
          'Ensure campaigns land in primary inboxes with clean sender reputation and DNS alignment.',
        deliverables: [
          'SPF, DKIM & DMARC verification and domain warming',
          'Bounce, spam-complaint & sunsetting list hygiene',
          'Platform audits inside Klaviyo, Mailchimp, HubSpot or Brevo',
        ],
      },
      {
        number: '02',
        title: 'Automated Lifecycle Flows',
        summary:
          'Set up behavior-triggered sequences that follow up automatically while your team focuses on delivery.',
        deliverables: [
          'Welcome & lead-magnet onboarding sequences',
          'Browse & abandoned-cart recovery journeys',
          'Post-purchase replenishment & customer win-back flows',
        ],
      },
      {
        number: '03',
        title: 'Editorial Campaigns & Newsletters',
        summary:
          'Consistent product launches, offers, and educational notes written with clean editorial restraint.',
        deliverables: [
          'Monthly campaign calendar & offer sequencing',
          'Responsive modular templates built for mobile reading',
          'A/B tested subject lines, timing & CTA hierarchy',
        ],
      },
      {
        number: '04',
        title: 'Behavioral Segmentation & Attribution',
        summary:
          'Stop blasting identical messages to everyone—segment buyers, leads, and VIP accounts cleanly.',
        deliverables: [
          'Engagement, purchase-history & intent tier segments',
          'Revenue-per-recipient & click-to-booking reporting',
          'List growth capture syncing with Paid & Social traffic',
        ],
      },
    ],
    interactiveHeading: 'Automated Flows We Build & Maintain',
    interactiveSubtext: 'Select any automation flow to review its trigger, goal, and deliverables.',
    interactiveTabs: [
      {
        id: 'welcome',
        label: 'Welcome & Lead Nurture',
        kicker: 'FLOW 01 / FIRST IMPRESSION',
        title: 'Convert new signups and quote leads while interest is highest.',
        summary:
          'Delivered within minutes of form or popup signup to build trust, answer key objections, and guide visitors to a booked call or first order.',
        bullets: [
          '3–5 tailored touchpoints spaced across the first 14 days',
          'Social proof, FAQ clarity & direct call/booking CTA',
          'Branching logic once a prospect replies or books',
        ],
      },
      {
        id: 'recovery',
        label: 'Cart & Enquiry Recovery',
        kicker: 'FLOW 02 / REVENUE RESCUE',
        title: 'Recover high-intent shoppers and unfinished applications cleanly.',
        summary:
          'Timed reminders addressing shipping, timeline, or scope hesitation without training customers to wait for steep discounts.',
        bullets: [
          '1-hour, 24-hour & 72-hour behavior-aware reminders',
          'Dynamic product or service-block personalization',
          'Suppresses buyers immediately after checkout or booking',
        ],
      },
      {
        id: 'retention',
        label: 'Repeat Buyer & Win-Back',
        kicker: 'FLOW 03 / LIFETIME VALUE',
        title: 'Increase second orders and re-activate quiet past clients.',
        summary:
          'Structured check-ins timed to natural product replenishment or service renewal cycles.',
        bullets: [
          'VIP loyalty early-access drops & educational usage tips',
          '60/90-day sunsetting & clean re-permission sequence',
          'Protects sender score while lifting repeat purchase rate',
        ],
      },
    ],
    transparencyHeading: 'Strictly Permission-Based Subscriber Lists',
    transparencyBody:
      'We never purchase, rent, or scrape email lists. Every subscriber receives verified opt-in communication with proper SPF/DKIM/DMARC domain authentication and working one-click unsubscribe links inside your own Klaviyo, Mailchimp, HubSpot, Brevo, or ActiveCampaign workspace.',
    tools: ['Klaviyo', 'Mailchimp', 'HubSpot', 'Brevo', 'ActiveCampaign'],
    featuredCaseNumber: '05',
    faqNumbers: ['01', '05', '02'],
  },

  '/services/social-media-marketing': {
    slug: '/services/social-media-marketing',
    eyebrow: '03 / SOCIAL MEDIA MARKETING',
    headlineTop: 'Build presence.',
    headlineAccent: 'Create real demand.',
    lead: 'Cohesive creative production, editorial calendars, community management, and paid social amplification across the platforms your US and Gulf buyers use daily.',
    image: s02Social,
    imageAlt: 'Smartphone displaying Instagram, TikTok, LinkedIn, and YouTube platforms',
    secondaryImage: s04Social,
    metrics: [
      { value: '12.4M', label: 'Organic views scaled for Verve' },
      { value: '3.8x', label: 'Engagement & profile discovery lift' },
      { value: '+140%', label: 'Inbound enquiries from social' },
    ],
    pillars: [
      {
        number: '01',
        title: 'Channel Strategy & Positioning',
        summary:
          'Align profile architecture, content pillars, and visual tone before a single post goes live.',
        deliverables: [
          'Audience voice, visual system & bio/link optimization',
          'Platform-specific content pillars tied to business goals',
          'Competitor creative audit across US & GCC markets',
        ],
      },
      {
        number: '02',
        title: 'Creative & Short-Form Production',
        summary:
          'Produce thumb-stopping Reels, TikToks, carousels, and clean editorial graphics built for watch-time.',
        deliverables: [
          'Hook-driven vertical video scripts, cuts & captions',
          'Educational & case-proof LinkedIn and Instagram carousels',
          'Clean brand motion graphics & photography curation',
        ],
      },
      {
        number: '03',
        title: 'Approval Calendars & Community Replies',
        summary:
          'Nothing goes live without your sign-off—paired with active comment and DM response workflows.',
        deliverables: [
          'Monthly visual publishing calendar with clear sign-off',
          'Active comment moderation & timely DM enquiry triage',
          'Hand-off to WhatsApp, Email, or Discovery Call funnels',
        ],
      },
      {
        number: '04',
        title: 'Paid Social Amplification',
        summary:
          'Turn top-performing organic creative into targeted Meta, LinkedIn, and TikTok acquisition campaigns.',
        deliverables: [
          'Creative fatigue testing & lookalike audience scaling',
          'Retargeting sequences synced with website visitors',
          'Transparent platform ad spend reporting monthly',
        ],
      },
    ],
    interactiveHeading: 'Platform Playbooks We Manage',
    interactiveSubtext: 'Select a platform below to see how we tailor creative format and conversion path.',
    interactiveTabs: [
      {
        id: 'instagram-tiktok',
        label: 'Instagram & TikTok',
        kicker: 'DISCOVERY / SHORT-FORM VIDEO',
        title: 'Reels, UGC storytelling & story sequences that spark DMs.',
        summary:
          'Fast-paced hooks, behind-the-scenes proof, and crisp product demos designed for organic discovery and Meta/TikTok ad creative.',
        bullets: [
          'Weekly short-form vertical edits & carousel breakdowns',
          'Interactive Stories driving link clicks & DM keyword replies',
          'Top-performing posts promoted via direct client ad account',
        ],
      },
      {
        id: 'linkedin',
        label: 'LinkedIn B2B',
        kicker: 'AUTHORITY / DECISION-MAKERS',
        title: 'Founder positioning & proof posts for US and Gulf buyers.',
        summary:
          'Turn team expertise and case outcomes into credible authority that supports outbound outreach and inbound demo calls.',
        bullets: [
          'Executive thought-leadership & concise document carousels',
          'Role & industry targeted LinkedIn Paid amplification',
          'Direct alignment with B2B landing pages and email nurture',
        ],
      },
      {
        id: 'youtube-facebook',
        label: 'YouTube & Facebook',
        kicker: 'EVERGREEN / COMMUNITY',
        title: 'YouTube Shorts, explainers & high-reach local targeting.',
        summary:
          'Searchable explainer assets and multi-location social reach connecting directly to quote and booking pages.',
        bullets: [
          'YouTube Shorts repurposing alongside structured title SEO',
          'Local & regional Facebook community and retargeting ads',
          'Monthly attribution tying social views to website enquiries',
        ],
      },
    ],
    transparencyHeading: 'Connected Organic Reach & Direct Paid Budgets',
    transparencyBody:
      'Organic social content builds brand affinity and inbound trust, while optional paid social amplification budgets on Meta, LinkedIn, or TikTok are paid directly by you to the ad networks—never marked up behind management retainers.',
    tools: ['Meta Business Suite', 'TikTok Ads', 'LinkedIn Ads', 'YouTube Studio', 'Buffer'],
    featuredCaseNumber: '03',
    faqNumbers: ['01', '06', '03'],
  },
};

export const LEGAL_PAGE_CONTENT = {
  privacy: {
    eyebrow: 'LEGAL / PRIVACY',
    headlineTop: 'Privacy',
    headlineAccent: 'Policy.',
    lead: 'How Hadicpa Network LLC collects, protects, and handles enquiry and subscriber information transparently.',
    sections: [
      {
        title: '01. Information We Collect',
        body: 'We collect only the contact and business details you voluntarily submit through our Get a Free Quote, Book a Discovery Call, Contact Us, and newsletter forms (such as your name, work email, phone/WhatsApp number, company name, selected services, and project goals).',
      },
      {
        title: '02. How We Use Your Details',
        body: 'Submitted details are used strictly to prepare custom service proposals, schedule requested discovery calls, reply to enquiries within one working day (Monday to Friday, 10:00–18:00), or deliver marketing notes you explicitly opted into.',
      },
      {
        title: '03. Permission-Based Communications & Zero Data Resale',
        body: 'Hadicpa Network LLC never buys, scrapes, sells, or rents contact lists. Client email campaigns run strictly on permission-based lists with proper SPF, DKIM, and DMARC domain authentication and working unsubscribe links.',
      },
      {
        title: '04. Data Retention & Removal Requests',
        body: 'You may request access, updates, or permanent removal of your contact details at any time by writing directly to haiderhai@hadicpanetwork.com or contacting our Denver headquarters.',
      },
    ],
  },
  terms: {
    eyebrow: 'LEGAL / TERMS',
    headlineTop: 'Terms &',
    headlineAccent: 'Conditions.',
    lead: 'Clear expectations covering custom engagement scope, client-owned ad accounts, and ethical reporting.',
    sections: [
      {
        title: '01. Scope of Services',
        body: 'All engagements across Digital Marketing, Email Marketing, and Social Media Marketing are governed by mutually reviewed custom proposals specifying deliverables, monthly output, and target markets worldwide.',
      },
      {
        title: '02. Advertising Spend Separation',
        body: 'Media budgets for Google, Meta, LinkedIn, and TikTok are paid directly by the client to those advertising platforms using client-owned billing accounts. Platform ad spend is strictly separate from Hadicpa Network LLC management fees.',
      },
      {
        title: '03. Ethical Performance Commitments',
        body: 'Because search engines and social media algorithms evolve independently outside agency control, Hadicpa Network LLC does not make guarantees of fixed rankings or guaranteed sales figures. We commit to disciplined strategy, verified tracking, and measurable enquiry optimization.',
      },
      {
        title: '04. Intellectual Property & Account Ownership',
        body: 'Clients retain ownership of their ad accounts, analytics properties, email subscriber lists, and approved brand creative assets created under paid engagements.',
      },
    ],
  },
} as const;
