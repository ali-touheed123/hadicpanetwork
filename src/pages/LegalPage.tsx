import { useRef } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SubpageHero } from '../components/SubpageHero';
import { AGENCY_META } from '../data/landingData';
import { LEGAL_PAGE_CONTENT } from '../data/pagesData';
import type { AppRoute } from '../lib/routing';
import { useSubpageMotion } from '../lib/useSubpageMotion';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
}

export function LegalPage({
  type,
  onNavigateRoute,
  onOpenQuote,
}: LegalPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const content = LEGAL_PAGE_CONTENT[type];
  const currentRoute: AppRoute = type === 'privacy' ? '/privacy-policy' : '/terms';

  useSubpageMotion(pageRef, currentRoute);

  return (
    <div ref={pageRef} className="w-full bg-[#F3EDE6] text-[#171717]">
      <SubpageHero
        eyebrow={content.eyebrow}
        breadcrumbLabel={type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
        headlineTop={content.headlineTop}
        headlineAccent={content.headlineAccent}
        lead={content.lead}
        activeNav="home"
        currentRoute={currentRoute}
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
      />

      <section
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] pt-12 sm:pt-16 pb-16 sm:pb-24"
      >
        <div className="max-w-[840px] border-t-2 border-[#141414]">
          {content.sections.map((section) => (
            <article
              key={section.title}
              data-reveal-item
              className="py-7 border-b border-[#171717]/15"
            >
              <h2 className="text-[19px] font-extrabold text-[#141414]">{section.title}</h2>
              <p className="mt-2.5 text-[15.5px] leading-[1.68] text-[#171717]/82">
                {section.body}
              </p>
            </article>
          ))}

          <div
            data-reveal-item
            className="mt-10 pt-6 border-t-2 border-[#DD5036] flex flex-col gap-2 text-[14px] text-[#171717]/85"
          >
            <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
              REGISTERED ENTITY DETAILS
            </div>
            <div className="font-bold text-[#141414] text-[16px]">{AGENCY_META.legalName}</div>
            <div className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#DD5036]" />
              <span>{AGENCY_META.address}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#DD5036]" />
              <a href={AGENCY_META.emailHref} className="underline decoration-[#DD5036]">
                {AGENCY_META.email}
              </a>
            </div>
            <div className="inline-flex items-center gap-2 tabular-nums">
              <Phone className="w-4 h-4 text-[#DD5036]" />
              <span>{AGENCY_META.phoneDisplay}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
