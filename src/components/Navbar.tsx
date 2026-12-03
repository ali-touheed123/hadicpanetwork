import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import logoHadicpa from '../assets/extracted/logo-hadicpa.webp';
import { DIGITAL_DISCIPLINES, NAV_LINKS, SERVICES, type ServiceItem } from '../data/heroContent';

interface NavbarProps {
  activeNav: string;
  activeServiceId: string | null;
  onSelectNav: (navId: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onQuoteClick: () => void;
  onOpenPricing: () => void;
}

export function Navbar({
  activeNav,
  activeServiceId,
  onSelectNav,
  onSelectService,
  onQuoteClick,
  onOpenPricing,
}: NavbarProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimer = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    };
  }, []);

  const openedByHoverRef = useRef(false);

  const openServices = () => {
    if (hoverCloseTimer.current) {
      window.clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    if (!isServicesOpen) {
      openedByHoverRef.current = true;
      setIsServicesOpen(true);
    }
  };

  const scheduleCloseServices = () => {
    if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = window.setTimeout(() => {
      openedByHoverRef.current = false;
      setIsServicesOpen(false);
    }, 180);
  };

  return (
    <header className="relative z-50 w-full">
      {/* Desktop Proportional Navbar (matches 1672x941 layout) */}
      <div
        data-animate="navbar"
        className="hidden lg:block relative w-full h-[calc(5.98*var(--u))]"
      >
        {/* Zone 1: Original Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectNav('home');
          }}
          aria-label="Hadicpa Network — Scroll to top"
          className="absolute left-[2.51%] top-1/2 -translate-y-1/2 w-[calc(11.48*var(--u))] block z-50 cursor-pointer transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
        >
          <img
            src={logoHadicpa}
            alt="Hadicpa Network"
            className="w-full h-auto block select-none"
            draggable={false}
          />
        </a>

        {/* Zone 2: Centered Navigation Links + 3-Core Services Dropdown */}
        <nav
          aria-label="Primary navigation"
          className="absolute left-[31.8%] top-1/2 -translate-y-1/2 flex items-center gap-[calc(2.25*var(--u))] z-50"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeNav === link.id;
            if (link.hasDropdown) {
              return (
                <div
                  key={link.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleCloseServices}
                >
                  <button
                    type="button"
                    aria-expanded={isServicesOpen}
                    aria-haspopup="menu"
                    onClick={() => {
                      onSelectNav('services');
                      if (openedByHoverRef.current) {
                        openedByHoverRef.current = false;
                        setIsServicesOpen(true);
                        return;
                      }
                      setIsServicesOpen((prev) => !prev);
                    }}
                    className={`group inline-flex items-center gap-[calc(0.38*var(--u))] text-[calc(1.03*var(--u))] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                      isActive || isServicesOpen
                        ? 'text-[#DD5036]'
                        : 'text-[#171717] hover:text-[#DD5036]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-[calc(0.9*var(--u))] h-[calc(0.9*var(--u))] stroke-[2] transition-transform duration-200 ${
                        isServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isServicesOpen && (
                    <div
                      role="menu"
                      aria-label="Core Services menu"
                      className="absolute left-0 top-full mt-3 w-[328px] bg-[#F3EDE6] border border-[#171717]/15 shadow-[0_14px_34px_rgba(23,23,23,0.09)] py-2 z-50"
                    >
                      {SERVICES.map((service) => {
                        const selected = activeServiceId === service.id;
                        return (
                          <button
                            key={service.id}
                            role="menuitem"
                            type="button"
                            onClick={() => {
                              onSelectService(service);
                              setIsServicesOpen(false);
                            }}
                            className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                              selected
                                ? 'bg-[#171717] text-[#F3EDE6]'
                                : 'text-[#171717] hover:bg-[#171717]/5'
                            }`}
                          >
                            <div>
                              <div className="text-[11px] font-semibold tracking-[0.06em] uppercase">
                                {service.label}
                              </div>
                              <div
                                className={`text-[12px] mt-0.5 ${
                                  selected ? 'text-[#F3EDE6]/80' : 'text-[#171717]/65'
                                }`}
                              >
                                {service.shortDesc}
                              </div>
                              {service.id === 'digital-marketing' && (
                                <div
                                  className={`text-[10.5px] font-medium tracking-[0.04em] mt-1 ${
                                    selected ? 'text-[#DD5036]' : 'text-[#DD5036]'
                                  }`}
                                >
                                  Includes {DIGITAL_DISCIPLINES.join(' · ')}
                                </div>
                              )}
                            </div>
                            <ArrowUpRight
                              className={`w-3.5 h-3.5 shrink-0 ${
                                selected ? 'text-[#DD5036]' : 'text-[#171717]/50'
                              }`}
                            />
                          </button>
                        );
                      })}

                      <div className="mt-1 pt-2 border-t border-[#171717]/12 px-4 pb-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setIsServicesOpen(false);
                            onOpenPricing();
                          }}
                          className="w-full flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-[#171717] hover:text-[#DD5036] transition-colors py-1 cursor-pointer"
                        >
                          <span>View Custom Pricing &amp; Scope</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#DD5036]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (link.id === 'pricing') {
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onSelectNav('pricing');
                    onOpenPricing();
                  }}
                  className={`relative text-[calc(1.03*var(--u))] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                    isActive
                      ? 'text-[#DD5036]'
                      : 'text-[#171717] hover:text-[#DD5036]'
                  }`}
                >
                  {link.label}
                </button>
              );
            }

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectNav(link.id);
                }}
                className={`relative text-[calc(1.03*var(--u))] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                  isActive
                    ? 'text-[#DD5036]'
                    : 'text-[#171717] hover:text-[#DD5036]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Top-Right Primary Action Pill */}
        <button
          type="button"
          onClick={onQuoteClick}
          className="group absolute right-[2.69%] top-1/2 -translate-y-1/2 px-[calc(1.3*var(--u))] h-[calc(2.93*var(--u))] rounded-full bg-[#141414] text-[#F3EDE6] hover:bg-[#DD5036] transition-colors duration-200 inline-flex items-center justify-center gap-[calc(0.42*var(--u))] text-[calc(0.95*var(--u))] font-medium whitespace-nowrap shrink-0 cursor-pointer z-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
        >
          <span>Get a Free Quote</span>
          <ArrowUpRight className="w-[calc(1.02*var(--u))] h-[calc(1.02*var(--u))] stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      {/* Mobile & Tablet Navbar (< lg) */}
      <div
        data-animate="navbar"
        className="lg:hidden flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#171717]/20 bg-[#F3EDE6]/95 relative z-40"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectNav('home');
          }}
          aria-label="Hadicpa Network — Scroll to top"
          className="block w-[124px] sm:w-[148px] shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-80"
        >
          <img
            src={logoHadicpa}
            alt="Hadicpa Network"
            className="w-full h-auto block select-none"
            draggable={false}
          />
        </a>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onQuoteClick}
            className="group px-3.5 py-2 rounded-full bg-[#141414] text-[#F3EDE6] hover:bg-[#DD5036] transition-colors duration-200 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
          </button>

          <button
            type="button"
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#171717]/20 text-[#171717] hover:bg-[#171717]/5 transition-colors cursor-pointer"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation Menu */}
      {isMobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden absolute left-0 right-0 top-full bg-[#F3EDE6] border-b border-[#171717]/20 px-5 sm:px-8 py-5 z-50 shadow-[0_14px_30px_rgba(23,23,23,0.08)]"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div key={link.id} className="border-b border-[#171717]/10 pb-3">
                    <button
                      type="button"
                      onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between text-base font-medium text-[#171717] py-1 cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isMobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isMobileServicesOpen && (
                      <div className="mt-2 pl-3 flex flex-col gap-2 border-l border-[#171717]/15">
                        {SERVICES.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              onSelectService(service);
                              setIsMobileOpen(false);
                            }}
                            className={`text-left text-xs font-semibold tracking-[0.05em] uppercase py-1 cursor-pointer ${
                              activeServiceId === service.id
                                ? 'text-[#DD5036]'
                                : 'text-[#171717]/80 hover:text-[#171717]'
                            }`}
                          >
                            {service.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              if (link.id === 'pricing') {
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      onSelectNav('pricing');
                      onOpenPricing();
                      setIsMobileOpen(false);
                    }}
                    className={`text-left text-base font-medium py-1 border-b border-[#171717]/10 ${
                      activeNav === link.id ? 'text-[#DD5036]' : 'text-[#171717]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              }

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectNav(link.id);
                    setIsMobileOpen(false);
                  }}
                  className={`text-base font-medium py-1 border-b border-[#171717]/10 last:border-b-0 ${
                    activeNav === link.id ? 'text-[#DD5036]' : 'text-[#171717]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
