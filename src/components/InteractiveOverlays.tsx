import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowUpRight, Calendar, Check, CheckCircle2, Clock, MessageCircle, Star, X } from 'lucide-react';
import {
  AGENCY_META,
  CORE_SERVICES,
  PRICING_ENGAGEMENT_MODELS,
  PRICING_SCOPE_FACTORS,
  SELECTED_WORK,
  TESTIMONIALS,
  type CoreServiceCard,
  type ProjectCaseStudy,
} from '../data/landingData';

function getUpcomingWeekdays(count = 5) {
  const days: { id: string; label: string; shortDay: string }[] = [];
  const cursor = new Date();
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const id = cursor.toISOString().slice(0, 10);
      const shortDay = cursor.toLocaleDateString('en-US', { weekday: 'short' });
      const label = cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      days.push({ id, shortDay, label });
    }
  }
  return days;
}

const CALL_TIME_SLOTS = ['10:00', '11:30', '13:30', '15:00', '16:30'] as const;

const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Email Marketing',
  'Social Media Marketing',
] as const;

interface QuoteModalProps {
  isOpen: boolean;
  initialMode?: 'quote' | 'call';
  initialContext?: string;
  onClose: () => void;
  onOpenLegal?: (type: 'privacy' | 'terms') => void;
}

export function QuoteModal({
  isOpen,
  initialMode = 'quote',
  initialContext,
  onClose,
  onOpenLegal,
}: QuoteModalProps) {
  const upcomingDays = useMemo(() => getUpcomingWeekdays(5), []);
  const [mode, setMode] = useState<'quote' | 'call'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [company, setCompany] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Digital Marketing']);
  const [selectedDay, setSelectedDay] = useState(upcomingDays[0]?.id ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>(CALL_TIME_SLOTS[1]);
  const [notes, setNotes] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!initialContext) return;
    const matched = SERVICE_OPTIONS.filter((opt) =>
      initialContext.toLowerCase().includes(opt.toLowerCase())
    );
    if (matched.length > 0) {
      setSelectedServices(matched);
    }
  }, [initialContext]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleServiceSelection = (serviceTitle: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle)
        ? prev.length > 1
          ? prev.filter((item) => item !== serviceTitle)
          : prev
        : [...prev, serviceTitle]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) {
      // Quietly discard automated bot submission
      setSubmitted(true);
      return;
    }
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email.');
      return;
    }
    if (whatsapp.trim().replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (mode === 'call' && (!selectedDay || !selectedSlot)) {
      setError('Please choose a preferred day and time slot for your call.');
      return;
    }
    if (!consentChecked) {
      setError('Please acknowledge the privacy consent checkbox to proceed.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setWhatsapp('');
    setCompany('');
    setNotes('');
    setConsentChecked(false);
    setHoneypot('');
    onClose();
  };

  const chosenDayObj = upcomingDays.find((d) => d.id === selectedDay);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      onClick={resetAndClose}
    >
      <div
        data-lenis-prevent
        className="paper-grain-light relative w-full max-w-[600px] rounded-2xl border border-[#171717]/15 text-[#171717] shadow-[0_28px_70px_rgba(0,0,0,0.45)] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close quote modal"
          className="absolute right-5 top-5 w-9 h-9 rounded-full border border-[#171717]/25 flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-[#F3EDE6] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-5">
            <div className="w-11 h-11 rounded-full bg-[#DD5036]/15 text-[#DD5036] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              {mode === 'call' ? 'DISCOVERY CALL REQUESTED' : 'THANK YOU · ENQUIRY RECEIVED'}
            </span>
            <h3
              id="quote-modal-title"
              className="mt-2 font-editorial text-[28px] sm:text-[32px] font-bold leading-tight text-[#141414]"
            >
              We&apos;ll be in touch, <em className="italic text-[#DD5036]">{name || 'partner'}.</em>
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.58] text-[#171717]/82">
              {mode === 'call' && chosenDayObj ? (
                <>
                  We received your call request for{' '}
                  <strong>
                    {chosenDayObj.shortDay}, {chosenDayObj.label} at {selectedSlot}
                  </strong>{' '}
                  covering <strong>{selectedServices.join(', ')}</strong>.{' '}
                </>
              ) : (
                <>
                  We received your custom quote request for{' '}
                  <strong>{selectedServices.join(', ')}</strong>.{' '}
                </>
              )}
              Our team will reply to{' '}
              <span className="underline decoration-[#DD5036]">{email}</span> and{' '}
              <strong>{whatsapp}</strong> {AGENCY_META.replyWindow.toLowerCase()} ({AGENCY_META.workingHours}).
            </p>

            <div className="mt-6 pt-5 border-t border-[#171717]/12 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-medium transition-colors cursor-pointer"
              >
                <span>Back to Home</span>
              </button>

              <a
                href={AGENCY_META.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#171717]/25 hover:border-[#DD5036] hover:text-[#DD5036] text-[#141414] text-[13.5px] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#DD5036]" />
                <span>Chat on WhatsApp ({AGENCY_META.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        ) : (
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              {AGENCY_META.brandName.toUpperCase()} · {AGENCY_META.regions.toUpperCase()}
            </span>
            <h3
              id="quote-modal-title"
              className="mt-1.5 font-editorial text-[26px] sm:text-[32px] font-bold leading-[1.06] text-[#141414]"
            >
              {mode === 'call' ? (
                <>
                  Book a <em className="italic text-[#DD5036]">discovery</em> call.
                </>
              ) : (
                <>
                  Get a <em className="italic text-[#DD5036]">free quote.</em>
                </>
              )}
            </h3>
            <p className="mt-2 text-[13.5px] sm:text-[14px] text-[#171717]/75">
              {AGENCY_META.workingHours} · {AGENCY_META.replyWindow}.
            </p>

            {/* Dual-Mode Switcher */}
            <div className="mt-5 grid grid-cols-2 p-1 rounded-xl bg-[#171717]/8 border border-[#171717]/10">
              <button
                type="button"
                onClick={() => {
                  setMode('quote');
                  setError('');
                }}
                className={`py-2 px-3 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                  mode === 'quote'
                    ? 'bg-[#141414] text-[#F3EDE6] shadow-sm'
                    : 'text-[#171717]/70 hover:text-[#141414]'
                }`}
              >
                Get a Free Quote
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('call');
                  setError('');
                }}
                className={`py-2 px-3 rounded-lg text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  mode === 'call'
                    ? 'bg-[#141414] text-[#F3EDE6] shadow-sm'
                    : 'text-[#171717]/70 hover:text-[#141414]'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book a Call</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
              {/* Honeypot anti-spam trap */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="quote-website-hp">Leave this field empty</label>
                <input
                  id="quote-website-hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {mode === 'call' && (
                <div className="p-4 rounded-xl bg-white/75 border border-[#171717]/12 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/75">
                    <span>1. Choose Preferred Day</span>
                    <span className="inline-flex items-center gap-1 text-[#DD5036]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>25-min call</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {upcomingDays.map((day) => {
                      const active = selectedDay === day.id;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => setSelectedDay(day.id)}
                          className={`py-2 px-1.5 rounded-lg border text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#DD5036] border-[#DD5036] text-[#141414] font-bold'
                              : 'bg-white border-[#171717]/15 text-[#171717] hover:border-[#141414]'
                          }`}
                        >
                          <div className="text-[10.5px] uppercase tracking-[0.06em]">{day.shortDay}</div>
                          <div className="text-[12px] font-semibold mt-0.5 tabular-nums">{day.label}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/75 pt-1">
                    2. Choose Time Window (10:00–18:00)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CALL_TIME_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3.5 py-1.5 rounded-lg border text-[12.5px] font-semibold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#141414] border-[#141414] text-[#F3EDE6]'
                              : 'bg-white border-[#171717]/15 text-[#171717] hover:border-[#141414]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="quote-name" className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/85 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/85 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="quote-whatsapp" className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="quote-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+1 / +971 / +92 ..."
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/85 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-company" className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Company / Website
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="yourbrand.com"
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/85 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  />
                </div>
              </div>

              {/* Multi-Select Core Services */}
              <div>
                <span className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-2">
                  Services Needed (Select one or more)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {SERVICE_OPTIONS.map((svc) => {
                    const active = selectedServices.includes(svc);
                    return (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => toggleServiceSelection(svc)}
                        aria-pressed={active}
                        className={`px-3 py-2 rounded-lg border text-left text-[12.5px] font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#141414] border-[#141414] text-[#F3EDE6]'
                            : 'bg-white/80 border-[#171717]/20 text-[#171717] hover:border-[#141414]'
                        }`}
                      >
                        <span className="truncate">{svc}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#DD5036] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="quote-notes" className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                  Goals &amp; Challenge
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your target market, leads goal, or current channels..."
                  className="w-full rounded-lg border border-[#171717]/20 bg-white/85 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036] resize-none"
                />
              </div>

              {/* Privacy Consent Acknowledgement */}
              <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#171717]/80 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#DD5036] shrink-0 cursor-pointer"
                />
                <span>
                  I consent to {AGENCY_META.legalName} storing my enquiry details to reply within one business day under the{' '}
                  {onOpenLegal ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenLegal('privacy');
                      }}
                      className="underline decoration-[#DD5036] text-[#141414] font-medium hover:text-[#DD5036] cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  ) : (
                    'Privacy Policy'
                  )}
                  .
                </span>
              </label>

              {error && (
                <p role="alert" className="text-[12.5px] font-medium text-[#DD5036]">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#171717]/12">
                <a
                  href={AGENCY_META.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#171717]/80 hover:text-[#DD5036] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#DD5036]" />
                  <span>Prefer WhatsApp? {AGENCY_META.whatsappDisplay}</span>
                </a>

                <div className="flex items-center gap-2.5 ml-auto">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2.5 rounded-full border border-[#171717]/25 text-[13px] font-medium text-[#171717] hover:bg-[#171717]/5 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>{mode === 'call' ? 'Confirm Discovery Call' : 'Request Free Quote'}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

interface PricingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: (context?: string) => void;
  onBookCall: (context?: string) => void;
}

export function PricingDrawer({
  isOpen,
  onClose,
  onOpenQuote,
  onBookCall,
}: PricingDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Custom Pricing and Engagement Models"
      className="fixed inset-0 z-[95] flex justify-end bg-black/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="paper-grain-dark relative w-full max-w-[600px] h-full overflow-y-auto text-[#F3EDE6] border-l border-white/15 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              PRICING &amp; ENGAGEMENT
            </span>
            <h3 className="mt-1 font-editorial text-[26px] sm:text-[32px] font-bold leading-tight">
              Custom proposals, <em className="italic text-[#DD5036]">clear scope.</em>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pricing drawer"
            className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-5 text-[14.5px] leading-[1.58] text-[#EAE3DB]/82">
          Every project is scoped individually after a short discovery call so you never pay for channels you don&apos;t need. All strategy and creative work is delivered in-house by our team.
        </p>

        {/* Ad Spend Transparency Callout */}
        <div className="mt-5 p-4 rounded-xl border border-[#DD5036]/40 bg-[#181715]">
          <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DD5036]">
            AD SPEND TRANSPARENCY
          </div>
          <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#EAE3DB]/85">
            Advertising spend is paid directly by you to Google, Meta, LinkedIn, or TikTok—100% separate from {AGENCY_META.brandName}&apos;s management fee.
          </p>
        </div>

        {/* 3 Engagement Models */}
        <div className="mt-6 flex flex-col gap-4">
          {PRICING_ENGAGEMENT_MODELS.map((model) => (
            <div
              key={model.id}
              className="rounded-xl border border-white/12 bg-[#161513] p-5"
            >
              <span className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#DD5036] tabular-nums">
                {model.tag}
              </span>
              <h4 className="mt-1 text-[18px] font-extrabold text-[#F3EDE6]">{model.title}</h4>
              <p className="text-[12px] font-medium text-[#EAE3DB]/65 mt-0.5">{model.idealFor}</p>
              <p className="mt-2.5 text-[13.5px] leading-[1.5] text-[#EAE3DB]/82">{model.summary}</p>
              <ul className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5">
                {model.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] text-[#EAE3DB]/80">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#DD5036] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Scope Factors */}
        <div className="mt-6 pt-5 border-t border-white/15">
          <h4 className="text-[11.5px] font-bold tracking-[0.16em] uppercase text-[#EAE3DB]/70">
            What Determines Your Quote
          </h4>
          <ul className="mt-3 flex flex-col gap-2">
            {PRICING_SCOPE_FACTORS.map((factor) => (
              <li key={factor} className="flex items-start gap-2.5 text-[13.5px] text-[#EAE3DB]/82">
                <Check className="w-4 h-4 text-[#DD5036] shrink-0 mt-0.5" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookCall('Pricing Discovery Call');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 hover:border-[#DD5036] text-[#F3EDE6] hover:text-[#DD5036] text-[13.5px] font-medium transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Call</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote('Custom Scope Quote');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13.5px] font-semibold transition-colors cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface CaseStudyDrawerProps {
  project: ProjectCaseStudy | null;
  isAllProjectsMode: boolean;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onStartSimilar: (service: string) => void;
  onClose: () => void;
}

export function CaseStudyDrawer({
  project,
  isAllProjectsMode,
  onSelectProject,
  onStartSimilar,
  onClose,
}: CaseStudyDrawerProps) {
  const isOpen = Boolean(project) || isAllProjectsMode;
  const activeProject = project || SELECTED_WORK[0];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Case Study Details"
      className="fixed inset-0 z-[95] flex justify-end bg-black/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="paper-grain-dark relative w-full max-w-[640px] h-full overflow-y-auto text-[#F3EDE6] border-l border-white/15 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036] tabular-nums">
              SELECTED WORK &nbsp;/&nbsp; {activeProject.number}
            </span>
            <h3 className="mt-1 font-editorial text-[26px] sm:text-[32px] font-bold leading-tight">
              {activeProject.client} <em className="italic text-[#DD5036]">— {activeProject.category}</em>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study drawer"
            className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Project Switcher Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {SELECTED_WORK.map((item) => {
            const active = item.number === activeProject.number;
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => onSelectProject(item)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#DD5036] text-[#141414]'
                    : 'bg-white/10 text-[#EAE3DB]/80 hover:bg-white/20'
                }`}
              >
                {item.number} · {item.category}
              </button>
            );
          })}
        </div>

        {/* Visual Showcase + Primary Metric */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-5 items-center bg-[#181715] border border-white/10 rounded-xl p-4">
          <div className="h-[220px] rounded-lg overflow-hidden bg-[#10100E]">
            <img
              src={activeProject.image}
              alt={activeProject.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DD5036]">
              HEADLINE OUTCOME
            </span>
            <div className="mt-1 font-editorial text-[28px] sm:text-[32px] font-bold text-[#F3EDE6] tabular-nums">
              {activeProject.primaryMetric}
            </div>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#EAE3DB]/80">
              {activeProject.headline}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 pt-3 border-t border-white/12">
              {activeProject.secondaryMetrics.map((m) => (
                <div key={m.label}>
                  <div className="text-[16px] font-bold text-[#F3EDE6] tabular-nums">{m.value}</div>
                  <div className="text-[11px] text-[#EAE3DB]/65">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Challenge & Strategy Breakdown */}
        <div className="mt-6 flex flex-col gap-5">
          <div>
            <h4 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#DD5036]">
              The Challenge
            </h4>
            <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#EAE3DB]/82">
              {activeProject.challenge}
            </p>
          </div>
          <div>
            <h4 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#DD5036]">
              Connected Strategy &amp; Execution
            </h4>
            <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#EAE3DB]/82">
              {activeProject.solution}
            </p>
          </div>
          <div>
            <h4 className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#EAE3DB]/65">
              Channels Activated
            </h4>
            <p className="mt-1.5 text-[13.5px] font-medium text-[#F3EDE6]">
              {activeProject.channels.join('  ·  ')}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartSimilar(activeProject.category);
            }}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13.5px] font-semibold transition-colors cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-[13px] text-[#EAE3DB]/75 hover:text-[#F3EDE6] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface ReviewsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: (context?: string) => void;
}

export function ReviewsDrawer({
  isOpen,
  onClose,
  onOpenQuote,
}: ReviewsDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All Client Reviews"
      className="fixed inset-0 z-[95] flex justify-end bg-black/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="paper-grain-dark relative w-full max-w-[580px] h-full overflow-y-auto text-[#F3EDE6] border-l border-white/15 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              CLIENT TESTIMONIALS
            </span>
            <h3 className="mt-1 font-editorial text-[28px] font-bold">
              Real words. <em className="italic text-[#DD5036]">Real impact.</em>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reviews drawer"
            className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#DD5036] hover:border-[#DD5036] hover:text-[#141414] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="paper-card-ivory text-[#171717] rounded-lg p-5 shadow-md"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#DD5036]">
                  {review.impactTag}
                </span>
                <div className="flex items-center gap-1 text-[#DD5036]">
                  <Star className="w-3.5 h-3.5 fill-current stroke-none" />
                  <span className="text-[12px] font-bold text-[#141414] tabular-nums">
                    {review.rating}
                  </span>
                </div>
              </div>
              <p className="text-[14px] leading-[1.5] text-[#171717]/90">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-3 pt-2.5 border-t border-[#171717]/12 text-[13px] font-bold text-[#141414]">
                {review.author}{' '}
                <span className="font-normal text-[#171717]/70">· {review.role}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 pt-5 border-t border-white/15 flex justify-end">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote('Discovery Call from Client Reviews');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13.5px] font-semibold transition-colors cursor-pointer"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface ServicesDrawerProps {
  selectedService: CoreServiceCard | null;
  isAllServicesOpen: boolean;
  onSelectService: (service: CoreServiceCard) => void;
  onOpenQuote: (serviceTitle: string) => void;
  onBookCall: (serviceTitle: string) => void;
  onOpenPricing: () => void;
  onClose: () => void;
}

export function ServicesDrawer({
  selectedService,
  isAllServicesOpen,
  onSelectService,
  onOpenQuote,
  onBookCall,
  onOpenPricing,
  onClose,
}: ServicesDrawerProps) {
  const isOpen = Boolean(selectedService) || isAllServicesOpen;
  const active = selectedService || CORE_SERVICES[0];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hadicpa Network Services"
      className="fixed inset-0 z-[95] flex justify-end bg-black/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="paper-grain-light relative w-full max-w-[580px] h-full overflow-y-auto text-[#171717] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#171717]/15">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              {active.tag} · IN-HOUSE SERVICE
            </span>
            <h3 className="mt-1 text-[26px] sm:text-[30px] font-extrabold tracking-[-0.025em] text-[#141414]">
              {active.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close services drawer"
            className="w-10 h-10 rounded-full border border-[#171717]/25 flex items-center justify-center hover:bg-[#141414] hover:text-[#F3EDE6] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {CORE_SERVICES.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => onSelectService(svc)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                svc.id === active.id
                  ? 'bg-[#141414] text-[#F3EDE6]'
                  : 'bg-[#171717]/10 text-[#171717] hover:bg-[#171717]/20'
              }`}
            >
              {svc.title}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-xl overflow-hidden bg-[#1D1C1A] aspect-[16/10]">
          <img
            src={active.image}
            alt={active.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-5">
          <div className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#DD5036]">
            {active.outcomeStat}
          </div>
          <p className="mt-2 text-[15px] leading-[1.55] text-[#171717]/85">
            {active.description}
          </p>

          {active.subDisciplines && (
            <div className="mt-4 pt-3.5 border-t border-[#171717]/12">
              <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#171717]/60">
                Included Capabilities
              </div>
              <div className="mt-1.5 text-[13.5px] font-semibold text-[#141414]">
                {active.subDisciplines.join(' · ')}
              </div>
            </div>
          )}

          {active.platforms && (
            <div className="mt-4 pt-3.5 border-t border-[#171717]/12">
              <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#171717]/60">
                Platforms Managed
              </div>
              <div className="mt-1.5 text-[13.5px] font-semibold text-[#141414]">
                {active.platforms.join(' · ')}
              </div>
            </div>
          )}

          <h4 className="mt-5 text-[12px] font-bold tracking-[0.14em] uppercase text-[#171717]/65">
            What&apos;s Included
          </h4>
          <ul className="mt-3 flex flex-col gap-2.5">
            {active.deliverables.map((d) => (
              <li
                key={d}
                className="flex items-start gap-2.5 text-[14px] leading-[1.45] font-medium text-[#141414]"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#DD5036] shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 p-3.5 rounded-xl bg-white/75 border border-[#171717]/12 text-[13px] leading-[1.5] text-[#171717]/80">
            <strong className="text-[#141414]">Transparency Note: </strong>
            {active.transparencyNote}
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-[#171717]/15 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote(active.title);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13px] font-semibold transition-colors cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2]" />
          </button>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookCall(active.title);
              }}
              className="text-[13px] font-semibold text-[#141414] hover:text-[#DD5036] underline decoration-[#171717]/30 cursor-pointer"
            >
              Book a Call
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPricing();
              }}
              className="text-[13px] font-semibold text-[#171717]/75 hover:text-[#DD5036] cursor-pointer"
            >
              View Pricing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={type === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="paper-grain-light relative w-full max-w-[540px] rounded-2xl p-6 sm:p-8 text-[#171717] shadow-2xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal dialog"
          className="absolute right-5 top-5 w-9 h-9 rounded-full border border-[#171717]/25 flex items-center justify-center hover:bg-[#141414] hover:text-[#F3EDE6] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
          {AGENCY_META.legalName.toUpperCase()}
        </span>
        <h3 className="mt-1 font-editorial text-[26px] font-bold text-[#141414]">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
        </h3>
        <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#171717]/82">
          {type === 'privacy' ? (
            <>
              <p>
                {AGENCY_META.legalName} collects contact details voluntarily submitted through our Free Quote, Book a Call, and newsletter forms solely to respond to enquiries and share requested marketing updates across the {AGENCY_META.regions}.
              </p>
              <p>
                We never buy, scrape, sell, or rent contact data. All email communications remain permission-based, and you may request deletion or unsubscribe at any time during working hours ({AGENCY_META.workingHours}).
              </p>
            </>
          ) : (
            <>
              <p>
                Services delivered by {AGENCY_META.legalName} follow mutually approved scopes across Digital Marketing, Email Marketing, and Social Media Marketing. Advertising spend is paid directly by clients to ad platforms and is separate from agency management fees.
              </p>
              <p>
                Because search engines and social algorithms evolve independently, we do not make fixed ranking or guaranteed sales promises—focusing instead on transparent strategy, testing, and measurable enquiries.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
