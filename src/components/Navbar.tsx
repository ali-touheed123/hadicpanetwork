import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
const logoHadicpa = 'https://hadicpanetwork.com/media/assets/extracted/logo-hadicpa.webp';
import { DIGITAL_DISCIPLINES, NAV_LINKS, SERVICES, type ServiceItem } from '../data/heroContent';
import { serviceIdToRoute, type AppRoute } from '../lib/routing';

interface NavbarProps {
  variant?: 'light' | 'dark';
  activeNav: string;
  activeServiceId: string | null;
  currentRoute?: AppRoute;
  onSelectNav: (navId: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onNavigateRoute?: (route: AppRoute) => void;
  onQuoteClick: () => void;
  onOpenPricing: () => void;
}

function navIdToRoute(id: string): AppRoute {
  if (id === 'pricing') return '/pricing';
  if (id === 'work') return '/work';
  if (id === 'about') return '/about';
  if (id === 'contact') return '/contact';
  return '/';
}

export function Navbar({
  variant = 'light',
  activeNav,
  activeServiceId,
  currentRoute = '/',
  onSelectNav,
  onSelectService,
  onNavigateRoute,
  onQuoteClick,
  onOpenPricing,
}: NavbarProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimer = useRef<number | null>(null);
  const openedByHoverRef = useRef(false);

  const isDark = variant === 'dark';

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

  const goRoute = (route: AppRoute, fallbackNavId?: string) => {
    if (onNavigateRoute) {
      if (route === '/' && currentRoute === '/') {
        onSelectNav('home');
        return;
      }
      onNavigateRoute(route);
      return;
    }
    if (fallbackNavId) {
      onSelectNav(fallbackNavId);
    }
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (currentRoute === '/' || !onNavigateRoute) {
      onSelectNav('home');
    } else {
      onNavigateRoute('/');
    }
  };

  const handleServiceItemClick = (service: ServiceItem) => {
    setIsServicesOpen(false);
    setIsMobileOpen(false);
    if (onNavigateRoute) {
      onNavigateRoute(serviceIdToRoute(service.id));
    } else {
      onSelectService(service);
    }
  };

  const renderBrandWordmark = () => {
    if (!isDark) {
      return (
        <img
          src={logoHadicpa}
          alt="Hadicpa Network"
          className="w-full h-auto block select-none"
          draggable={false}
        />
      );
    }
    return (
      <span className="inline-flex flex-col items-start leading-none select-none">
        <span className="inline-flex items-baseline text-[21px] sm:text-[23px] font-extrabold tracking-[-0.045em] text-[#F3EDE6]">
          <span>HADICPA</span>
          <span
            aria-hidden="true"
            className="inline-block ml-[2px] w-[6px] h-[6px] rounded-full bg-[#DD5036]"
          />
        </span>
        <span className="mt-0.5 text-[7.5px] font-medium tracking-[0.58em] text-[#EAE3DB]/65 uppercase">
          NETWORK
        </span>
      </span>
    );
  };

  const renderServicesDropdown = () => {
    if (!isServicesOpen) return null;
    return (
      <div
        role="menu"
        aria-label="Core Services menu"
        className={`absolute left-0 top-full mt-3 w-[336px] border py-2 z-50 ${
          isDark
            ? 'bg-[#171614] border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.45)] text-[#F3EDE6]'
            : 'bg-[#F3EDE6] border-[#171717]/15 shadow-[0_14px_34px_rgba(23,23,23,0.09)] text-[#171717]'
        }`}
      >
        {SERVICES.map((service) => {
          const targetRoute = serviceIdToRoute(service.id);
          const selected = currentRoute === targetRoute || activeServiceId === service.id;
          return (
            <a
              key={service.id}
              href={targetRoute}
              role="menuitem"
              onClick={(e) => {
                e.preventDefault();
                handleServiceItemClick(service);
              }}
              className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                selected
                  ? isDark
                    ? 'bg-[#DD5036] text-[#141414]'
                    : 'bg-[#171717] text-[#F3EDE6]'
                  : isDark
                    ? 'text-[#F3EDE6] hover:bg-white/6'
                    : 'text-[#171717] hover:bg-[#171717]/5'
              }`}
            >
              <div>
                <div className="text-[11px] font-semibold tracking-[0.06em] uppercase">
                  {service.label}
                </div>
                <div
                  className={`text-[12px] mt-0.5 ${
                    selected
                      ? isDark
                        ? 'text-[#141414]/80'
                        : 'text-[#F3EDE6]/80'
                      : isDark
                        ? 'text-[#EAE3DB]/68'
                        : 'text-[#171717]/65'
                  }`}
                >
                  {service.shortDesc}
                </div>
                {service.id === 'digital-marketing' && (
                  <div
                    className={`text-[10.5px] font-medium tracking-[0.04em] mt-1 ${
                      selected && isDark ? 'text-[#141414]' : 'text-[#DD5036]'
                    }`}
                  >
                    Includes {DIGITAL_DISCIPLINES.join(' · ')}
                  </div>
                )}
              </div>
              <ArrowUpRight
                className={`w-3.5 h-3.5 shrink-0 ${
                  selected
                    ? isDark
                      ? 'text-[#141414]'
                      : 'text-[#DD5036]'
                    : isDark
                      ? 'text-[#EAE3DB]/55'
                      : 'text-[#171717]/50'
                }`}
              />
            </a>
          );
        })}

        <div
          className={`mt-1 pt-2 border-t px-4 pb-1.5 ${
            isDark ? 'border-white/12' : 'border-[#171717]/12'
          }`}
        >
          <a
            href="/pricing"
            onClick={(e) => {
              e.preventDefault();
              setIsServicesOpen(false);
              if (onNavigateRoute) {
                onNavigateRoute('/pricing');
              } else {
                onOpenPricing();
              }
            }}
            className={`w-full flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] hover:text-[#DD5036] transition-colors py-1 cursor-pointer ${
              isDark ? 'text-[#F3EDE6]' : 'text-[#171717]'
            }`}
          >
            <span>View Custom Pricing &amp; Scope</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#DD5036]" />
          </a>
        </div>
      </div>
    );
  };

  return (
    <header className="relative z-50 w-full">
      {/* Desktop Navbar: proportional --u geometry on Home hero, crisp flex bar on dark subpages */}
      {!isDark ? (
        <div
          data-animate="navbar"
          className="hidden lg:block relative w-full h-[calc(5.98*var(--u))]"
        >
          <a
            href="/"
            onClick={handleBrandClick}
            aria-label="Hadicpa Network — Home"
            className="absolute left-[2.51%] top-1/2 -translate-y-1/2 w-[calc(11.48*var(--u))] block z-50 cursor-pointer transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
          >
            {renderBrandWordmark()}
          </a>

          <nav
            aria-label="Primary navigation"
            className="absolute left-[28.6%] top-1/2 -translate-y-1/2 flex items-center gap-[calc(1.95*var(--u))] z-50"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative inline-flex items-center h-[calc(2.2*var(--u))]"
                    onMouseEnter={openServices}
                    onMouseLeave={scheduleCloseServices}
                  >
                    <button
                      type="button"
                      aria-expanded={isServicesOpen}
                      aria-haspopup="menu"
                      onClick={() => {
                        if (openedByHoverRef.current) {
                          openedByHoverRef.current = false;
                          setIsServicesOpen(true);
                          return;
                        }
                        setIsServicesOpen((prev) => !prev);
                      }}
                      className={`group inline-flex items-center h-[calc(2.2*var(--u))] leading-none gap-[calc(0.34*var(--u))] text-[calc(1.03*var(--u))] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 p-0 m-0 bg-transparent border-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                        isActive || isServicesOpen
                          ? 'text-[#DD5036]'
                          : 'text-[#171717] hover:text-[#DD5036]'
                      }`}
                    >
                      <span className="leading-none">{link.label}</span>
                      <ChevronDown
                        className={`w-[calc(0.88*var(--u))] h-[calc(0.88*var(--u))] stroke-[2] shrink-0 transition-transform duration-200 ${
                          isServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {renderServicesDropdown()}
                  </div>
                );
              }

              const targetRoute = navIdToRoute(link.id);
              return (
                <a
                  key={link.id}
                  href={targetRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    goRoute(targetRoute, link.id);
                  }}
                  className={`inline-flex items-center h-[calc(2.2*var(--u))] leading-none text-[calc(1.03*var(--u))] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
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

          <button
            type="button"
            onClick={onQuoteClick}
            className="group absolute right-[2.69%] top-1/2 -translate-y-1/2 px-[calc(1.3*var(--u))] h-[calc(2.93*var(--u))] rounded-full bg-[#141414] text-[#F3EDE6] hover:bg-[#DD5036] transition-colors duration-200 inline-flex items-center justify-center gap-[calc(0.42*var(--u))] text-[calc(0.95*var(--u))] font-medium whitespace-nowrap shrink-0 cursor-pointer z-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-[calc(1.02*var(--u))] h-[calc(1.02*var(--u))] stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      ) : (
        <div className="hidden lg:flex items-center justify-between w-full px-[2.75%] py-5 border-b border-white/12">
          <a
            href="/"
            onClick={handleBrandClick}
            aria-label="Hadicpa Network — Home"
            className="cursor-pointer transition-opacity duration-200 hover:opacity-85 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DD5036]"
          >
            {renderBrandWordmark()}
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative inline-flex items-center h-8"
                    onMouseEnter={openServices}
                    onMouseLeave={scheduleCloseServices}
                  >
                    <button
                      type="button"
                      aria-expanded={isServicesOpen}
                      aria-haspopup="menu"
                      onClick={() => {
                        if (openedByHoverRef.current) {
                          openedByHoverRef.current = false;
                          setIsServicesOpen(true);
                          return;
                        }
                        setIsServicesOpen((prev) => !prev);
                      }}
                      className={`group inline-flex items-center h-8 leading-none gap-1.5 text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 p-0 m-0 bg-transparent border-0 transition-colors duration-150 cursor-pointer ${
                        isActive || isServicesOpen
                          ? 'text-[#DD5036]'
                          : 'text-[#EAE3DB]/88 hover:text-[#DD5036]'
                      }`}
                    >
                      <span className="leading-none">{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 stroke-[2] shrink-0 transition-transform duration-200 ${
                          isServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {renderServicesDropdown()}
                  </div>
                );
              }

              const targetRoute = navIdToRoute(link.id);
              return (
                <a
                  key={link.id}
                  href={targetRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    goRoute(targetRoute, link.id);
                  }}
                  className={`inline-flex items-center h-8 leading-none text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#DD5036]'
                      : 'text-[#EAE3DB]/88 hover:text-[#DD5036]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onQuoteClick}
            className="group px-5 py-2.5 rounded-full bg-[#DD5036] hover:bg-[#F3EDE6] text-[#141414] transition-colors duration-200 inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      )}

      {/* Mobile & Tablet Navbar (< lg) */}
      <div
        data-animate="navbar"
        className={`lg:hidden flex items-center justify-between px-5 sm:px-8 py-4 border-b relative z-40 ${
          isDark
            ? 'border-white/15 bg-[#11100E]/95 text-[#F3EDE6]'
            : 'border-[#171717]/20 bg-[#F3EDE6]/95 text-[#171717]'
        }`}
      >
        <a
          href="/"
          onClick={handleBrandClick}
          aria-label="Hadicpa Network — Home"
          className="block w-[124px] sm:w-[148px] shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-80"
        >
          {renderBrandWordmark()}
        </a>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onQuoteClick}
            className={`group px-3.5 py-2 rounded-full transition-colors duration-200 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              isDark
                ? 'bg-[#DD5036] text-[#141414] hover:bg-[#F3EDE6]'
                : 'bg-[#141414] text-[#F3EDE6] hover:bg-[#DD5036]'
            }`}
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
          </button>

          <button
            type="button"
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className={`w-10 h-10 inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
              isDark
                ? 'border-white/25 text-[#F3EDE6] hover:bg-white/10'
                : 'border-[#171717]/20 text-[#171717] hover:bg-[#171717]/5'
            }`}
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation Menu */}
      {isMobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`lg:hidden absolute left-0 right-0 top-full border-b px-5 sm:px-8 py-5 z-50 shadow-[0_14px_30px_rgba(23,23,23,0.14)] ${
            isDark
              ? 'bg-[#161513] border-white/15 text-[#F3EDE6]'
              : 'bg-[#F3EDE6] border-[#171717]/20 text-[#171717]'
          }`}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    className={`border-b pb-3 ${isDark ? 'border-white/10' : 'border-[#171717]/10'}`}
                  >
                    <button
                      type="button"
                      onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between text-base font-medium py-1 cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isMobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isMobileServicesOpen && (
                      <div
                        className={`mt-2 pl-3 flex flex-col gap-2 border-l ${
                          isDark ? 'border-white/15' : 'border-[#171717]/15'
                        }`}
                      >
                        {SERVICES.map((service) => {
                          const svcRoute = serviceIdToRoute(service.id);
                          const selected =
                            currentRoute === svcRoute || activeServiceId === service.id;
                          return (
                            <a
                              key={service.id}
                              href={svcRoute}
                              onClick={(e) => {
                                e.preventDefault();
                                handleServiceItemClick(service);
                              }}
                              className={`text-left text-xs font-semibold tracking-[0.05em] uppercase py-1 cursor-pointer ${
                                selected
                                  ? 'text-[#DD5036]'
                                  : isDark
                                    ? 'text-[#EAE3DB]/80 hover:text-white'
                                    : 'text-[#171717]/80 hover:text-[#171717]'
                              }`}
                            >
                              {service.label}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const targetRoute = navIdToRoute(link.id);
              return (
                <a
                  key={link.id}
                  href={targetRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileOpen(false);
                    goRoute(targetRoute, link.id);
                  }}
                  className={`text-base font-medium py-1 border-b last:border-b-0 ${
                    isDark ? 'border-white/10' : 'border-[#171717]/10'
                  } ${
                    activeNav === link.id
                      ? 'text-[#DD5036]'
                      : isDark
                        ? 'text-[#F3EDE6]'
                        : 'text-[#171717]'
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
