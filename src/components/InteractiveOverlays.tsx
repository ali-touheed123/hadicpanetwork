import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Star, X } from 'lucide-react';
import {
  CORE_SERVICES,
  SELECTED_WORK,
  TESTIMONIALS,
  type CoreServiceCard,
  type ProjectCaseStudy,
} from '../data/landingData';

interface QuoteModalProps {
  isOpen: boolean;
  initialContext?: string;
  onClose: () => void;
}

export function QuoteModal({
  isOpen,
  initialContext,
  onClose,
}: QuoteModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(initialContext || 'Connected Growth Strategy');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialContext) setService(initialContext);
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email.');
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
    setCompany('');
    setNotes('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      onClick={resetAndClose}
    >
      <div
        className="paper-grain-light relative w-full max-w-[560px] rounded-2xl border border-[#171717]/15 text-[#171717] shadow-[0_28px_70px_rgba(0,0,0,0.45)] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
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
          <div className="py-6">
            <div className="w-11 h-11 rounded-full bg-[#DD5036]/15 text-[#DD5036] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              REQUEST RECEIVED
            </span>
            <h3
              id="quote-modal-title"
              className="mt-2 font-editorial text-[28px] sm:text-[32px] font-bold leading-tight text-[#141414]"
            >
              We&apos;ll be in touch, <em className="italic text-[#DD5036]">{name}.</em>
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.55] text-[#171717]/80">
              Our strategy lead is reviewing your goals for <strong>{service}</strong> and will reply to{' '}
              <span className="underline decoration-[#DD5036]">{email}</span> within one business day.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              <span>Back to Page</span>
            </button>
          </div>
        ) : (
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              START A CONVERSATION
            </span>
            <h3
              id="quote-modal-title"
              className="mt-1.5 font-editorial text-[28px] sm:text-[34px] font-bold leading-[1.05] text-[#141414]"
            >
              Let&apos;s <em className="italic text-[#DD5036]">grow</em> your brand.
            </h3>
            <p className="mt-2 text-[14px] text-[#171717]/75">
              Tell us where you want to scale and we&apos;ll prepare a tailored marketing roadmap.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-name" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/80 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/80 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-company" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Company / Brand
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nova Studio"
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/80 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  />
                </div>
                <div>
                  <label htmlFor="quote-service" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                    Primary Focus
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-lg border border-[#171717]/20 bg-white/80 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036]"
                  >
                    <option value="Connected Growth Strategy">Connected Growth Strategy</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Email Marketing">Email Marketing</option>
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="Brand Strategy">Brand Strategy</option>
                    <option value="Paid Advertising">Paid Advertising</option>
                    <option value="Web Development">Web Development</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="quote-notes" className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-[#171717]/80 mb-1.5">
                  Goals &amp; Timeline
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your current growth targets, channels, or launch timeline..."
                  className="w-full rounded-lg border border-[#171717]/20 bg-white/80 px-3.5 py-2.5 text-[14px] text-[#141414] focus:outline-none focus:border-[#DD5036] resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[12.5px] font-medium text-[#DD5036]">
                  {error}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-5 py-2.5 rounded-full border border-[#171717]/25 text-[13.5px] font-medium text-[#171717] hover:bg-[#171717]/5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                </button>
              </div>
            </form>
          </div>
        )}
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
            <span>Plan a Similar Campaign</span>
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
            <span>Book Your Strategy Call</span>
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
  onClose: () => void;
}

export function ServicesDrawer({
  selectedService,
  isAllServicesOpen,
  onSelectService,
  onOpenQuote,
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
        className="paper-grain-light relative w-full max-w-[560px] h-full overflow-y-auto text-[#171717] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#171717]/15">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DD5036]">
              {active.tag}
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

          <h4 className="mt-6 text-[12px] font-bold tracking-[0.14em] uppercase text-[#171717]/65">
            Core Deliverables
          </h4>
          <ul className="mt-3 flex flex-col gap-2.5">
            {active.deliverables.map((d) => (
              <li
                key={d}
                className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#141414]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#DD5036] shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-6 border-t border-[#171717]/15 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuote(active.title);
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] hover:bg-[#DD5036] text-[#F3EDE6] text-[13.5px] font-semibold transition-colors cursor-pointer"
          >
            <span>Get a Quote for {active.title}</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2]" />
          </button>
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
        className="paper-grain-light relative w-full max-w-[520px] rounded-2xl p-6 sm:p-8 text-[#171717] shadow-2xl"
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
          HADICPA NETWORK
        </span>
        <h3 className="mt-1 font-editorial text-[26px] font-bold text-[#141414]">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
        </h3>
        <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#171717]/80">
          {type === 'privacy' ? (
            <>
              <p>
                Hadicpa Network collects contact details voluntarily submitted through consultation and newsletter forms solely to respond to inquiries and share marketing insights.
              </p>
              <p>
                We never sell client or subscriber contact information to third parties. You may request deletion or unsubscribe from updates at any time.
              </p>
            </>
          ) : (
            <>
              <p>
                All creative concepts, strategy frameworks, and case study metrics presented on Hadicpa Network are provided for informational review and agency evaluation.
              </p>
              <p>
                Campaign engagements, deliverables, and performance scopes are governed by mutually executed client statements of work.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
