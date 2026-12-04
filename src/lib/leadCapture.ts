import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  findCountryByNameOrCode,
  resolveGeoForRecord,
  type TargetRegion,
} from '../data/countries';
import { db, handleFirestoreError, OperationType } from './firebase';

export type { TargetRegion };

export type LeadType = 'quote' | 'call' | 'newsletter';

export type LeadStatus =
  | 'new'
  | 'qualified'
  | 'proposal_sent'
  | 'booked'
  | 'won'
  | 'archived';

export interface LeadSubmissionInput {
  type: LeadType;
  name?: string;
  email: string;
  phone?: string;
  company?: string;
  website?: string;
  services?: string[];
  preferredDay?: string;
  preferredSlot?: string;
  timezone?: string;
  budget?: string;
  region?: TargetRegion;
  country?: string;
  countryCode?: string;
  lat?: number;
  lng?: number;
  notes?: string;
  sourcePage: string;
  context?: string;
}

export interface LeadRecord extends LeadSubmissionInput {
  id: string;
  status: LeadStatus;
  internalNotes: string;
  estimatedValue: number;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'hadicpa_leads_queue_v1';

function clip(value: string | undefined, maxLen: number): string {
  if (!value) return '';
  return value.trim().slice(0, maxLen);
}

function inferRegionFromText(input: LeadSubmissionInput): TargetRegion {
  if (input.region) return input.region;
  const matched = findCountryByNameOrCode(input.country || input.countryCode);
  if (matched) return matched.region;

  const hay = `${input.phone || ''} ${input.notes || ''} ${input.context || ''} ${input.timezone || ''}`.toLowerCase();
  if (
    hay.includes('dubai') ||
    hay.includes('uae') ||
    hay.includes('saudi') ||
    hay.includes('riyadh') ||
    hay.includes('qatar') ||
    hay.includes('gulf') ||
    hay.includes('+971') ||
    hay.includes('+966')
  ) {
    return 'Gulf & MENA';
  }
  if (hay.includes('uk') || hay.includes('london') || hay.includes('+44') || hay.includes('europe')) {
    return 'UK & Europe';
  }
  if (hay.includes('pakistan') || hay.includes('+92') || hay.includes('singapore') || hay.includes('australia') || hay.includes('india')) {
    return 'Asia-Pacific';
  }
  return 'Global';
}

export function getStoredLeads(): LeadRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LeadRecord[]) : [];
  } catch {
    return [];
  }
}

/**
 * Unified submission pipeline across Contact page, Quote/Call modal,
 * and Footer newsletter—writes directly into Firestore /leads with strict schema enforcement.
 */
export async function submitLead(input: LeadSubmissionInput): Promise<LeadRecord> {
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const nowIso = new Date().toISOString();
  const safeServices = (input.services ?? [])
    .map((s) => clip(s, 80))
    .filter(Boolean)
    .slice(0, 10);

  const safeTimezone = clip(
    input.timezone ||
      (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'America/Denver'),
    60
  );
  const safeRegion = inferRegionFromText(input);
  const resolvedGeo = resolveGeoForRecord({
    country: input.country,
    countryCode: input.countryCode,
    lat: input.lat,
    lng: input.lng,
    timezone: safeTimezone,
    region: safeRegion,
  });

  const safeEmail = clip(input.email, 160);
  const safeSourcePage = clip(input.sourcePage || '/', 120) || '/';

  const firestorePayload: Record<string, unknown> = {
    type: input.type,
    name: clip(input.name, 120),
    email: safeEmail,
    phone: clip(input.phone, 40),
    company: clip(input.company, 140),
    website: clip(input.website, 200),
    services: safeServices,
    preferredDay: clip(input.preferredDay, 60),
    preferredSlot: clip(input.preferredSlot, 60),
    timezone: safeTimezone,
    budget: clip(input.budget, 80),
    region: resolvedGeo.region,
    country: clip(input.country || resolvedGeo.country, 100),
    countryCode: clip(input.countryCode || resolvedGeo.countryCode, 8),
    lat: Math.max(-90, Math.min(90, resolvedGeo.lat)),
    lng: Math.max(-180, Math.min(180, resolvedGeo.lng)),
    notes: clip(input.notes, 2000),
    internalNotes: '',
    sourcePage: safeSourcePage,
    context: clip(input.context, 140),
    status: 'new' as const,
    estimatedValue: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'leads', leadId), firestorePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `leads/${leadId}`);
  }

  const record: LeadRecord = {
    ...input,
    id: leadId,
    name: String(firestorePayload.name),
    email: safeEmail,
    phone: String(firestorePayload.phone),
    company: String(firestorePayload.company),
    website: String(firestorePayload.website),
    services: safeServices,
    preferredDay: String(firestorePayload.preferredDay),
    preferredSlot: String(firestorePayload.preferredSlot),
    timezone: safeTimezone,
    budget: String(firestorePayload.budget),
    region: resolvedGeo.region,
    country: String(firestorePayload.country),
    countryCode: String(firestorePayload.countryCode),
    lat: Number(firestorePayload.lat),
    lng: Number(firestorePayload.lng),
    notes: String(firestorePayload.notes),
    internalNotes: '',
    sourcePage: safeSourcePage,
    context: String(firestorePayload.context),
    status: 'new',
    estimatedValue: 0,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  try {
    const existing = getStoredLeads();
    const updated = [record, ...existing].slice(0, 50);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore local storage quota limits
  }

  return record;
}
