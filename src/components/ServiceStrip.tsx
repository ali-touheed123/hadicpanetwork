import { ArrowDown } from 'lucide-react';
import { DIGITAL_DISCIPLINES, SERVICES, type ServiceItem } from '../data/heroContent';

interface ServiceStripProps {
  activeServiceId: string | null;
  onSelectService: (service: ServiceItem) => void;
  onScrollExplore: () => void;
}

export function ServiceStrip({
  activeServiceId,
  onSelectService,
  onScrollExplore,
}: ServiceStripProps) {
  return (
    <div
      data-animate="service-strip"
      className="relative z-40 w-full"
    >
      {/* Desktop Proportional Service Strip */}
      <div className="hidden lg:flex items-center justify-between px-[2.69%] w-full">
        <div className="flex items-center gap-[calc(0.65*var(--u))] shrink-0">
          {SERVICES.map((service, idx) => {
            const isSelected = activeServiceId === service.id;
            return (
              <div key={service.id} className="flex items-center gap-[calc(0.65*var(--u))]">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`text-[calc(0.68*var(--u))] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                    isSelected
                      ? 'text-[#DD5036]'
                      : 'text-[#171717] hover:text-[#DD5036]'
                  }`}
                >
                  {service.label}
                </button>
                {idx < SERVICES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-[calc(0.62*var(--u))] text-[#171717]/75 select-none"
                  >
                    •
                  </span>
                )}
              </div>
            );
          })}

          <span
            aria-hidden="true"
            className="text-[calc(0.62*var(--u))] text-[#171717]/35 select-none mx-[calc(0.2*var(--u))]"
          >
            /
          </span>

          <span className="text-[calc(0.61*var(--u))] font-medium tracking-[0.06em] uppercase text-[#171717]/60 whitespace-nowrap select-none">
            {DIGITAL_DISCIPLINES.join(' · ')}
          </span>
        </div>

        {/* Hairline Divider */}
        <div
          aria-hidden="true"
          className="flex-1 h-[1px] bg-[#171717]/25 mx-[calc(1.4*var(--u))]"
        />

        {/* Scroll To Explore */}
        <button
          type="button"
          onClick={onScrollExplore}
          className="group inline-flex items-center gap-[calc(0.55*var(--u))] text-[calc(0.67*var(--u))] font-semibold tracking-[0.06em] uppercase text-[#171717] hover:text-[#DD5036] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-[calc(0.95*var(--u))] h-[calc(0.95*var(--u))] stroke-[2] transition-transform duration-200 group-hover:translate-y-0.5" />
        </button>
      </div>

      {/* Mobile & Tablet Service Strip (< lg) */}
      <div className="lg:hidden px-5 sm:px-8 pt-6 pb-7 border-t border-[#171717]/15 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
          {SERVICES.map((service, idx) => {
            const isSelected = activeServiceId === service.id;
            return (
              <div key={service.id} className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#DD5036]'
                      : 'text-[#171717] hover:text-[#DD5036]'
                  }`}
                >
                  {service.label}
                </button>
                {idx < SERVICES.length - 1 && (
                  <span aria-hidden="true" className="text-[10px] text-[#171717]/60">
                    •
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-[10.5px] font-medium tracking-[0.06em] uppercase text-[#171717]/55">
          Digital includes: {DIGITAL_DISCIPLINES.join(' · ')}
        </div>

        <div className="flex items-center gap-3 pt-1">
          <div aria-hidden="true" className="flex-1 h-[1px] bg-[#171717]/20" />
          <button
            type="button"
            onClick={onScrollExplore}
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#171717] hover:text-[#DD5036] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="w-3.5 h-3.5 stroke-[2] transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
