import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
} from 'lucide-react';
const cardBrandBuilding = 'https://hadicpanetwork.com/media/assets/extracted/card-brand-building.webp';
import { CountryCombobox } from '../components/CountryCombobox';
import {
  DiscoverySchedulePicker,
  formatReadableSchedule,
} from '../components/DiscoverySchedulePicker';
import { SubpageHero } from '../components/SubpageHero';
import { detectLocalTimezone, type CountryOption } from '../data/countries';
import { AGENCY_META } from '../data/landingData';
import { submitLead } from '../lib/leadCapture';
import type { AppRoute } from '../lib/routing';
import { useSubpageMotion } from '../lib/useSubpageMotion';

interface ContactPageProps {
  initialContext?: string;
  onNavigateRoute: (route: AppRoute) => void;
  onOpenQuote: (context?: string) => void;
}

const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Email Marketing',
  'Social Media Marketing',
] as const;

function getTomorrowLocalIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function ContactPage({
  initialContext,
  onNavigateRoute,
  onOpenQuote,
}: ContactPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useSubpageMotion(pageRef, '/contact');

  const [mode, setMode] = useState<'quote' | 'call'>('quote');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryOption | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Digital Marketing']);
  const [selectedDay, setSelectedDay] = useState(() => getTomorrowLocalIso());
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [timezone, setTimezone] = useState(() => detectLocalTimezone());
  const [notes, setNotes] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedTeams, setCopiedTeams] = useState(false);

  const toggleServiceSelection = (serviceTitle: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle)
        ? prev.length > 1
          ? prev.filter((item) => item !== serviceTitle)
          : prev
        : [...prev, serviceTitle]
    );
  };

  const handleCopyTeams = async () => {
    try {
      await navigator.clipboard.writeText(AGENCY_META.teamsId);
      setCopiedTeams(true);
      window.setTimeout(() => setCopiedTeams(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) {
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
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!selectedCountry) {
      setError('Please search and select your country or market.');
      return;
    }
    if (mode === 'call' && (!selectedDay || !selectedSlot)) {
      setError('Please choose any future date and custom time for your call.');
      return;
    }
    if (!consentChecked) {
      setError('Please acknowledge the privacy consent checkbox to proceed.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      await submitLead({
        type: mode,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: company.trim() || undefined,
        country: selectedCountry.name,
        countryCode: selectedCountry.code,
        region: selectedCountry.region,
        lat: selectedCountry.lat,
        lng: selectedCountry.lng,
        services: selectedServices,
        preferredDay: mode === 'call' ? selectedDay : undefined,
        preferredSlot: mode === 'call' ? selectedSlot : undefined,
        timezone: mode === 'call' ? timezone : detectLocalTimezone(),
        notes: notes.trim() || undefined,
        sourcePage: '/contact',
        context: initialContext || 'Contact Page Form',
      });
      setSubmitted(true);
    } catch {
      setError('We could not save your enquiry. Please email or message us via WhatsApp directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={pageRef} className="w-full bg-[#F3EDE6] text-[#171717]">
      <SubpageHero
        eyebrow="CONTACT HADICPA NETWORK"
        breadcrumbLabel="Contact Us"
        headlineTop="Tell us your goals."
        headlineAccent="Hear back in one working day."
        lead="Headquartered in Denver, CO and serving ambitious brands worldwide. Submit a project scope, schedule a discovery call on any date, or reach our team directly."
        ctaLabel="Jump to Form"
        onCtaClick={() => {
          document.getElementById('contact-form-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
        metrics={[
          { value: '1 Day', label: 'Working-day response SLA' },
          { value: 'Mon–Fri', label: '10:00–18:00 support hours' },
          { value: 'Global', label: 'Worldwide client coverage' },
        ]}
        activeNav="contact"
        currentRoute="/contact"
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
      />

      <section
        id="contact-form-section"
        data-reveal-section
        className="paper-grain-light w-full px-5 sm:px-8 lg:px-[2.75%] pt-12 sm:pt-16 pb-18 sm:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Scheduler / Quote Form (No rounded bubbly SaaS box) */}
          <div className="lg:col-span-7 border-t-2 border-[#141414] pt-7" data-reveal-item>
            {submitted ? (
              <div className="py-6">
                <div className="w-12 h-12 rounded-full bg-[#DD5036]/15 text-[#DD5036] flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
                  {mode === 'call' ? 'DISCOVERY CALL REQUESTED' : 'ENQUIRY RECEIVED'}
                </span>
                <h2 className="mt-2 font-editorial text-[30px] sm:text-[36px] font-bold leading-tight text-[#141414]">
                  Thank you, <em className="italic text-[#DD5036]">{name}.</em>
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#171717]/82 max-w-[54ch]">
                  {mode === 'call' ? (
                    <>
                      We logged your call request for{' '}
                      <strong>
                        {formatReadableSchedule(selectedDay, selectedSlot)} ({timezone})
                      </strong>{' '}
                      from <strong>{selectedCountry?.name || 'your region'}</strong> covering{' '}
                      <strong>{selectedServices.join(', ')}</strong>.{' '}
                    </>
                  ) : (
                    <>
                      We received your custom quote enquiry from{' '}
                      <strong>{selectedCountry?.name || 'your region'}</strong> covering{' '}
                      <strong>{selectedServices.join(', ')}</strong>.{' '}
                    </>
                  )}
                  Our strategist will respond to{' '}
                  <span className="underline decoration-[#DD5036]">{email}</span> within one working day.
                </p>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setCompany('');
                      setSelectedCountry(null);
                      setNotes('');
                      setConsentChecked(false);
                    }}
                    className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-semibold transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/15">
                  <div className="flex gap-8">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('quote');
                        setError('');
                      }}
                      className={`pb-3.5 -mb-px border-b-2 text-[14.5px] font-bold transition-colors cursor-pointer ${
                        mode === 'quote'
                          ? 'border-[#DD5036] text-[#141414]'
                          : 'border-transparent text-[#171717]/50 hover:text-[#141414]'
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
                      className={`pb-3.5 -mb-px border-b-2 text-[14.5px] font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                        mode === 'call'
                          ? 'border-[#DD5036] text-[#141414]'
                          : 'border-transparent text-[#171717]/50 hover:text-[#141414]'
                      }`}
                    >
                      <Calendar className="w-4 h-4 text-[#DD5036]" />
                      <span>Book a Discovery Call</span>
                    </button>
                  </div>
                  <span className="pb-3 text-[11.5px] font-semibold text-[#171717]/60">
                    {AGENCY_META.replyWindow}
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
                  <div aria-hidden="true" className="sr-only">
                    <label htmlFor="contact-website-hp">Leave empty</label>
                    <input
                      id="contact-website-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {mode === 'call' && (
                    <DiscoverySchedulePicker
                      selectedDate={selectedDay}
                      onDateChange={setSelectedDay}
                      selectedTime={selectedSlot}
                      onTimeChange={setSelectedSlot}
                      timezone={timezone}
                      onTimezoneChange={setTimezone}
                      variant="editorial"
                    />
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/75 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full border border-[#171717]/22 bg-[#FAF7F2] px-3.5 py-3 text-[14.5px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/75 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full border border-[#171717]/22 bg-[#FAF7F2] px-3.5 py-3 text-[14.5px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/75 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 / +44 / +971 / +92 ..."
                        className="w-full border border-[#171717]/22 bg-[#FAF7F2] px-3.5 py-3 text-[14.5px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/75 mb-1.5">
                        Company / Website
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="yourbrand.com"
                        className="w-full border border-[#171717]/22 bg-[#FAF7F2] px-3.5 py-3 text-[14.5px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                      />
                    </div>
                  </div>

                  <CountryCombobox
                    value={selectedCountry}
                    onChange={setSelectedCountry}
                    variant="editorial-flat"
                    label="Your Country / Target Market"
                    required
                  />

                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/75 mb-2">
                      Services Needed
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {SERVICE_OPTIONS.map((svc) => {
                        const active = selectedServices.includes(svc);
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => toggleServiceSelection(svc)}
                            aria-pressed={active}
                            className={`px-3.5 py-2.5 border text-left text-[13px] font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#141414] border-[#141414] text-[#F3EDE6]'
                                : 'bg-[#FAF7F2] border-[#171717]/20 text-[#171717] hover:border-[#141414]'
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
                    <label htmlFor="contact-notes" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/75 mb-1.5">
                      Project Goals &amp; Context
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your target markets, leads goal, or current channels..."
                      className="w-full border border-[#171717]/22 bg-[#FAF7F2] px-3.5 py-3 text-[14.5px] text-[#141414] focus:outline-none focus:border-[#DD5036] resize-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#171717]/80 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#DD5036] shrink-0 cursor-pointer"
                    />
                    <span>
                      I agree to {AGENCY_META.legalName} storing my enquiry details under the{' '}
                      <a
                        href="/privacy-policy"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateRoute('/privacy-policy');
                        }}
                        className="underline decoration-[#DD5036] font-medium text-[#141414] hover:text-[#DD5036]"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="text-[13px] font-medium text-[#DD5036]">
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#DD5036] disabled:opacity-60 text-[#F3EDE6] text-[14px] font-semibold transition-colors cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? 'Sending Enquiry...'
                          : mode === 'call'
                            ? 'Confirm Discovery Call'
                            : 'Request Free Quote'}
                      </span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Right Concept 2 Contact Stage: Skyline Frame + Signature Vermilion Denver Office Block + Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6" data-reveal-item>
            {/* Tactile Skyline Frame */}
            <div className="bg-white p-2.5 shadow-[0_18px_40px_rgba(23,23,23,0.14)] rotate-[1.4deg]">
              <div className="aspect-[16/9] overflow-hidden bg-[#1D1C1A]">
                <img
                  src={cardBrandBuilding}
                  alt="Denver skyline representing Hadicpa Network US headquarters"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Concept 2 High-Contrast Vermilion Denver Office Callout */}
            <div className="bg-[#DD5036] text-[#141414] p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#141414] shrink-0 mt-1 stroke-[2.2]" />
                <div>
                  <div className="text-[10.5px] font-extrabold tracking-[0.18em] uppercase text-[#141414]/80">
                    US REGISTERED HEADQUARTERS
                  </div>
                  <div className="mt-1 font-editorial text-[24px] font-bold leading-tight text-[#141414]">
                    {AGENCY_META.legalName}
                  </div>
                  <div className="mt-1.5 text-[14.5px] font-semibold text-[#141414]">
                    {AGENCY_META.address}
                  </div>
                  <div className="mt-2 text-[12.5px] font-medium text-[#141414]/85">
                    {AGENCY_META.workingHours} · {AGENCY_META.replyWindow}
                  </div>
                </div>
              </div>
            </div>

            {/* Unboxed Hairline Direct Channels Ledger */}
            <div className="bg-[#11100E] text-[#F3EDE6] p-6 sm:p-7 divide-y divide-white/12">
              <a
                href={AGENCY_META.phoneHref}
                className="flex items-center justify-between gap-4 pb-4 hover:text-[#DD5036] transition-colors tabular-nums"
              >
                <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.12em] text-[#EAE3DB]/60">
                  <Phone className="w-4 h-4 text-[#DD5036]" />
                  <span>US Telephone</span>
                </span>
                <span className="font-bold text-[15px]">{AGENCY_META.phoneDisplay}</span>
              </a>

              <a
                href={AGENCY_META.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 hover:text-[#DD5036] transition-colors tabular-nums"
              >
                <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.12em] text-[#EAE3DB]/60">
                  <MessageCircle className="w-4 h-4 text-[#DD5036]" />
                  <span>WhatsApp</span>
                </span>
                <span className="font-bold text-[15px]">{AGENCY_META.whatsappDisplay}</span>
              </a>

              <a
                href={AGENCY_META.emailHref}
                className="flex items-center justify-between gap-4 py-4 hover:text-[#DD5036] transition-colors break-all"
              >
                <span className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.12em] text-[#EAE3DB]/60 shrink-0">
                  <Mail className="w-4 h-4 text-[#DD5036]" />
                  <span>Email</span>
                </span>
                <span className="font-bold text-[14px] text-right">{AGENCY_META.email}</span>
              </a>

              <div className="flex items-center justify-between gap-3 pt-4">
                <a
                  href={AGENCY_META.teamsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#DD5036] transition-colors min-w-0"
                >
                  <MessageSquare className="w-4 h-4 text-[#DD5036] shrink-0" />
                  <span className="text-[12px] uppercase tracking-[0.12em] text-[#EAE3DB]/60 shrink-0">
                    Teams
                  </span>
                  <span className="font-bold text-[14px] text-[#F3EDE6] truncate">
                    {AGENCY_META.teamsId}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyTeams}
                  aria-label="Copy Teams ID"
                  className="px-2.5 py-1 border border-white/20 hover:border-[#DD5036] text-[11px] font-semibold inline-flex items-center gap-1 text-[#EAE3DB]/85 shrink-0 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedTeams ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
