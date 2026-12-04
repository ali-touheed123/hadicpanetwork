import { useRef } from 'react';
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react';
import { SubpageHero } from '../components/SubpageHero';
import type { AppRoute } from '../lib/routing';
import { useSubpageMotion } from '../lib/useSubpageMotion';

interface NotFoundPageProps {
  attemptedPath: string;
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
}

const HELPFUL_DESTINATIONS: {
  route: AppRoute;
  tag: string;
  title: string;
  desc: string;
}[] = [
  {
    route: '/',
    tag: '01 · HOME',
    title: 'Hadicpa Network Overview',
    desc: 'Explore our connected Digital, Email, and Social growth system.',
  },
  {
    route: '/services/digital-marketing',
    tag: '02 · SERVICE',
    title: 'Digital Marketing, SEO & Paid Ads',
    desc: 'High-intent acquisition with direct platform ad spend transparency.',
  },
  {
    route: '/services/email-marketing',
    tag: '03 · SERVICE',
    title: 'Email Marketing & Automation',
    desc: 'Deliverability engineering and Klaviyo/HubSpot lifecycle flows.',
  },
  {
    route: '/services/social-media-marketing',
    tag: '04 · SERVICE',
    title: 'Social Media & Content Production',
    desc: 'Short-form video, editorial calendars, and paid social creative.',
  },
  {
    route: '/pricing',
    tag: '05 · SCOPE',
    title: 'Custom Pricing & Scope Builder',
    desc: 'Build a bespoke scope tailored to your channels and target markets.',
  },
  {
    route: '/contact',
    tag: '06 · CONNECT',
    title: 'Contact & Book a Discovery Call',
    desc: 'Request a custom quote or schedule a 25-minute call with our team.',
  },
];

export function NotFoundPage({
  attemptedPath,
  onNavigateRoute,
  onOpenQuote,
}: NotFoundPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useSubpageMotion(pageRef, '/404');

  return (
    <div ref={pageRef} className="w-full bg-[#F3EDE6] text-[#171717]">
      <SubpageHero
        eyebrow="ERROR 404 · ROUTE NOT FOUND"
        breadcrumbLabel="404 Not Found"
        headlineTop="This page wandered"
        headlineAccent="off the map."
        lead={`We could not find "${attemptedPath || '/unknown'}". You can return to the main showcase or jump directly to any active Hadicpa Network destination below.`}
        ctaLabel="Back to Home"
        onCtaClick={() => onNavigateRoute('/')}
        secondaryCtaLabel="Get a Free Quote"
        onSecondaryCtaClick={() => onOpenQuote('404 Recovery Enquiry')}
        activeNav=""
        currentRoute="/404"
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
        rightVisual={
          <div className="relative w-full max-w-[340px] border border-white/15 bg-[#191714]/90 p-7 text-left shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#DD5036]">
              <span>STATUS CODE</span>
              <Compass className="w-4 h-4 text-[#DD5036]" />
            </div>
            <div className="mt-3 font-editorial text-[76px] font-bold leading-none text-[#F3EDE6] tabular-nums">
              404
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#EAE3DB]/75">
              Requested URL <span className="font-mono text-[#F3EDE6] break-all">{attemptedPath}</span> does not match an active page.
            </p>
            <button
              type="button"
              onClick={() => onNavigateRoute('/contact')}
              className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#DD5036] hover:underline cursor-pointer"
            >
              <span>Message Our Denver Team</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        }
      />

      <section
        aria-label="Available Pages"
        className="w-full px-5 sm:px-8 lg:px-[2.75%] py-14 sm:py-20"
      >
        <div
          data-reveal-section
          className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b-2 border-[#141414]"
        >
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              SITE DIRECTORY
            </span>
            <h2 className="mt-2 font-editorial text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-tight text-[#141414]">
              Where would you like to go next?
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigateRoute('/')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13px] font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#141414]/15">
          {HELPFUL_DESTINATIONS.map((dest) => (
            <a
              key={dest.route}
              href={dest.route}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute(dest.route);
              }}
              data-reveal-item
              className="group p-6 sm:p-7 border-b md:border-r border-[#141414]/12 hover:bg-[#EAE3DB]/65 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#DD5036]">
                  {dest.tag}
                </div>
                <h3 className="mt-2 font-editorial text-[21px] font-bold text-[#141414] group-hover:text-[#DD5036] transition-colors">
                  {dest.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#171717]/75">
                  {dest.desc}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#141414] group-hover:text-[#DD5036]">
                <span>Open Page</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
