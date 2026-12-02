import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import s09GrowBigger from '../assets/extracted/sections/s09-grow-bigger.webp';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectService: (serviceLabel: string) => void;
  onOpenQuote: (context?: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function FooterSection({
  onNavigateSection,
  onSelectService,
  onOpenQuote,
  onOpenLegal,
}: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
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
          refreshPriority: 2,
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
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage(`Subscribed ${trimmed} to Hadicpa insights.`);
    setEmail('');
  };

  const quickLinks = [
    { label: 'Home', target: 'top' },
    { label: 'Services', target: 'services' },
    { label: 'Our Work', target: 'work' },
    { label: 'Testimonials', target: 'testimonials' },
    { label: 'FAQ', target: 'faq' },
    { label: 'Contact', target: 'contact-modal' },
  ];

  const footerServices = [
    'Digital Marketing',
    'Email Marketing',
    'Social Media Marketing',
    'Brand Strategy',
    'Content Creation',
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

      {/* Bottom-left Vermilion Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 120"
        className="hidden sm:block absolute left-0 bottom-0 w-32 lg:w-40 h-auto pointer-events-none z-0"
      >
        <polygon points="0,42 42,20 145,120 0,120" fill="#DD5036" />
      </svg>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-[2.75%] pt-12 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Col 1: Brand Lockup & Newsletter */}
          <div data-s09-col className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <div className="text-[28px] sm:text-[32px] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F3EDE6]">
                Hadicpa
                <br />
                Network<span className="text-[#DD5036]">.</span>
              </div>
              <span aria-hidden="true" className="w-12 h-[1px] bg-white/30 hidden sm:block" />
              <span className="text-[12.5px] sm:text-[13px] text-[#EAE3DB]/80 font-medium">
                Strategy. Creativity. Results.
              </span>
            </div>

            <p className="mt-6 text-[14px] sm:text-[15px] leading-[1.5] text-[#EAE3DB]/78 max-w-[38ch]">
              Let&apos;s grow together. Subscribe to our newsletter for the latest insights, tips and updates.
            </p>

            {/* Newsletter Pill Form */}
            <form onSubmit={handleSubscribe} noValidate className="mt-5 max-w-[440px]">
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
                  className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EDE6]"
                >
                  <span>Subscribe</span>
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
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.target === 'contact-modal') {
                        onOpenQuote('Contact Inquiry');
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

          {/* Col 3: Our Services */}
          <div data-s09-col className="lg:col-span-3">
            <h3 className="text-[13.5px] font-bold text-[#DD5036] pb-2 border-b border-white/25 inline-block">
              Our Services
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerServices.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-[13.5px] text-[#EAE3DB]/85 hover:text-[#DD5036] transition-colors cursor-pointer text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Follow Us + Handwritten Grow Bigger */}
          <div data-s09-col className="lg:col-span-2 flex flex-col items-start">
            <h3 className="text-[13.5px] font-bold text-[#DD5036] pb-2 border-b border-white/25 inline-block">
              Follow Us
            </h3>

            <div className="mt-4 flex items-center gap-2.5">
              {/* LinkedIn */}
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
              {/* X */}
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
              {/* Instagram */}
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
              {/* YouTube */}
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
                className="w-full h-auto block"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#EAE3DB]/70">
          <p>&copy; 2025 Hadicpa Network. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#F3EDE6] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#F3EDE6] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
