import { useEffect } from 'react';
import { AGENCY_META, FAQ_ITEMS, PROCESS_STEPS } from '../data/landingData';
import type { AppRoute } from './routing';

interface PageSeoConfig {
  title: string;
  description: string;
  schemaType:
    | 'WebPage'
    | 'AboutPage'
    | 'ContactPage'
    | 'CollectionPage'
    | 'Service';
  breadcrumbName: string;
  serviceName?: string;
  serviceDescription?: string;
  includeFaq?: boolean;
  includeProcess?: boolean;
}

const SITE_ORIGIN = 'https://hadicpanetwork.com';

export const PAGE_SEO: Record<AppRoute, PageSeoConfig> = {
  '/': {
    title: 'Hadicpa Network — Global Digital, Email & Social Marketing Agency',
    description:
      'Headquartered in Denver, CO, Hadicpa Network LLC helps brands worldwide generate qualified enquiries through connected Digital, Email, and Social Media Marketing.',
    schemaType: 'WebPage',
    breadcrumbName: 'Home',
    includeFaq: true,
    includeProcess: true,
  },
  '/services/digital-marketing': {
    title: 'Digital Marketing, SEO & Paid Ads | Hadicpa Network',
    description:
      'Technical and local SEO, Google & Meta paid ads, landing page CRO, and GA4 tracking. Ad spend goes directly to platforms with clear ROI reporting.',
    schemaType: 'Service',
    breadcrumbName: 'Digital Marketing',
    serviceName: 'Digital Marketing (SEO, Paid Ads, CRO & Analytics)',
    serviceDescription:
      'Search strategy, technical and local SEO, Google & Meta paid acquisition, landing page conversion optimization, and GA4 tracking for brands worldwide.',
    includeFaq: true,
  },
  '/services/email-marketing': {
    title: 'Email Marketing & Automation Agency | Hadicpa Network',
    description:
      'Deliverability setup, permission-based campaigns, and automated welcome, nurture, and cart-recovery flows across Klaviyo, Mailchimp, and HubSpot.',
    schemaType: 'Service',
    breadcrumbName: 'Email Marketing',
    serviceName: 'Email Marketing & Lifecycle Automation',
    serviceDescription:
      'Permission-based newsletters, automated welcome/nurture/cart-recovery flows, list segmentation, and SPF/DKIM/DMARC deliverability engineering.',
    includeFaq: true,
  },
  '/services/social-media-marketing': {
    title: 'Social Media Marketing Agency | Hadicpa Network',
    description:
      'Full-service creative production, short-form video, editorial calendars, community management, and paid social across Instagram, LinkedIn, TikTok & YouTube.',
    schemaType: 'Service',
    breadcrumbName: 'Social Media Marketing',
    serviceName: 'Social Media Marketing & Content Production',
    serviceDescription:
      'Multi-platform social strategy, reels and carousels, approved publishing calendars, community management, and paid social amplification.',
    includeFaq: true,
  },
  '/about': {
    title: 'About Hadicpa Network LLC — Global Marketing Squad (Denver HQ)',
    description:
      'One in-house marketing squad headquartered in Denver, CO replacing three disconnected vendors for E-Commerce, B2B, SaaS, and service teams worldwide.',
    schemaType: 'AboutPage',
    breadcrumbName: 'About Us',
    includeProcess: true,
  },
  '/pricing': {
    title: 'Custom Pricing & Engagement Scope | Hadicpa Network',
    description:
      'Transparent custom proposals tailored to your selected channels, creative output, and target countries worldwide—with ad spend paid directly to platforms.',
    schemaType: 'WebPage',
    breadcrumbName: 'Pricing',
    includeFaq: true,
  },
  '/work': {
    title: 'Selected Work & Client Case Studies | Hadicpa Network',
    description:
      'Verified growth outcomes across Brand Growth, E-Commerce, Social Media, Digital Marketing, and Email Strategy—averaging 5x client growth.',
    schemaType: 'CollectionPage',
    breadcrumbName: 'Our Work',
  },
  '/contact': {
    title: 'Contact & Book a Discovery Call | Hadicpa Network LLC',
    description:
      'Request a custom quote or book a 25-minute discovery call. Reach us at +1 747-345-8905, WhatsApp, email, or Microsoft Teams—replies within 1 working day.',
    schemaType: 'ContactPage',
    breadcrumbName: 'Contact Us',
    includeFaq: true,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Hadicpa Network LLC',
    description:
      'How Hadicpa Network LLC collects, protects, and uses enquiry data responsibly with strictly permission-based marketing communications.',
    schemaType: 'WebPage',
    breadcrumbName: 'Privacy Policy',
  },
  '/terms': {
    title: 'Terms & Conditions | Hadicpa Network LLC',
    description:
      'Service scope, separate client-owned ad spend, ethical transparency commitments, and client terms for Hadicpa Network LLC.',
    schemaType: 'WebPage',
    breadcrumbName: 'Terms & Conditions',
  },
  '/admin': {
    title: 'Admin Console | Hadicpa Network LLC',
    description: 'Private operations console for Hadicpa Network team.',
    schemaType: 'WebPage',
    breadcrumbName: 'Admin Console',
  },
  '/404': {
    title: '404 — Page Not Found | Hadicpa Network LLC',
    description: 'The requested page could not be found on Hadicpa Network.',
    schemaType: 'WebPage',
    breadcrumbName: 'Page Not Found',
  },
};

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function buildRouteJsonLd(route: AppRoute, config: PageSeoConfig) {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : SITE_ORIGIN;
  const pageUrl = `${origin}${route === '/' ? '/' : route}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'ProfessionalService',
      '@id': `${origin}/#organization`,
      name: AGENCY_META.legalName,
      alternateName: AGENCY_META.brandName,
      url: origin,
      email: AGENCY_META.email,
      telephone: '+1-747-345-8905',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1500 N GRANT STE 5328',
        addressLocality: 'Denver',
        addressRegion: 'CO',
        postalCode: '80203',
        addressCountry: 'US',
      },
      areaServed: ['Worldwide', 'North America', 'Europe', 'Gulf & MENA', 'Asia-Pacific'],
      openingHours: 'Mo-Fr 10:00-18:00',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement:
        route === '/'
          ? [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${origin}/`,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${origin}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: config.breadcrumbName,
                item: pageUrl,
              },
            ],
    },
  ];

  if (config.schemaType === 'Service' && config.serviceName) {
    graph.push({
      '@type': 'Service',
      name: config.serviceName,
      description: config.serviceDescription,
      url: pageUrl,
      provider: { '@id': `${origin}/#organization` },
      areaServed: ['Worldwide', 'North America', 'Europe', 'Gulf & MENA', 'Asia-Pacific'],
      serviceType: config.breadcrumbName,
    });
  } else {
    graph.push({
      '@type': config.schemaType,
      name: config.title,
      description: config.description,
      url: pageUrl,
      isPartOf: { '@id': `${origin}/#organization` },
    });
  }

  if (config.includeFaq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (config.includeProcess) {
    graph.push({
      '@type': 'HowTo',
      name: 'How Hadicpa Network Delivers Connected Marketing Growth',
      description: 'Our 4-step process uniting Digital, Email, and Social Media Marketing.',
      step: PROCESS_STEPS.map((step, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: step.title,
        text: step.description,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function usePageSeo(route: AppRoute) {
  useEffect(() => {
    const config = PAGE_SEO[route] ?? PAGE_SEO['/'];
    const origin = window.location.origin || SITE_ORIGIN;
    const canonicalUrl = `${origin}${route === '/' ? '/' : route}`;

    document.title = config.title;
    upsertMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      route === '/admin' || route === '/404' ? 'noindex, nofollow' : 'index, follow'
    );
    upsertMetaTag('meta[name="description"]', 'name', 'description', config.description);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', config.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      config.description
    );
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      config.description
    );

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    let ldScript = document.getElementById('hadicpa-route-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'hadicpa-route-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(buildRouteJsonLd(route, config));
  }, [route]);
}
