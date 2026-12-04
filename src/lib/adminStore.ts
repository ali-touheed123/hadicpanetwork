import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { AGENCY_META } from '../data/landingData';
import {
  db,
  handleFirestoreError,
  isBootstrappedAdminEmail,
  OperationType,
} from './firebase';
import {
  resolveGeoForRecord,
  type TargetRegion,
} from '../data/countries';
import type {
  LeadRecord,
  LeadStatus,
  LeadType,
} from './leadCapture';

export type CampaignChannel =
  | 'Paid Media'
  | 'Email Retention'
  | 'Social Creative'
  | 'Full-Funnel Digital';

export type CampaignStatus = 'onboarding' | 'active' | 'paused' | 'completed';

export interface CampaignRecord {
  id: string;
  clientName: string;
  contactEmail: string;
  channel: CampaignChannel;
  region: TargetRegion;
  country?: string;
  countryCode?: string;
  lat?: number;
  lng?: number;
  progress: number;
  deliverablesCompleted: number;
  deliverablesTotal: number;
  adSpendBilling: string;
  monthlyRetainer: number;
  ownerName: string;
  status: CampaignStatus;
  nextMilestone: string;
  dueDate: string;
  leadId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminMemberRecord {
  uid: string;
  email: string;
  displayName: string;
  role: 'owner' | 'manager';
  createdAt: string;
  updatedAt: string;
}

export interface AdminWorkspaceSettings {
  teamsInviteUrl: string;
  defaultTimezone: string;
  blockedSlots: string[];
  updatedAt: string;
}

export const DEFAULT_WORKSPACE_SETTINGS: AdminWorkspaceSettings = {
  teamsInviteUrl: AGENCY_META.teamsHref,
  defaultTimezone: 'America/Denver',
  blockedSlots: [],
  updatedAt: '',
};

function tsToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

function clip(value: string | undefined, maxLen: number): string {
  if (!value) return '';
  return value.trim().slice(0, maxLen);
}

export async function verifyAdminAccess(
  uid: string,
  email: string | null | undefined,
  emailVerified: boolean
): Promise<boolean> {
  if (!emailVerified) return false;
  if (isBootstrappedAdminEmail(email)) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function subscribeLeads(
  onData: (leads: LeadRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'leads';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const items: LeadRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          type: (data.type as LeadType) || 'quote',
          name: String(data.name || ''),
          email: String(data.email || ''),
          phone: String(data.phone || ''),
          company: String(data.company || ''),
          website: String(data.website || ''),
          services: Array.isArray(data.services) ? data.services.map(String) : [],
          preferredDay: String(data.preferredDay || ''),
          preferredSlot: String(data.preferredSlot || ''),
          timezone: String(data.timezone || 'America/Denver'),
          budget: String(data.budget || ''),
          region: (data.region as TargetRegion) || 'North America',
          country: data.country ? String(data.country) : undefined,
          countryCode: data.countryCode ? String(data.countryCode) : undefined,
          lat: typeof data.lat === 'number' ? data.lat : undefined,
          lng: typeof data.lng === 'number' ? data.lng : undefined,
          notes: String(data.notes || ''),
          internalNotes: String(data.internalNotes || ''),
          sourcePage: String(data.sourcePage || '/'),
          context: String(data.context || ''),
          status: (data.status as LeadStatus) || 'new',
          estimatedValue: typeof data.estimatedValue === 'number' ? data.estimatedValue : 0,
          createdAt: tsToIso(data.createdAt),
          updatedAt: tsToIso(data.updatedAt),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function createAdminLead(input: {
  type: LeadType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  services: string[];
  preferredDay?: string;
  preferredSlot?: string;
  timezone?: string;
  region: TargetRegion;
  country?: string;
  countryCode?: string;
  lat?: number;
  lng?: number;
  estimatedValue: number;
  notes?: string;
  status?: LeadStatus;
}): Promise<string> {
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `leads/${leadId}`;
  const resolved = resolveGeoForRecord({
    country: input.country,
    countryCode: input.countryCode,
    lat: input.lat,
    lng: input.lng,
    timezone: input.timezone,
    region: input.region,
  });
  try {
    await setDoc(doc(db, 'leads', leadId), {
      type: input.type,
      name: clip(input.name, 120),
      email: clip(input.email, 160),
      phone: clip(input.phone, 40),
      company: clip(input.company, 140),
      website: '',
      services: input.services.map((s) => clip(s, 80)).filter(Boolean).slice(0, 10),
      preferredDay: clip(input.preferredDay, 60),
      preferredSlot: clip(input.preferredSlot, 60),
      timezone: clip(input.timezone, 60) || 'America/Denver',
      budget: '',
      region: resolved.region,
      country: clip(input.country || resolved.country, 100),
      countryCode: clip(input.countryCode || resolved.countryCode, 8),
      lat: Math.max(-90, Math.min(90, resolved.lat)),
      lng: Math.max(-180, Math.min(180, resolved.lng)),
      notes: clip(input.notes, 2000),
      internalNotes: '',
      sourcePage: '/admin',
      context: 'Created by Admin',
      status: input.status || 'new',
      estimatedValue: Math.max(0, Math.min(10000000, Math.round(input.estimatedValue || 0))),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return leadId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateLeadFields(
  leadId: string,
  updates: Partial<{
    status: LeadStatus;
    internalNotes: string;
    estimatedValue: number;
    region: TargetRegion;
    country: string;
    countryCode: string;
    lat: number;
    lng: number;
    preferredDay: string;
    preferredSlot: string;
    timezone: string;
    notes: string;
    company: string;
    name: string;
    phone: string;
  }>
): Promise<void> {
  const path = `leads/${leadId}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.internalNotes !== undefined) {
    payload.internalNotes = clip(updates.internalNotes, 3000);
  }
  if (updates.estimatedValue !== undefined) {
    payload.estimatedValue = Math.max(0, Math.min(10000000, Math.round(updates.estimatedValue)));
  }
  if (updates.region !== undefined) payload.region = updates.region;
  if (updates.country !== undefined) payload.country = clip(updates.country, 100);
  if (updates.countryCode !== undefined) payload.countryCode = clip(updates.countryCode, 8);
  if (updates.lat !== undefined) payload.lat = Math.max(-90, Math.min(90, updates.lat));
  if (updates.lng !== undefined) payload.lng = Math.max(-180, Math.min(180, updates.lng));
  if (updates.preferredDay !== undefined) {
    payload.preferredDay = clip(updates.preferredDay, 60);
  }
  if (updates.preferredSlot !== undefined) {
    payload.preferredSlot = clip(updates.preferredSlot, 60);
  }
  if (updates.timezone !== undefined) payload.timezone = clip(updates.timezone, 60);
  if (updates.notes !== undefined) payload.notes = clip(updates.notes, 2000);
  if (updates.company !== undefined) payload.company = clip(updates.company, 140);
  if (updates.name !== undefined) payload.name = clip(updates.name, 120);
  if (updates.phone !== undefined) payload.phone = clip(updates.phone, 40);

  try {
    await updateDoc(doc(db, 'leads', leadId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteLeadRecord(leadId: string): Promise<void> {
  const path = `leads/${leadId}`;
  try {
    await deleteDoc(doc(db, 'leads', leadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeCampaigns(
  onData: (campaigns: CampaignRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'campaigns';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const items: CampaignRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          clientName: String(data.clientName || ''),
          contactEmail: String(data.contactEmail || ''),
          channel: (data.channel as CampaignChannel) || 'Full-Funnel Digital',
          region: (data.region as TargetRegion) || 'North America',
          country: data.country ? String(data.country) : undefined,
          countryCode: data.countryCode ? String(data.countryCode) : undefined,
          lat: typeof data.lat === 'number' ? data.lat : undefined,
          lng: typeof data.lng === 'number' ? data.lng : undefined,
          progress: typeof data.progress === 'number' ? data.progress : 0,
          deliverablesCompleted:
            typeof data.deliverablesCompleted === 'number' ? data.deliverablesCompleted : 0,
          deliverablesTotal:
            typeof data.deliverablesTotal === 'number' ? data.deliverablesTotal : 1,
          adSpendBilling: String(data.adSpendBilling || 'Direct Client Billing Verified'),
          monthlyRetainer: typeof data.monthlyRetainer === 'number' ? data.monthlyRetainer : 0,
          ownerName: String(data.ownerName || 'Haider Ali'),
          status: (data.status as CampaignStatus) || 'active',
          nextMilestone: String(data.nextMilestone || ''),
          dueDate: String(data.dueDate || ''),
          leadId: data.leadId ? String(data.leadId) : undefined,
          createdAt: tsToIso(data.createdAt),
          updatedAt: tsToIso(data.updatedAt),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function createCampaign(input: {
  clientName: string;
  contactEmail: string;
  channel: CampaignChannel;
  region: TargetRegion;
  country?: string;
  countryCode?: string;
  lat?: number;
  lng?: number;
  deliverablesCompleted?: number;
  deliverablesTotal: number;
  monthlyRetainer: number;
  ownerName: string;
  status?: CampaignStatus;
  nextMilestone?: string;
  dueDate?: string;
  leadId?: string;
}): Promise<string> {
  const campaignId = `cmp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const total = Math.max(1, Math.min(500, Math.round(input.deliverablesTotal)));
  const done = Math.max(0, Math.min(total, Math.round(input.deliverablesCompleted ?? 0)));
  const progress = Math.round((done / total) * 100);
  const resolved = resolveGeoForRecord({
    country: input.country,
    countryCode: input.countryCode,
    lat: input.lat,
    lng: input.lng,
    region: input.region,
  });

  const path = `campaigns/${campaignId}`;
  try {
    await setDoc(doc(db, 'campaigns', campaignId), {
      clientName: clip(input.clientName, 140) || 'Untitled Client',
      contactEmail: clip(input.contactEmail, 160),
      channel: input.channel,
      region: resolved.region,
      country: clip(input.country || resolved.country, 100),
      countryCode: clip(input.countryCode || resolved.countryCode, 8),
      lat: Math.max(-90, Math.min(90, resolved.lat)),
      lng: Math.max(-180, Math.min(180, resolved.lng)),
      progress,
      deliverablesCompleted: done,
      deliverablesTotal: total,
      adSpendBilling: 'Direct Client Billing Verified',
      monthlyRetainer: Math.max(0, Math.min(10000000, Math.round(input.monthlyRetainer || 0))),
      ownerName: clip(input.ownerName, 100) || 'Haider Ali',
      status: input.status || 'onboarding',
      nextMilestone: clip(input.nextMilestone, 180) || 'Kickoff Audit & Tracking Setup',
      dueDate: clip(input.dueDate, 40) || new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      leadId: input.leadId ? clip(input.leadId, 128) : '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return campaignId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCampaignFields(
  campaignId: string,
  updates: Partial<{
    status: CampaignStatus;
    deliverablesCompleted: number;
    deliverablesTotal: number;
    progress: number;
    nextMilestone: string;
    dueDate: string;
    monthlyRetainer: number;
  }>
): Promise<void> {
  const path = `campaigns/${campaignId}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.deliverablesCompleted !== undefined) {
    payload.deliverablesCompleted = Math.max(0, Math.min(500, Math.round(updates.deliverablesCompleted)));
  }
  if (updates.deliverablesTotal !== undefined) {
    payload.deliverablesTotal = Math.max(1, Math.min(500, Math.round(updates.deliverablesTotal)));
  }
  if (updates.progress !== undefined) {
    payload.progress = Math.max(0, Math.min(100, Math.round(updates.progress)));
  }
  if (updates.nextMilestone !== undefined) {
    payload.nextMilestone = clip(updates.nextMilestone, 180);
  }
  if (updates.dueDate !== undefined) payload.dueDate = clip(updates.dueDate, 40);
  if (updates.monthlyRetainer !== undefined) {
    payload.monthlyRetainer = Math.max(0, Math.min(10000000, Math.round(updates.monthlyRetainer)));
  }

  try {
    await updateDoc(doc(db, 'campaigns', campaignId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCampaignRecord(campaignId: string): Promise<void> {
  const path = `campaigns/${campaignId}`;
  try {
    await deleteDoc(doc(db, 'campaigns', campaignId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeWorkspaceSettings(
  onData: (settings: AdminWorkspaceSettings) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'adminSettings', 'workspace'),
    (snap) => {
      if (!snap.exists()) {
        onData(DEFAULT_WORKSPACE_SETTINGS);
        return;
      }
      const data = snap.data();
      onData({
        teamsInviteUrl: String(data.teamsInviteUrl || AGENCY_META.teamsHref),
        defaultTimezone: String(data.defaultTimezone || 'America/Denver'),
        blockedSlots: Array.isArray(data.blockedSlots)
          ? data.blockedSlots.map(String).slice(0, 30)
          : [],
        updatedAt: tsToIso(data.updatedAt),
      });
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'adminSettings/workspace');
    }
  );
}

export async function saveWorkspaceSettings(
  settings: Omit<AdminWorkspaceSettings, 'updatedAt'>
): Promise<void> {
  const path = 'adminSettings/workspace';
  try {
    await setDoc(doc(db, 'adminSettings', 'workspace'), {
      teamsInviteUrl: clip(settings.teamsInviteUrl, 300) || AGENCY_META.teamsHref,
      defaultTimezone: clip(settings.defaultTimezone, 60) || 'America/Denver',
      blockedSlots: settings.blockedSlots.map((s) => clip(s, 80)).filter(Boolean).slice(0, 30),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeAdmins(
  onData: (admins: AdminMemberRecord[]) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, 'admins'),
    (snap) => {
      const items: AdminMemberRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          uid: d.id,
          email: String(data.email || ''),
          displayName: String(data.displayName || ''),
          role: data.role === 'owner' ? 'owner' : 'manager',
          createdAt: tsToIso(data.createdAt),
          updatedAt: tsToIso(data.updatedAt),
        };
      });
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'admins');
    }
  );
}

export async function addAdminMember(input: {
  uid: string;
  email: string;
  displayName: string;
  role: 'owner' | 'manager';
}): Promise<void> {
  const safeUid = input.uid.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  if (!safeUid) {
    throw new Error('Admin Firebase UID must contain alphanumeric characters, dashes, or underscores.');
  }
  const path = `admins/${safeUid}`;
  try {
    await setDoc(doc(db, 'admins', safeUid), {
      email: clip(input.email, 160),
      displayName: clip(input.displayName, 120),
      role: input.role,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminMember(uid: string): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
