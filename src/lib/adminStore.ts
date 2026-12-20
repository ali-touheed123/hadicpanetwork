import { AGENCY_META } from '../data/landingData';
import {
  isBootstrappedAdminEmail,
  supabase,
} from './supabase';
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

type Unsubscribe = () => void;

function clip(value: string | undefined, maxLen: number): string {
  if (!value) return '';
  return value.trim().slice(0, maxLen);
}

function mapLeadRow(data: Record<string, unknown>): LeadRecord {
  return {
    id: String(data.id),
    type: (data.type as LeadType) || 'quote',
    name: String(data.name || ''),
    email: String(data.email || ''),
    phone: String(data.phone || ''),
    company: String(data.company || ''),
    website: String(data.website || ''),
    services: Array.isArray(data.services) ? data.services.map(String) : [],
    preferredDay: String(data.preferred_day || ''),
    preferredSlot: String(data.preferred_slot || ''),
    timezone: String(data.timezone || 'America/Denver'),
    budget: String(data.budget || ''),
    region: (data.region as TargetRegion) || 'North America',
    country: data.country ? String(data.country) : undefined,
    countryCode: data.country_code ? String(data.country_code) : undefined,
    lat: typeof data.lat === 'number' ? data.lat : undefined,
    lng: typeof data.lng === 'number' ? data.lng : undefined,
    notes: String(data.notes || ''),
    internalNotes: String(data.internal_notes || ''),
    sourcePage: String(data.source_page || '/'),
    context: String(data.context || ''),
    status: (data.status as LeadStatus) || 'new',
    estimatedValue: typeof data.estimated_value === 'number' ? data.estimated_value : 0,
    createdAt: String(data.created_at || new Date().toISOString()),
    updatedAt: String(data.updated_at || new Date().toISOString()),
  };
}

function mapCampaignRow(data: Record<string, unknown>): CampaignRecord {
  return {
    id: String(data.id),
    clientName: String(data.client_name || ''),
    contactEmail: String(data.contact_email || ''),
    channel: (data.channel as CampaignChannel) || 'Full-Funnel Digital',
    region: (data.region as TargetRegion) || 'North America',
    country: data.country ? String(data.country) : undefined,
    countryCode: data.country_code ? String(data.country_code) : undefined,
    lat: typeof data.lat === 'number' ? data.lat : undefined,
    lng: typeof data.lng === 'number' ? data.lng : undefined,
    progress: typeof data.progress === 'number' ? data.progress : 0,
    deliverablesCompleted:
      typeof data.deliverables_completed === 'number' ? data.deliverables_completed : 0,
    deliverablesTotal:
      typeof data.deliverables_total === 'number' ? data.deliverables_total : 1,
    adSpendBilling: String(data.ad_spend_billing || 'Direct Client Billing Verified'),
    monthlyRetainer: typeof data.monthly_retainer === 'number' ? data.monthly_retainer : 0,
    ownerName: String(data.owner_name || 'Haider Ali'),
    status: (data.status as CampaignStatus) || 'active',
    nextMilestone: String(data.next_milestone || ''),
    dueDate: String(data.due_date || ''),
    leadId: data.lead_id ? String(data.lead_id) : undefined,
    createdAt: String(data.created_at || new Date().toISOString()),
    updatedAt: String(data.updated_at || new Date().toISOString()),
  };
}

export async function verifyAdminAccess(
  uid: string,
  email: string | null | undefined,
  emailVerified: boolean
): Promise<boolean> {
  if (!emailVerified) return false;
  if (isBootstrappedAdminEmail(email)) return true;
  const { data } = await supabase
    .from('landing_admins')
    .select('uid')
    .eq('uid', uid)
    .maybeSingle();
  return Boolean(data);
}

export function subscribeLeads(
  onData: (leads: LeadRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const fetchLeads = async () => {
    const { data, error } = await supabase
      .from('landing_leads')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      onError?.(new Error(error.message));
      return;
    }
    onData((data ?? []).map((r) => mapLeadRow(r as Record<string, unknown>)));
  };

  void fetchLeads();

  const channel = supabase
    .channel('landing_leads_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'landing_leads' }, () => {
      void fetchLeads();
    })
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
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
  const resolved = resolveGeoForRecord({
    country: input.country,
    countryCode: input.countryCode,
    lat: input.lat,
    lng: input.lng,
    timezone: input.timezone,
    region: input.region,
  });

  const { error } = await supabase.from('landing_leads').insert({
    id: leadId,
    type: input.type,
    name: clip(input.name, 120),
    email: clip(input.email, 160),
    phone: clip(input.phone, 40),
    company: clip(input.company, 140),
    website: '',
    services: input.services.map((s) => clip(s, 80)).filter(Boolean).slice(0, 10),
    preferred_day: clip(input.preferredDay, 60),
    preferred_slot: clip(input.preferredSlot, 60),
    timezone: clip(input.timezone, 60) || 'America/Denver',
    budget: '',
    region: resolved.region,
    country: clip(input.country || resolved.country, 100),
    country_code: clip(input.countryCode || resolved.countryCode, 8),
    lat: Math.max(-90, Math.min(90, resolved.lat)),
    lng: Math.max(-180, Math.min(180, resolved.lng)),
    notes: clip(input.notes, 2000),
    internal_notes: '',
    source_page: '/admin',
    context: 'Created by Admin',
    status: input.status || 'new',
    estimated_value: Math.max(0, Math.min(10000000, Math.round(input.estimatedValue || 0))),
  });
  if (error) throw new Error(error.message);
  return leadId;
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
  const payload: Record<string, unknown> = {};
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.internalNotes !== undefined) payload.internal_notes = clip(updates.internalNotes, 3000);
  if (updates.estimatedValue !== undefined) {
    payload.estimated_value = Math.max(0, Math.min(10000000, Math.round(updates.estimatedValue)));
  }
  if (updates.region !== undefined) payload.region = updates.region;
  if (updates.country !== undefined) payload.country = clip(updates.country, 100);
  if (updates.countryCode !== undefined) payload.country_code = clip(updates.countryCode, 8);
  if (updates.lat !== undefined) payload.lat = Math.max(-90, Math.min(90, updates.lat));
  if (updates.lng !== undefined) payload.lng = Math.max(-180, Math.min(180, updates.lng));
  if (updates.preferredDay !== undefined) payload.preferred_day = clip(updates.preferredDay, 60);
  if (updates.preferredSlot !== undefined) payload.preferred_slot = clip(updates.preferredSlot, 60);
  if (updates.timezone !== undefined) payload.timezone = clip(updates.timezone, 60);
  if (updates.notes !== undefined) payload.notes = clip(updates.notes, 2000);
  if (updates.company !== undefined) payload.company = clip(updates.company, 140);
  if (updates.name !== undefined) payload.name = clip(updates.name, 120);
  if (updates.phone !== undefined) payload.phone = clip(updates.phone, 40);

  const { error } = await supabase.from('landing_leads').update(payload).eq('id', leadId);
  if (error) throw new Error(error.message);
}

export async function deleteLeadRecord(leadId: string): Promise<void> {
  const { error } = await supabase.from('landing_leads').delete().eq('id', leadId);
  if (error) throw new Error(error.message);
}

export function subscribeCampaigns(
  onData: (campaigns: CampaignRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const fetchCampaigns = async () => {
    const { data, error } = await supabase
      .from('landing_campaigns')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      onError?.(new Error(error.message));
      return;
    }
    onData((data ?? []).map((r) => mapCampaignRow(r as Record<string, unknown>)));
  };

  void fetchCampaigns();

  const channel = supabase
    .channel('landing_campaigns_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'landing_campaigns' }, () => {
      void fetchCampaigns();
    })
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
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

  const { error } = await supabase.from('landing_campaigns').insert({
    id: campaignId,
    client_name: clip(input.clientName, 140) || 'Untitled Client',
    contact_email: clip(input.contactEmail, 160),
    channel: input.channel,
    region: resolved.region,
    country: clip(input.country || resolved.country, 100),
    country_code: clip(input.countryCode || resolved.countryCode, 8),
    lat: Math.max(-90, Math.min(90, resolved.lat)),
    lng: Math.max(-180, Math.min(180, resolved.lng)),
    progress,
    deliverables_completed: done,
    deliverables_total: total,
    ad_spend_billing: 'Direct Client Billing Verified',
    monthly_retainer: Math.max(0, Math.min(10000000, Math.round(input.monthlyRetainer || 0))),
    owner_name: clip(input.ownerName, 100) || 'Haider Ali',
    status: input.status || 'onboarding',
    next_milestone: clip(input.nextMilestone, 180) || 'Kickoff Audit & Tracking Setup',
    due_date:
      clip(input.dueDate, 40) || new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    lead_id: input.leadId ? clip(input.leadId, 128) : '',
  });
  if (error) throw new Error(error.message);
  return campaignId;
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
  const payload: Record<string, unknown> = {};
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.deliverablesCompleted !== undefined) {
    payload.deliverables_completed = Math.max(0, Math.min(500, Math.round(updates.deliverablesCompleted)));
  }
  if (updates.deliverablesTotal !== undefined) {
    payload.deliverables_total = Math.max(1, Math.min(500, Math.round(updates.deliverablesTotal)));
  }
  if (updates.progress !== undefined) {
    payload.progress = Math.max(0, Math.min(100, Math.round(updates.progress)));
  }
  if (updates.nextMilestone !== undefined) payload.next_milestone = clip(updates.nextMilestone, 180);
  if (updates.dueDate !== undefined) payload.due_date = clip(updates.dueDate, 40);
  if (updates.monthlyRetainer !== undefined) {
    payload.monthly_retainer = Math.max(0, Math.min(10000000, Math.round(updates.monthlyRetainer)));
  }

  const { error } = await supabase.from('landing_campaigns').update(payload).eq('id', campaignId);
  if (error) throw new Error(error.message);
}

export async function deleteCampaignRecord(campaignId: string): Promise<void> {
  const { error } = await supabase.from('landing_campaigns').delete().eq('id', campaignId);
  if (error) throw new Error(error.message);
}

export function subscribeWorkspaceSettings(
  onData: (settings: AdminWorkspaceSettings) => void
): Unsubscribe {
  const fetchSettings = async () => {
    const { data, error } = await supabase
      .from('landing_settings')
      .select('*')
      .eq('id', 'workspace')
      .maybeSingle();
    if (error || !data) {
      onData(DEFAULT_WORKSPACE_SETTINGS);
      return;
    }
    onData({
      teamsInviteUrl: String(data.teams_invite_url || AGENCY_META.teamsHref),
      defaultTimezone: String(data.default_timezone || 'America/Denver'),
      blockedSlots: Array.isArray(data.blocked_slots)
        ? data.blocked_slots.map(String).slice(0, 30)
        : [],
      updatedAt: String(data.updated_at || ''),
    });
  };

  void fetchSettings();

  const channel = supabase
    .channel('landing_settings_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'landing_settings' }, () => {
      void fetchSettings();
    })
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

export async function saveWorkspaceSettings(
  settings: Omit<AdminWorkspaceSettings, 'updatedAt'>
): Promise<void> {
  const { error } = await supabase.from('landing_settings').upsert({
    id: 'workspace',
    teams_invite_url: clip(settings.teamsInviteUrl, 300) || AGENCY_META.teamsHref,
    default_timezone: clip(settings.defaultTimezone, 60) || 'America/Denver',
    blocked_slots: settings.blockedSlots.map((s) => clip(s, 80)).filter(Boolean).slice(0, 30),
  });
  if (error) throw new Error(error.message);
}

export function subscribeAdmins(
  onData: (admins: AdminMemberRecord[]) => void
): Unsubscribe {
  const fetchAdmins = async () => {
    const { data, error } = await supabase.from('landing_admins').select('*');
    if (error) return;
    onData(
      (data ?? []).map((d) => ({
        uid: String(d.uid),
        email: String(d.email || ''),
        displayName: String(d.display_name || ''),
        role: d.role === 'owner' ? 'owner' : 'manager',
        createdAt: String(d.created_at || ''),
        updatedAt: String(d.updated_at || ''),
      }))
    );
  };

  void fetchAdmins();

  const channel = supabase
    .channel('landing_admins_changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'landing_admins' }, () => {
      void fetchAdmins();
    })
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

export async function addAdminMember(input: {
  uid: string;
  email: string;
  displayName: string;
  role: 'owner' | 'manager';
}): Promise<void> {
  const safeUid = input.uid.trim();
  if (!/^[0-9a-f-]{36}$/i.test(safeUid)) {
    throw new Error('Admin Supabase User UUID must be a valid UUID.');
  }
  const { error } = await supabase.from('landing_admins').upsert({
    uid: safeUid,
    email: clip(input.email, 160),
    display_name: clip(input.displayName, 120),
    role: input.role,
  });
  if (error) throw new Error(error.message);
}

export async function removeAdminMember(uid: string): Promise<void> {
  const { error } = await supabase.from('landing_admins').delete().eq('uid', uid);
  if (error) throw new Error(error.message);
}
