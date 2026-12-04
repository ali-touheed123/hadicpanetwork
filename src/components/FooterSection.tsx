import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
} from 'lucide-react';
const s09GrowBigger = 'https://cdn.hadicpanetwork.com/assets/extracted/sections/s09-grow-bigger.webp';
import { AGENCY_META } from '../data/landingData';
import { submitLead } from '../lib/leadCapture';
import { serviceTitleToRoute, type AppRoute } from '../lib/routing';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigateRoute?: (route: AppRoute) => void;
  onSelectService: (serviceLabel: string) => void;
  onOpenPricing: () => void;
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

const FOOTER_BRAND_LETTERS = ['H', 'A', 'D', 'I', 'C', 'P', 'A'];

export function FooterSection({
  onNavigateSection,
  onNavigateRoute,
  onSelectService,
  onOpenPricing,
  onOpenQuote,
  onBookCall,
  onOpenLegal,
}: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement>(null);
  const networkRef = useRef<HTMLSpanElement>(null);

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: footer,
          start: 'top 84%',
          once: true,
          refreshPriority: 1,
        },
      });

      tl.from('[data-s09-col]', {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
      }).from(
        '[data-s09-grow-bigger]',
        { y: 14, opacity: 0, duration: 0.5 },
        '-=0.3'
      );

      // Monumental bottom wordmark: fast pop-up + sustained up-and-down elastic bounce
      const wordmarkWrap = wordmarkWrapRef.current;
      const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
      const dot = dotRef.current;
      const network = networkRef.current;

      if (wordmarkWrap && letters.length && dot && network) {
        const popTl = gsap.timeline({
          scrollTrigger: {
            trigger: wordmarkWrap,
            start: 'top 94%',
            toggleActions: 'play none none reset',
            refreshPriority: 1,
          },
        });

        popTl
          .fromTo(
            letters,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.14,
              stagger: 0.024,
              ease: 'power1.out',
            },
            0
          )
          .fromTo(
            letters,
            { y: 92, scaleY: 0.86 },
            {
              y: 0,
              scaleY: 1,
              duration: 1.65,
              stagger: 0.032,
              ease: 'elastic.out(1.2, 0.3)',
              force3D: true,
            },
            0
          )
          .fromTo(
            dot,
            { opacity: 0 },
            { opacity: 1, duration: 0.12, ease: 'power1.out' },
            0.06
          )
          .fromTo(
            dot,
            { y: 124, scaleX: 0.84, scaleY: 1.24 },
            {
              y: 0,
              scaleX: 1,
              scaleY: 1,
              duration: 1.85,
              ease: 'elastic.out(1.38, 0.25)',
              force3D: true,
            },
            0.06
          )
          .fromTo(
            network,
            { opacity: 0 },
            { opacity: 1, duration: 0.16, ease: 'power1.out' },
            0.08
          )
          .fromTo(
            network,
            { y: 40 },
            {
              y: 0,
              duration: 1.35,
              ease: 'elastic.out(1.05, 0.36)',
              force3D: true,
            },
            0.08
          );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setIsSubscribing(true);
    try {
      await submitLead({
        type: 'newsletter',
        email: trimmed,
        sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/',
        context: 'Footer Newsletter',
      });
      setStatus('success');
      setMessage(`Subscribed ${trimmed} to Hadicpa insights.`);
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Could not subscribe right now. Please try again shortly.');
    } finally {
      setIsSubscribing(false);
    }
  };

  const quickLinks: { label: string; route?: AppRoute; target: string }[] = [
    { label: 'Home', route: '/', target: 'top' },
    { label: 'Services', route: '/services/digital-marketing', target: 'services' },
    { label: 'Pricing', route: '/pricing', target: 'pricing-drawer' },
    { label: 'Our Work', route: '/work', target: 'work' },
    { label: 'About', route: '/about', target: 'about' },
    { label: 'FAQ', target: 'faq' },
    { label: 'Book a Call', target: 'book-call' },
    { label: 'Contact', route: '/contact', target: 'contact-modal' },
  ];

  const footerServices = [
    'Digital Marketing',
    'Email Marketing',
    'Social Media Marketing',
  ];

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-label="Hadicpa Network Footer"
      className="paper-grain-dark relative w-full text-[#F3EDE6] overflow-x-clip -mt-px"
    >
      {/* Subtle hairline separating Section 08 CTA and Footer */}
      <div aria-hidden="true" className="w-full px-5 sm:px-8 lg:px-[2.75%]">
        <div className="h-[1px] w-full bg-white/10" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-[2.75%] pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Col 1: Tagline, Regional Coverage & Newsletter (Monumental Name Lives at Bottom) */}
          <div data-s09-col className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036] whitespace-nowrap">
                {AGENCY_META.legalName}
              </span>
              <span aria-hidden="true" className="w-12 h-[1px] bg-white/25 shrink-0" />
              <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#EAE3DB]/65 whitespace-nowrap">
                WORLDWIDE
              </span>
            </div>

            <p className="mt-4 font-editorial text-[clamp(1.45rem,2.2vw,1.9rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#F3EDE6] max-w-[26ch]">
              More reach. More leads.{' '}
              <em className="italic text-[#DD5036]">More growth.</em>
            </p>

            <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#EAE3DB]/75 max-w-[40ch]">
              Headquartered in Denver, CO · Serving ambitious brands worldwide. Subscribe for practical marketing notes, or message our team directly.
            </p>

            {/* Newsletter Pill Form */}
            <form onSubmit={handleSubscribe} noValidate className="mt-6 max-w-[440px]">
              <div className="flex items-center rounded-full border border-white/45 bg-[#161513] p-1 pl-4 focus-within:border-[#DD5036] transition-colors">
                <Mail className="w-4 h-4 text-[#EAE3DB]/70 shrink-0 mr-2.5" />
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 min-w-0 bg-transparent text-[13px] sm:text-[13.5px] text-[#F3EDE6] placeholder:text-[#EAE3DB]/55 focus:outline-none py-2 pr-2"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] disabled:opacity-60 text-[#141414] text-[13px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EDE6]"
                >
                  <span>{isSubscribing ? 'Saving...' : 'Subscribe'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>

              {status === 'error' && (
                <p role="alert" className="mt-2 text-[12px] text-[#DD5036]">
                  {message}
                </p>
              )}
              {status === 'success' && (
                <p
                  role="status"
                  className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-[#EAE3DB]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DD5036]" />
                  <span>{message}</span>
                </p>
              )}
            </form>
          </div>

          {/* Col 2: Quick Links */}
          <div data-s09-col className="lg:col-span-2">
            <h3 className="text-[13.5px] font-bold text-[#DD5036] pb-2 border-b border-white/25 inline-block">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.target === 'book-call') {
                        onBookCall('Discovery Call');
                        return;
                      }
                      if (item.route && onNavigateRoute) {
                        if (item.route === '/') {
                          if (window.location.pathname === '/') {
                            onNavigateSection('top');
                          } else {
                            onNavigateRoute('/');
                          }
                        } else {
                          onNavigateRoute(item.route);
                        }
                        return;
                      }
                      if (item.target === 'contact-modal') {
                        onOpenQuote('Contact Inquiry');
                      } else if (item.target === 'pricing-drawer') {
                        onOpenPricing();
                      } else {
                        onNavigateSection(item.target);
                      }
                    }}
                    className="text-[13.5px] text-[#EAE3DB]/85 hover:text-[#DD5036] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Core Services & Contact Details */}
          <div data-s09-col className="lg:col-span-3">
            <h3 className="text-[13.5px] font-bold text-[#DD5036] pb-2 border-b border-white/25 inline-block">
              Core Services &amp; Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {footerServices.map((service) => (
                <li key={service}>
                  <a
                    href={serviceTitleToRoute(service)}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigateRoute) {
                        onNavigateRoute(serviceTitleToRoute(service));
                      } else {
                        onSelectService(service);
                      }
                    }}
                    className="text-[13.5px] text-[#EAE3DB]/85 hover:text-[#DD5036] transition-colors cursor-pointer text-left inline-block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-white/12 flex flex-col gap-2 text-[12.5px] text-[#EAE3DB]/78">
              <a
                href={AGENCY_META.phoneHref}
                className="inline-flex items-center gap-2 text-[#F3EDE6] font-semibold hover:text-[#DD5036] transition-colors w-fit tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#DD5036] shrink-0" />
                <span>Tel (US): {AGENCY_META.phoneDisplay}</span>
              </a>
              <a
                href={AGENCY_META.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#F3EDE6] font-semibold hover:text-[#DD5036] transition-colors w-fit tabular-nums"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#DD5036] shrink-0" />
                <span>WhatsApp: {AGENCY_META.whatsappDisplay}</span>
              </a>
              <a
                href={AGENCY_META.emailHref}
                className="inline-flex items-center gap-2 text-[#EAE3DB]/90 hover:text-[#DD5036] transition-colors w-fit break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#DD5036] shrink-0" />
                <span>{AGENCY_META.email}</span>
              </a>
              <a
                href={AGENCY_META.teamsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#EAE3DB]/90 hover:text-[#DD5036] transition-colors w-fit"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#DD5036] shrink-0" />
                <span>Teams: {AGENCY_META.teamsId}</span>
              </a>
              <div className="inline-flex items-start gap-2 text-[#EAE3DB]/72 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#DD5036] shrink-0 mt-0.5" />
                <span>{AGENCY_META.address}</span>
              </div>
              <div className="text-[#EAE3DB]/60 pt-0.5">
                {AGENCY_META.workingHours} · {AGENCY_META.replyWindow}
              </div>
            </div>
          </div>

          {/* Col 4: Follow Us + Handwritten Grow Bigger */}
          <div data-s09-col className="lg:col-span-2 flex flex-col items-start">
            <h3 className="text-[13.5px] font-bold text-[#DD5036] pb-2 border-b border-white/25 inline-block">
              Follow Us
            </h3>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenQuote('Connect via LinkedIn');
                }}
                aria-label="Hadicpa Network on LinkedIn"
                className="w-9 h-9 rounded-full border border-white/55 flex items-center justify-center text-[#F3EDE6] hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors text-[12px] font-bold"
              >
                in
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenQuote('Connect via X');
                }}
                aria-label="Hadicpa Network on X"
                className="w-9 h-9 rounded-full border border-white/55 flex items-center justify-center text-[#F3EDE6] hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors text-[12px] font-bold"
              >
                &#120143;
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenQuote('Connect via Instagram');
                }}
                aria-label="Hadicpa Network on Instagram"
                className="w-9 h-9 rounded-full border border-white/55 flex items-center justify-center text-[#F3EDE6] hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="1.9">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenQuote('Connect via YouTube');
                }}
                aria-label="Hadicpa Network on YouTube"
                className="w-9 h-9 rounded-full border border-white/55 flex items-center justify-center text-[#F3EDE6] hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
                </svg>
              </a>
            </div>

            <div data-s09-grow-bigger className="mt-7 w-[140px] sm:w-[162px] select-none pointer-events-none">
              <img
                src={s09GrowBigger}
                alt="Grow Bigger."
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-auto block"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Monumental Full-Width Bottom Brand Wordmark (Clickable back-to-top + elastic bounce) */}
        <div
          ref={wordmarkWrapRef}
          className="mt-10 sm:mt-14 pt-12 sm:pt-16 pb-4 border-t border-white/12 select-none overflow-x-clip"
        >
          <button
            type="button"
            onClick={() => onNavigateSection('top')}
            aria-label="Hadicpa Network — Click to scroll back to top"
            className="group w-full text-left flex flex-col items-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036]"
          >
            <div className="w-full flex items-baseline leading-none">
              <div className="flex items-baseline text-[clamp(3.3rem,15.5vw,14rem)] font-extrabold tracking-[-0.045em] text-[#F3EDE6] group-hover:text-white transition-colors duration-200 leading-[0.84]">
                {FOOTER_BRAND_LETTERS.map((char, idx) => (
                  <span
                    key={`${char}-${idx}`}
                    className="inline-block"
                  >
                    <span
                      ref={(el) => {
                        letterRefs.current[idx] = el;
                      }}
                      className="inline-block will-change-transform origin-bottom"
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </div>

              <span
                ref={dotRef}
                className="inline-block ml-[0.08em] w-[clamp(0.75rem,2.75vw,2.5rem)] aspect-square rounded-full bg-[#DD5036] will-change-transform shrink-0 origin-bottom"
              />
            </div>

            <div className="w-full mt-3 sm:mt-4 pl-[0.2em] flex items-center justify-between gap-4">
              <span
                ref={networkRef}
                className="block text-[clamp(0.8rem,2.4vw,1.9rem)] font-medium tracking-[0.72em] text-[#EAE3DB]/78 uppercase will-change-transform"
              >
                NETWORK
              </span>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#EAE3DB]/45 group-hover:text-[#DD5036] transition-colors shrink-0">
                <span className="hidden sm:inline">Back to top</span>
                <ArrowUp className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:-translate-y-1" />
              </span>
            </div>
          </button>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#EAE3DB]/70">
          <p className="text-center sm:text-left">
            &copy; {AGENCY_META.copyrightYear} {AGENCY_META.legalName} · {AGENCY_META.address}
          </p>
          <div className="flex items-center gap-3">
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateRoute) {
                  onNavigateRoute('/privacy-policy');
                } else {
                  onOpenLegal('privacy');
                }
              }}
              className="hover:text-[#F3EDE6] transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateRoute) {
                  onNavigateRoute('/terms');
                } else {
                  onOpenLegal('terms');
                }
              }}
              className="hover:text-[#F3EDE6] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateRoute) {
                  onNavigateRoute('/admin');
                } else {
                  window.location.assign('/admin');
                }
              }}
              className="hover:text-[#DD5036] transition-colors cursor-pointer"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
