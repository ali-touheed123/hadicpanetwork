import { useEffect, useState, type FormEvent } from 'react';
import {
  Briefcase,
  Check,
  Mail,
  MessageCircle,
  MessageSquare,
  Trash2,
  X,
} from 'lucide-react';
import {
  COMMON_TIMEZONES,
  detectLocalTimezone,
  findCountryByNameOrCode,
  TARGET_REGIONS,
  type CountryOption,
  type TargetRegion,
} from '../../data/countries';
import { AGENCY_META } from '../../data/landingData';
import type {
  LeadRecord,
  LeadStatus,
  LeadType,
} from '../../lib/leadCapture';
import {
  createAdminLead,
  createCampaign,
  deleteLeadRecord,
  updateLeadFields,
  type CampaignChannel,
} from '../../lib/adminStore';
import { CountryCombobox } from '../CountryCombobox';

interface ThemeProps {
  isNight: boolean;
}

const LEAD_STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'proposal_sent', label: 'Proposal Sent' },
  { value: 'booked', label: 'Booked Call' },
  { value: 'won', label: 'Won Client' },
  { value: 'archived', label: 'Archived' },
];

export function LeadDetailDrawer({
  lead,
  teamsUrl,
  isNight,
  onClose,
  onConvertedToClient,
}: {
  lead: LeadRecord | null;
  teamsUrl: string;
  onClose: () => void;
  onConvertedToClient?: () => void;
} & ThemeProps) {
  const [status, setStatus] = useState<LeadStatus>('new');
  const [region, setRegion] = useState<TargetRegion>('North America');
  const [countryOption, setCountryOption] = useState<CountryOption | null>(null);
  const [estimatedValue, setEstimatedValue] = useState('0');
  const [preferredDay, setPreferredDay] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('');
  const [timezone, setTimezone] = useState('America/Denver');
  const [internalNotes, setInternalNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isConverting, setIsConverting] = useState(false);

  useEffect(() => {
    if (!lead) return;
    setStatus(lead.status);
    const matchedCountry =
      findCountryByNameOrCode(lead.countryCode || lead.country) || null;
    setCountryOption(matchedCountry);
    setRegion(lead.region || matchedCountry?.region || 'North America');
    setEstimatedValue(String(lead.estimatedValue || 0));
    setPreferredDay(lead.preferredDay || '');
    setPreferredSlot(lead.preferredSlot || '');
    setTimezone(lead.timezone || 'America/Denver');
    setInternalNotes(lead.internalNotes || '');
    setConfirmDelete(false);
    setSavedNotice(false);
  }, [lead]);

  if (!lead) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateLeadFields(lead.id, {
        status,
        region,
        country: countryOption?.name || lead.country,
        countryCode: countryOption?.code || lead.countryCode,
        lat: countryOption?.lat ?? lead.lat,
        lng: countryOption?.lng ?? lead.lng,
        preferredDay: preferredDay || undefined,
        preferredSlot: preferredSlot || undefined,
        timezone: timezone || undefined,
        estimatedValue: Number(estimatedValue) || 0,
        internalNotes,
      });
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleConvert = async () => {
    setIsConverting(true);
    try {
      const firstSvc = (lead.services?.[0] || '').toLowerCase();
      let channel: CampaignChannel = 'Full-Funnel Digital';
      if (firstSvc.includes('email')) channel = 'Email Retention';
      else if (firstSvc.includes('social')) channel = 'Social Creative';
      else if (firstSvc.includes('digital')) channel = 'Paid Media';

      await createCampaign({
        clientName: lead.company || lead.name || lead.email,
        contactEmail: lead.email,
        channel,
        region,
        country: countryOption?.name || lead.country,
        countryCode: countryOption?.code || lead.countryCode,
        lat: countryOption?.lat ?? lead.lat,
        lng: countryOption?.lng ?? lead.lng,
        deliverablesCompleted: 1,
        deliverablesTotal: 6,
        monthlyRetainer: Number(estimatedValue) || 2500,
        ownerName: 'Haider Ali',
        status: 'onboarding',
        nextMilestone: 'Account Access & Kickoff Strategy Call',
        leadId: lead.id,
      });

      await updateLeadFields(lead.id, {
        status: 'won',
        region,
        country: countryOption?.name || lead.country,
        countryCode: countryOption?.code || lead.countryCode,
        lat: countryOption?.lat ?? lead.lat,
        lng: countryOption?.lng ?? lead.lng,
        estimatedValue: Number(estimatedValue) || 2500,
        internalNotes,
      });
      setStatus('won');
      if (onConvertedToClient) onConvertedToClient();
    } finally {
      setIsConverting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    await deleteLeadRecord(lead.id);
    onClose();
  };

  const cleanPhone = (lead.phone || '').replace(/[^\d+]/g, '').replace(/^\+/, '');
  const whatsappLink = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        `Hi ${lead.name || 'there'}, thanks for reaching out to Hadicpa Network regarding ${(lead.services || ['your project']).join(', ')}.`
      )}`
    : AGENCY_META.whatsappHref;

  const surface = isNight
    ? 'bg-[#181613] text-[#F3EDE6] border-white/15'
    : 'bg-[#FFFFFF] text-[#141414] border-[#141414]/15';
  const inputCls = isNight
    ? 'bg-[#11100E] border-white/15 text-[#F3EDE6] focus:border-[#DD5036]'
    : 'bg-[#FAF8F5] border-[#141414]/15 text-[#141414] focus:border-[#DD5036]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lead detail drawer"
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        className={`w-full max-w-[460px] h-full border-l flex flex-col justify-between overflow-y-auto p-6 ${surface}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-current/10">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#DD5036]">
                Lead Detail Drawer · {lead.type === 'call' ? 'Discovery Call' : lead.type === 'newsletter' ? 'Subscriber' : 'Quote Request'}
              </div>
              <h2 className="mt-1 text-xl font-bold leading-snug">
                {lead.company || lead.name || lead.email}
              </h2>
              <p className={`text-xs mt-0.5 ${isNight ? 'text-[#EAE3DB]/65' : 'text-[#171717]/60'}`}>
                {lead.name ? `${lead.name} · ` : ''}
                {lead.email}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-8 h-8 rounded-full border border-current/20 flex items-center justify-center hover:border-[#DD5036] hover:text-[#DD5036] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Contact Info */}
          <div
            className={`rounded-xl p-4 border text-[13px] space-y-2 ${
              isNight ? 'bg-[#11100E] border-white/10' : 'bg-[#FAF8F5] border-[#141414]/10'
            }`}
          >
            <div className="flex justify-between gap-2">
              <span className="opacity-60">Services</span>
              <span className="font-medium text-right">
                {(lead.services && lead.services.length > 0 ? lead.services : ['General Inquiry']).join(', ')}
              </span>
            </div>
            {(countryOption || lead.country) && (
              <div className="flex justify-between gap-2">
                <span className="opacity-60">Country / Market</span>
                <span className="font-medium text-right">
                  {countryOption?.name || lead.country} ({region})
                </span>
              </div>
            )}
            {lead.phone && (
              <div className="flex justify-between gap-2">
                <span className="opacity-60">Phone / WhatsApp</span>
                <span className="font-medium tabular-nums">{lead.phone}</span>
              </div>
            )}
            {(lead.preferredDay || lead.preferredSlot) && (
              <div className="flex justify-between gap-2">
                <span className="opacity-60">Requested Call</span>
                <span className="font-medium tabular-nums text-[#DD5036] text-right">
                  {lead.preferredDay || 'Flexible'} · {lead.preferredSlot || 'Flexible'}
                  {lead.timezone ? ` (${lead.timezone})` : ''}
                </span>
              </div>
            )}
            <div className="flex justify-between gap-2">
              <span className="opacity-60">Source Page</span>
              <span className="font-mono text-xs">{lead.sourcePage}</span>
            </div>
          </div>

          {lead.notes && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] opacity-60 mb-1.5">
                Project Message
              </div>
              <p
                className={`text-[13.5px] leading-relaxed rounded-xl p-3.5 border ${
                  isNight ? 'bg-[#11100E] border-white/10' : 'bg-[#FAF8F5] border-[#141414]/10'
                }`}
              >
                {lead.notes}
              </p>
            </div>
          )}

          {/* Pipeline & Value Controls */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.1em] opacity-65 mb-1">
                Pipeline Stage
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as LeadStatus)}
                className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
              >
                {LEAD_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.1em] opacity-65 mb-1">
                Est. Value ($/mo)
              </label>
              <input
                type="number"
                min={0}
                value={estimatedValue}
                onChange={(e) => setEstimatedValue(e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-[13px] tabular-nums outline-none ${inputCls}`}
              />
            </div>
          </div>

          <CountryCombobox
            value={countryOption}
            onChange={(c) => {
              setCountryOption(c);
              setRegion(c.region);
            }}
            variant={isNight ? 'admin-night' : 'admin-day'}
            label="Client Country (Auto-maps Globe Pin)"
          />

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.1em] opacity-65 mb-1">
              Target Region
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as TargetRegion)}
              className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
            >
              {TARGET_REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {(lead.type === 'call' || Boolean(lead.preferredDay)) && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.1em] opacity-65 mb-1">
                  Call Date
                </label>
                <input
                  type="date"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.1em] opacity-65 mb-1">
                  Custom Time
                </label>
                <input
                  type="time"
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-[0.1em] opacity-65 mb-1">
              Internal Team Notes
            </label>
            <textarea
              rows={3}
              value={internalNotes}
              onChange={(e) => setInternalNotes(e.target.value)}
              placeholder="Qualification notes, budget details, or follow-up action items..."
              className={`w-full rounded-lg border px-3 py-2.5 text-[13px] outline-none resize-none ${inputCls}`}
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] font-semibold text-[13px] py-2.5 px-4 transition-colors cursor-pointer disabled:opacity-60"
            >
              {savedNotice ? <Check className="w-4 h-4" /> : null}
              <span>{isSaving ? 'Saving...' : savedNotice ? 'Saved' : 'Save Lead Changes'}</span>
            </button>

            <button
              type="button"
              onClick={handleConvert}
              disabled={isConverting}
              title="Convert to Active Client Campaign"
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                isNight
                  ? 'border-white/20 hover:border-[#DD5036] text-[#F3EDE6]'
                  : 'border-[#141414]/20 hover:border-[#DD5036] text-[#141414]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-[#DD5036]" />
              <span>{isConverting ? 'Converting...' : 'Convert'}</span>
            </button>
          </div>
        </div>

        {/* Bottom Direct Channels + Delete */}
        <div className="pt-5 mt-6 border-t border-current/10 space-y-2.5">
          <a
            href={`mailto:${lead.email}?subject=${encodeURIComponent(
              `Hadicpa Network — Regarding your ${(lead.services || ['Marketing']).join(', ')} request`
            )}`}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] dark:bg-[#F3EDE6] text-[#F3EDE6] dark:text-[#141414] hover:bg-[#DD5036] hover:text-[#141414] text-[13px] font-semibold py-2.5 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Reply via Email</span>
          </a>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-current/20 hover:border-[#DD5036] py-2 text-[12.5px] font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#DD5036]" />
              <span>Open WhatsApp</span>
            </a>
            <a
              href={teamsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-current/20 hover:border-[#DD5036] py-2 text-[12.5px] font-medium transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#DD5036]" />
              <span>Join Teams</span>
            </a>
          </div>
          <button
            type="button"
            onClick={handleDelete}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-[12px] text-[#DD5036] hover:underline cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{confirmDelete ? 'Click again to permanently delete lead' : 'Delete Lead'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}

export function CreateLeadModal({
  isOpen,
  isNight,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
} & ThemeProps) {
  const [type, setType] = useState<LeadType>('quote');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Digital Marketing');
  const [countryOption, setCountryOption] = useState<CountryOption | null>(
    () => findCountryByNameOrCode('US') || null
  );
  const [region, setRegion] = useState<TargetRegion>('North America');
  const [estimatedValue, setEstimatedValue] = useState('2500');
  const [preferredDay, setPreferredDay] = useState(() => new Date().toISOString().slice(0, 10));
  const [preferredSlot, setPreferredSlot] = useState('11:30');
  const [timezone, setTimezone] = useState(() => detectLocalTimezone());
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSaving(true);
    try {
      await createAdminLead({
        type,
        name: name.trim() || company.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        services: [service],
        region,
        country: countryOption?.name,
        countryCode: countryOption?.code,
        lat: countryOption?.lat,
        lng: countryOption?.lng,
        estimatedValue: Number(estimatedValue) || 0,
        preferredDay: type === 'call' ? preferredDay : undefined,
        preferredSlot: type === 'call' ? preferredSlot : undefined,
        timezone: type === 'call' ? timezone : undefined,
        notes: notes.trim(),
        status: type === 'call' ? 'booked' : 'new',
      });
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setNotes('');
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const cardCls = isNight
    ? 'bg-[#181613] border-white/15 text-[#F3EDE6]'
    : 'bg-[#FFFFFF] border-[#141414]/15 text-[#141414]';
  const inputCls = isNight
    ? 'bg-[#11100E] border-white/15 text-[#F3EDE6] focus:border-[#DD5036]'
    : 'bg-[#FAF8F5] border-[#141414]/15 text-[#141414] focus:border-[#DD5036]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[540px] max-h-[90vh] overflow-y-auto rounded-2xl border p-6 shadow-2xl space-y-4 ${cardCls}`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Add Lead or Discovery Call</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-current/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider opacity-65 mb-1">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as LeadType)}
              className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
            >
              <option value="quote">Quote Request</option>
              <option value="call">Discovery Call</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider opacity-65 mb-1">
              Primary Service
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
            >
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Email Marketing">Email Marketing</option>
              <option value="Social Media Marketing">Social Media Marketing</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Contact Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
          />
          <input
            type="text"
            placeholder="Company / Brand"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="email"
            required
            placeholder="Work Email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
          />
          <input
            type="text"
            placeholder="Phone / WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
          />
        </div>

        <CountryCombobox
          value={countryOption}
          onChange={(c) => {
            setCountryOption(c);
            setRegion(c.region);
          }}
          variant={isNight ? 'admin-night' : 'admin-day'}
          label="Client Country"
        />

        <div className="grid grid-cols-2 gap-3">
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as TargetRegion)}
            className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
          >
            {TARGET_REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            placeholder="Est. Value ($)"
            value={estimatedValue}
            onChange={(e) => setEstimatedValue(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-[13px] tabular-nums outline-none ${inputCls}`}
          />
        </div>

        {type === 'call' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10.5px] uppercase tracking-wider opacity-60 mb-1">
                Call Date
              </label>
              <input
                type="date"
                value={preferredDay}
                onChange={(e) => setPreferredDay(e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
              />
            </div>
            <div>
              <label className="block text-[10.5px] uppercase tracking-wider opacity-60 mb-1">
                Custom Time
              </label>
              <input
                type="time"
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
              />
            </div>
            <div>
              <label className="block text-[10.5px] uppercase tracking-wider opacity-60 mb-1">
                Timezone
              </label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className={`w-full rounded-lg border px-2.5 py-2 text-[12.5px] outline-none ${inputCls}`}
              >
                {!COMMON_TIMEZONES.some((t) => t.value === timezone) && (
                  <option value={timezone}>{timezone}</option>
                )}
                {COMMON_TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <textarea
          rows={3}
          placeholder="Scope details or call context..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none resize-none ${inputCls}`}
        />

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-current/20 text-[13px] font-medium cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13px] font-semibold cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Lead'}
          </button>
        </div>
      </form>
    </div>
  );
}

export function CreateCampaignModal({
  isOpen,
  isNight,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
} & ThemeProps) {
  const [clientName, setClientName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [channel, setChannel] = useState<CampaignChannel>('Full-Funnel Digital');
  const [countryOption, setCountryOption] = useState<CountryOption | null>(
    () => findCountryByNameOrCode('US') || null
  );
  const [region, setRegion] = useState<TargetRegion>('North America');
  const [deliverablesTotal, setDeliverablesTotal] = useState('6');
  const [monthlyRetainer, setMonthlyRetainer] = useState('3500');
  const [ownerName, setOwnerName] = useState('Haider Ali');
  const [nextMilestone, setNextMilestone] = useState('Tracking Audit & Funnel Launch');
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !contactEmail.trim()) return;
    setSaving(true);
    try {
      await createCampaign({
        clientName: clientName.trim(),
        contactEmail: contactEmail.trim(),
        channel,
        region,
        country: countryOption?.name,
        countryCode: countryOption?.code,
        lat: countryOption?.lat,
        lng: countryOption?.lng,
        deliverablesCompleted: 0,
        deliverablesTotal: Number(deliverablesTotal) || 6,
        monthlyRetainer: Number(monthlyRetainer) || 0,
        ownerName: ownerName.trim() || 'Haider Ali',
        status: 'active',
        nextMilestone: nextMilestone.trim(),
      });
      setClientName('');
      setContactEmail('');
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const cardCls = isNight
    ? 'bg-[#181613] border-white/15 text-[#F3EDE6]'
    : 'bg-[#FFFFFF] border-[#141414]/15 text-[#141414]';
  const inputCls = isNight
    ? 'bg-[#11100E] border-white/15 text-[#F3EDE6] focus:border-[#DD5036]'
    : 'bg-[#FAF8F5] border-[#141414]/15 text-[#141414] focus:border-[#DD5036]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[520px] max-h-[90vh] overflow-y-auto rounded-2xl border p-6 shadow-2xl space-y-4 ${cardCls}`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">New Client Campaign</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-current/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <input
          type="text"
          required
          placeholder="Client / Company Name *"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
        />

        <input
          type="email"
          required
          placeholder="Client Contact Email *"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
        />

        <CountryCombobox
          value={countryOption}
          onChange={(c) => {
            setCountryOption(c);
            setRegion(c.region);
          }}
          variant={isNight ? 'admin-night' : 'admin-day'}
          label="Client Country"
        />

        <div className="grid grid-cols-2 gap-3">
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value as CampaignChannel)}
            className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
          >
            <option value="Full-Funnel Digital">Full-Funnel Digital</option>
            <option value="Paid Media">Paid Media</option>
            <option value="Email Retention">Email Retention</option>
            <option value="Social Creative">Social Creative</option>
          </select>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as TargetRegion)}
            className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
          >
            {TARGET_REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-[10.5px] uppercase tracking-wider opacity-60 mb-1">
              Retainer ($/mo)
            </label>
            <input
              type="number"
              min={0}
              value={monthlyRetainer}
              onChange={(e) => setMonthlyRetainer(e.target.value)}
              className={`w-full rounded-lg border px-3 py-2 text-[13px] tabular-nums outline-none ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-[10.5px] uppercase tracking-wider opacity-60 mb-1">
              Deliverables
            </label>
            <input
              type="number"
              min={1}
              value={deliverablesTotal}
              onChange={(e) => setDeliverablesTotal(e.target.value)}
              className={`w-full rounded-lg border px-3 py-2 text-[13px] tabular-nums outline-none ${inputCls}`}
            />
          </div>
          <div>
            <label className="block text-[10.5px] uppercase tracking-wider opacity-60 mb-1">
              Lead Owner
            </label>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
            />
          </div>
        </div>

        <input
          type="text"
          placeholder="Next Milestone"
          value={nextMilestone}
          onChange={(e) => setNextMilestone(e.target.value)}
          className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
        />

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-current/20 text-[13px] font-medium cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13px] font-semibold cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Creating...' : 'Create Campaign'}
          </button>
        </div>
      </form>
    </div>
  );
}
