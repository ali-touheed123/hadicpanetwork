import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe2, Search, X } from 'lucide-react';
import { GLOBAL_COUNTRIES, type CountryOption } from '../data/countries';

interface CountryComboboxProps {
  value: CountryOption | null;
  onChange: (country: CountryOption) => void;
  variant?: 'modal-light' | 'editorial-flat' | 'admin-day' | 'admin-night';
  label?: string;
  required?: boolean;
  placeholder?: string;
}

export function CountryCombobox({
  value,
  onChange,
  variant = 'modal-light',
  label = 'Country / Market',
  required = false,
  placeholder = 'Search your country (e.g. United States, UAE, UK, Germany...)',
}: CountryComboboxProps) {
  const inputId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOBAL_COUNTRIES;
    return GLOBAL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        (c.aliases && c.aliases.some((a) => a.toLowerCase().includes(q)))
    );
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const handleSelect = (country: CountryOption) => {
    onChange(country);
    setQuery('');
    setOpen(false);
  };

  const labelCls =
    variant === 'editorial-flat'
      ? 'block text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/75 mb-1.5'
      : variant === 'admin-night'
        ? 'block text-[11px] font-bold uppercase tracking-[0.1em] text-[#EAE3DB]/65 mb-1'
        : variant === 'admin-day'
          ? 'block text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717]/65 mb-1'
          : 'block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5';

  const triggerCls =
    variant === 'editorial-flat'
      ? 'w-full border border-[#171717]/22 bg-[#FAF7F2] px-3.5 py-3 text-[14.5px] text-[#141414] focus-within:border-[#DD5036]'
      : variant === 'admin-night'
        ? 'w-full rounded-lg border border-white/15 bg-[#11100E] px-3 py-2 text-[13px] text-[#F3EDE6] focus-within:border-[#DD5036]'
        : variant === 'admin-day'
          ? 'w-full rounded-lg border border-[#141414]/15 bg-[#FAF8F5] px-3 py-2 text-[13px] text-[#141414] focus-within:border-[#DD5036]'
          : 'w-full rounded-lg border border-[#171717]/20 bg-white/85 px-3.5 py-2.5 text-[14px] text-[#141414] focus-within:border-[#DD5036]';

  const panelCls =
    variant === 'admin-night'
      ? 'bg-[#181613] border-white/15 text-[#F3EDE6]'
      : 'bg-[#FFFFFF] border-[#171717]/18 text-[#141414]';

  const rowHoverCls =
    variant === 'admin-night' ? 'hover:bg-white/8' : 'hover:bg-[#FAF7F2]';

  const rowActiveCls =
    variant === 'admin-night' ? 'bg-white/10' : 'bg-[#FAF7F2]';

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={inputId} className={labelCls}>
        {label} {required ? '*' : ''}
      </label>

      <div
        className={`flex items-center justify-between gap-2 transition-colors ${triggerCls}`}
        onClick={() => {
          setOpen(true);
        }}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Globe2 className="w-4 h-4 text-[#DD5036] shrink-0" />
          <input
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-autocomplete="list"
            value={open ? query : value ? `${value.name} · ${value.region}` : ''}
            placeholder={value ? `${value.name} (${value.region})` : placeholder}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!open) setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setOpen(true);
                setActiveIdx((prev) => Math.min(filtered.length - 1, prev + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((prev) => Math.max(0, prev - 1));
              } else if (e.key === 'Enter' && open && filtered[activeIdx]) {
                e.preventDefault();
                handleSelect(filtered[activeIdx]);
              } else if (e.key === 'Escape') {
                setOpen(false);
                setQuery('');
              }
            }}
            className="w-full bg-transparent outline-none text-inherit placeholder:opacity-55 truncate"
          />
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {open && query && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQuery('');
              }}
              aria-label="Clear search"
              className="p-0.5 opacity-55 hover:opacity-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((o) => !o);
            }}
            aria-label="Toggle country list"
            className="p-0.5 opacity-60 hover:opacity-100 cursor-pointer"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <div
          role="listbox"
          className={`absolute left-0 right-0 z-50 mt-1.5 border shadow-xl overflow-hidden ${
            variant === 'editorial-flat' ? '' : 'rounded-xl'
          } ${panelCls}`}
        >
          <div className="px-3 py-2 border-b border-current/10 flex items-center gap-2 text-[11.5px] opacity-65">
            <Search className="w-3.5 h-3.5 text-[#DD5036]" />
            <span>
              {filtered.length} {filtered.length === 1 ? 'country' : 'countries'} matching
            </span>
          </div>
          <div className="max-h-[220px] overflow-y-auto divide-y divide-current/6">
            {filtered.length === 0 ? (
              <div className="px-3.5 py-4 text-[12.5px] opacity-65">
                No matching country found. Try another spelling or ISO code.
              </div>
            ) : (
              filtered.map((country, idx) => {
                const isSelected = value?.code === country.code;
                const isHighlighted = idx === activeIdx;
                return (
                  <button
                    key={country.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(country)}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-[13px] transition-colors cursor-pointer ${
                      isHighlighted ? rowActiveCls : rowHoverCls
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-semibold">{country.name}</span>
                      <span className="ml-2 text-[11.5px] opacity-60">
                        {country.code} · {country.region}
                      </span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#DD5036] shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
