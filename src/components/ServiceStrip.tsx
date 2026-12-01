import { ArrowDown } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/heroContent';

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
        <div className="flex items-center gap-[0.60cqw] shrink-0">
          {SERVICES.map((service, idx) => {
            const isSelected = activeServiceId === service.id;
            return (
              <div key={service.id} className="flex items-center gap-[0.60cqw]">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`text-[0.66cqw] font-semibold tracking-[0.055em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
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
                    className="text-[0.60cqw] text-[#171717]/80 select-none"
                  >
                    •
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Hairline Divider */}
        <div
          aria-hidden="true"
          className="flex-1 h-[1px] bg-[#171717]/25 mx-[1.4cqw]"
        />

        {/* Scroll To Explore */}
        <button
          type="button"
          onClick={onScrollExplore}
          className="group inline-flex items-center gap-[0.55cqw] text-[0.67cqw] font-semibold tracking-[0.06em] uppercase text-[#171717] hover:text-[#DD5036] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-[0.95cqw] h-[0.95cqw] stroke-[2] transition-transform duration-200 group-hover:translate-y-0.5" />
        </button>
      </div>

      {/* Mobile & Tablet Service Strip (< lg) */}
      <div className="lg:hidden px-5 sm:px-8 pt-6 pb-7 border-t border-[#171717]/15 flex flex-col gap-4">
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

        <div className="flex items-center gap-3">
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
