import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { HLogoMark } from '../components/HLogoMark';
import {
  mapSupabaseUser,
  signInWithEmailAdmin,
  signInWithGoogleAdmin,
  signOutAdmin,
  supabase,
  testSupabaseConnection,
  type AdminAuthUser,
} from '../lib/supabase';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Globe2,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Minus,
  Moon,
  Plus,
  Search,
  Settings,
  ShieldAlert,
  Sun,
  Trash2,
} from 'lucide-react';
import {
  addAdminMember,
  DEFAULT_WORKSPACE_SETTINGS,
  deleteCampaignRecord,
  removeAdminMember,
  saveWorkspaceSettings,
  subscribeAdmins,
  subscribeCampaigns,
  subscribeLeads,
  subscribeWorkspaceSettings,
  updateCampaignFields,
  updateLeadFields,
  verifyAdminAccess,
  type AdminMemberRecord,
  type AdminWorkspaceSettings,
  type CampaignChannel,
  type CampaignRecord,
} from '../lib/adminStore';
import type { LeadRecord, LeadStatus } from '../lib/leadCapture';
import type { AppRoute } from '../lib/routing';
import {
  ChannelComparisonBars,
  CloseRateGauge,
  PipelineFunnelStream,
  RegionalLeadMap,
  VelocitySplineChart,
} from '../components/admin/AdminCharts';
import {
  CreateCampaignModal,
  CreateLeadModal,
  LeadDetailDrawer,
} from '../components/admin/AdminModals';

type AdminTab = 'overview' | 'inbox' | 'calls' | 'clients' | 'analytics' | 'settings';

const CALL_TIME_SLOTS = ['10:00', '11:30', '13:30', '15:00', '16:30'] as const;

function downloadCsv(filename: string, rows: string[][]) {
  const escaped = rows.map((row) =>
    row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')
  );
  const blob = new Blob([escaped.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function getStatusLabel(status: LeadStatus): string {
  if (status === 'proposal_sent') return 'Proposal Sent';
  if (status === 'booked') return 'Booked Call';
  if (status === 'qualified') return 'Qualified';
  if (status === 'won') return 'Won';
  if (status === 'archived') return 'Archived';
  return 'New';
}

function getStatusBadgeClasses(status: LeadStatus, isNight: boolean): string {
  if (status === 'won') return 'text-[#10B981] font-semibold';
  if (status === 'booked' || status === 'proposal_sent') return 'text-[#DD5036] font-semibold';
  if (status === 'qualified') {
    return isNight ? 'text-[#F59E0B] font-semibold' : 'text-[#141414] font-semibold';
  }
  if (status === 'archived') {
    return isNight ? 'text-[#EAE3DB]/40' : 'text-[#171717]/40';
  }
  return 'text-[#DD5036] font-bold';
}

function getWeekDates(weekOffset: number) {
  const now = new Date();
  const mondayOffset = (now.getDay() + 6) % 7;
  const start = new Date(now);
  start.setDate(now.getDate() - mondayOffset + weekOffset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return {
      iso: d.toISOString().slice(0, 10),
      dayNum: d.toLocaleDateString('en-US', { day: '2-digit' }),
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
      fullLabel: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
  });
}

export function AdminPanelPage({
  onNavigateRoute,
}: {
  onNavigateRoute: (route: AppRoute) => void;
}) {
  const [theme, setTheme] = useState<'day' | 'night'>(() => {
    if (typeof window === 'undefined') return 'day';
    return window.localStorage.getItem('hadicpa_admin_theme') === 'night' ? 'night' : 'day';
  });

  const isNight = theme === 'night';

  const toggleTheme = () => {
    const next = isNight ? 'day' : 'night';
    setTheme(next);
    try {
      window.localStorage.setItem('hadicpa_admin_theme', next);
    } catch {
      // ignore
    }
  };

  // Auth State
  const [user, setUser] = useState<AdminAuthUser | null>(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Data Subscriptions
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [admins, setAdmins] = useState<AdminMemberRecord[]>([]);
  const [settings, setSettings] = useState<AdminWorkspaceSettings>(DEFAULT_WORKSPACE_SETTINGS);
  const [dataReady, setDataReady] = useState(false);

  // Navigation & Filters
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [inboxFilter, setInboxFilter] = useState<'all' | LeadStatus>('all');
  const [clientChannelFilter, setClientChannelFilter] = useState<'all' | CampaignChannel>('all');
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [createLeadOpen, setCreateLeadOpen] = useState(false);
  const [createCampaignOpen, setCreateCampaignOpen] = useState(false);

  // Calendar & Velocity State
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);
  const [copiedTeams, setCopiedTeams] = useState(false);
  const [selectedTimelineIso, setSelectedTimelineIso] = useState(
    () => new Date().toISOString().slice(0, 10)
  );

  // Settings form state
  const [teamsInput, setTeamsInput] = useState('');
  const [timezoneInput, setTimezoneInput] = useState('America/Denver');
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [adminAddError, setAdminAddError] = useState('');

  useEffect(() => {
    void testSupabaseConnection();
    const syncUser = async (rawUser: Parameters<typeof mapSupabaseUser>[0]) => {
      const nextUser = mapSupabaseUser(rawUser);
      setUser(nextUser);
      if (!nextUser) {
        setIsAuthorized(false);
        setAuthLoading(false);
        return;
      }
      const allowed = await verifyAdminAccess(
        nextUser.uid,
        nextUser.email,
        nextUser.emailVerified
      );
      setIsAuthorized(allowed);
      setAuthLoading(false);
    };

    void supabase.auth.getSession().then(({ data }) => syncUser(data.session?.user ?? null));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      void syncUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!isAuthorized) return;
    const unsubLeads = subscribeLeads((items) => {
      setLeads(items);
      setDataReady(true);
    });
    const unsubCampaigns = subscribeCampaigns((items) => {
      setCampaigns(items);
    });
    const unsubSettings = subscribeWorkspaceSettings((cfg) => {
      setSettings(cfg);
      setTeamsInput(cfg.teamsInviteUrl);
      setTimezoneInput(cfg.defaultTimezone);
    });
    const unsubAdmins = subscribeAdmins((items) => {
      setAdmins(items);
    });

    return () => {
      unsubLeads();
      unsubCampaigns();
      unsubSettings();
      unsubAdmins();
    };
  }, [isAuthorized]);

  // Keep selectedLead synced with live updates from Firestore
  const activeDrawerLead = useMemo(() => {
    if (!selectedLead) return null;
    return leads.find((l) => l.id === selectedLead.id) || selectedLead;
  }, [leads, selectedLead]);

  const weekDays = useMemo(() => getWeekDates(weekOffset), [weekOffset]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((l) => {
      if (inboxFilter !== 'all' && l.status !== inboxFilter) return false;
      if (!q) return true;
      return (
        (l.name || '').toLowerCase().includes(q) ||
        (l.company || '').toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        (l.country || '').toLowerCase().includes(q) ||
        (l.region || '').toLowerCase().includes(q) ||
        (l.services || []).some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [leads, inboxFilter, searchQuery]);

  const discoveryCalls = useMemo(() => {
    return leads
      .filter((l) => l.type === 'call' || Boolean(l.preferredDay))
      .slice()
      .sort((a, b) => {
        const ka = `${a.preferredDay || '9999-99-99'} ${a.preferredSlot || '99:99'}`;
        const kb = `${b.preferredDay || '9999-99-99'} ${b.preferredSlot || '99:99'}`;
        return ka.localeCompare(kb);
      });
  }, [leads]);

  const activeCall = useMemo(() => {
    if (selectedCallId) {
      const found = discoveryCalls.find((c) => c.id === selectedCallId);
      if (found) return found;
    }
    return discoveryCalls[0] || null;
  }, [discoveryCalls, selectedCallId]);

  const filteredCampaigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return campaigns.filter((c) => {
      if (clientChannelFilter !== 'all' && c.channel !== clientChannelFilter) return false;
      if (!q) return true;
      return (
        c.clientName.toLowerCase().includes(q) ||
        c.contactEmail.toLowerCase().includes(q) ||
        c.ownerName.toLowerCase().includes(q) ||
        (c.country || '').toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q)
      );
    });
  }, [campaigns, clientChannelFilter, searchQuery]);

  const metrics = useMemo(() => {
    const quoteLeads = leads.filter((l) => l.type === 'quote').length;
    const callLeads = leads.filter((l) => l.type === 'call').length;
    const newCount = leads.filter((l) => l.status === 'new').length;
    const wonClients = leads.filter((l) => l.status === 'won').length;
    const activePipeline = leads
      .filter((l) => l.status !== 'archived')
      .reduce((acc, l) => acc + (l.estimatedValue || 0), 0);
    const activeRetainers = campaigns
      .filter((c) => c.status === 'active' || c.status === 'onboarding')
      .reduce((acc, c) => acc + (c.monthlyRetainer || 0), 0);
    return {
      quoteLeads,
      callLeads,
      newCount,
      wonClients,
      activePipeline: activePipeline + activeRetainers,
    };
  }, [leads, campaigns]);

  const handleEmailSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithEmailAdmin(authEmail, authPassword);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Invalid email or password.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithGoogleAdmin();
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Google sign-in was cancelled or blocked by popup settings.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleExportLeadsCsv = () => {
    const headers = [
      'ID',
      'Type',
      'Name',
      'Company',
      'Email',
      'Phone',
      'Services',
      'Status',
      'Country',
      'Region',
      'Est Value USD',
      'Preferred Day',
      'Preferred Slot',
      'Timezone',
      'Source Page',
      'Created At',
    ];
    const rows = filteredLeads.map((l) => [
      l.id,
      l.type,
      l.name || '',
      l.company || '',
      l.email,
      l.phone || '',
      (l.services || []).join(' | '),
      l.status,
      l.country || '',
      l.region || 'North America',
      String(l.estimatedValue || 0),
      l.preferredDay || '',
      l.preferredSlot || '',
      l.timezone || '',
      l.sourcePage,
      l.createdAt,
    ]);
    downloadCsv(`hadicpa-leads-${new Date().toISOString().slice(0, 10)}.csv`, [headers, ...rows]);
  };

  const handleExportCampaignsCsv = () => {
    const headers = [
      'Client',
      'Email',
      'Channel',
      'Country',
      'Region',
      'Status',
      'Deliverables Completed',
      'Deliverables Total',
      'Monthly Retainer USD',
      'Owner',
      'Next Milestone',
      'Due Date',
    ];
    const rows = filteredCampaigns.map((c) => [
      c.clientName,
      c.contactEmail,
      c.channel,
      c.country || '',
      c.region,
      c.status,
      String(c.deliverablesCompleted),
      String(c.deliverablesTotal),
      String(c.monthlyRetainer),
      c.ownerName,
      c.nextMilestone,
      c.dueDate,
    ]);
    downloadCsv(
      `hadicpa-campaigns-${new Date().toISOString().slice(0, 10)}.csv`,
      [headers, ...rows]
    );
  };

  const handleToggleBlockSlot = async (slotKey: string) => {
    const exists = settings.blockedSlots.includes(slotKey);
    const updated = exists
      ? settings.blockedSlots.filter((s) => s !== slotKey)
      : [...settings.blockedSlots, slotKey];
    await saveWorkspaceSettings({
      teamsInviteUrl: settings.teamsInviteUrl,
      defaultTimezone: settings.defaultTimezone,
      blockedSlots: updated,
    });
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    await saveWorkspaceSettings({
      teamsInviteUrl: teamsInput.trim(),
      defaultTimezone: timezoneInput.trim() || 'America/Denver',
      blockedSlots: settings.blockedSlots,
    });
    setSettingsSaved(true);
    window.setTimeout(() => setSettingsSaved(false), 2000);
  };

  const handleAddAdmin = async (e: FormEvent) => {
    e.preventDefault();
    setAdminAddError('');
    try {
      await addAdminMember({
        uid: newAdminUid,
        email: newAdminEmail,
        displayName: newAdminName,
        role: 'manager',
      });
      setNewAdminUid('');
      setNewAdminEmail('');
      setNewAdminName('');
    } catch (err) {
      setAdminAddError(err instanceof Error ? err.message : 'Could not add team operator.');
    }
  };

  // Loading state
  if (authLoading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isNight ? 'bg-[#11100E] text-[#F3EDE6]' : 'bg-[#FAF8F5] text-[#141414]'
        }`}
      >
        <div className="text-center space-y-3">
          <HLogoMark
            animate="loop"
            className="w-12 h-12 mx-auto"
            cutoutBg={isNight ? '#11100E' : '#FAF8F5'}
          />
          <div className="text-xs font-semibold uppercase tracking-[0.16em] opacity-65">
            Verifying Operations Session
          </div>
        </div>
      </div>
    );
  }

  // Split-Screen Admin Security Gate (Replicating admin_login_security_view mockup)
  if (!user || !isAuthorized) {
    return (
      <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
        {/* Left Charcoal Editorial Panel */}
        <div className="paper-grain-dark relative text-[#F3EDE6] p-8 sm:p-14 flex flex-col justify-between overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 800 800"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
            preserveAspectRatio="none"
          >
            <path
              d="M-80,140 C160,80 340,260 640,120 C760,65 820,10 880,-40"
              fill="none"
              stroke="#EAE3DB"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            <path
              d="M-80,260 C210,190 380,380 680,240 C790,190 850,130 900,80"
              fill="none"
              stroke="#DD5036"
              strokeOpacity="0.24"
              strokeWidth="1.2"
            />
            <path
              d="M-80,520 C190,460 420,620 710,490 C810,440 870,380 920,330"
              fill="none"
              stroke="#EAE3DB"
              strokeOpacity="0.12"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/');
              }}
              className="inline-flex items-baseline text-[22px] font-extrabold tracking-[-0.045em] text-[#F3EDE6]"
            >
              <span>HADICPA</span>
              <span className="ml-[2px] w-1.5 h-1.5 rounded-full bg-[#DD5036]" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Day or Night Theme"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs text-[#EAE3DB]/80 hover:border-[#DD5036] cursor-pointer"
            >
              {isNight ? <Sun className="w-3.5 h-3.5 text-[#DD5036]" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isNight ? 'Day Mode' : 'Night Mode'}</span>
            </button>
          </div>

          <div className="relative z-10 my-12 max-w-[460px]">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DD5036]">
              HADICPA NETWORK LLC
            </div>
            <h1 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
              Private Operations &amp; Lead Console
            </h1>
            <ul className="mt-7 space-y-3.5 text-[14.5px] text-[#EAE3DB]/82">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#DD5036] shrink-0" />
                <span>Real-time quote &amp; discovery call inbox</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#DD5036] shrink-0" />
                <span>Role-protected Supabase authentication</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#DD5036] shrink-0" />
                <span>Zero-leak client pipeline access</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs text-[#EAE3DB]/55">
            <Lock className="w-3.5 h-3.5 text-[#DD5036]" />
            <span>Denver CO · Encrypted Supabase Pipeline</span>
          </div>
        </div>

        {/* Right Sign-In Panel */}
        <div
          className={`flex items-center justify-center p-6 sm:p-12 ${
            isNight ? 'bg-[#181613] text-[#F3EDE6]' : 'bg-[#FAF8F5] text-[#141414]'
          }`}
        >
          <div
            className={`w-full max-w-[420px] rounded-2xl border p-7 sm:p-9 shadow-sm ${
              isNight ? 'bg-[#11100E] border-white/12' : 'bg-white border-[#141414]/12'
            }`}
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#DD5036]">
              Authorized Team Portal
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Admin Sign In</h2>
            <p className={`mt-2 text-sm leading-relaxed ${isNight ? 'text-[#EAE3DB]/70' : 'text-[#171717]/65'}`}>
              Sign in with your verified Google operator account to manage incoming quotes, booked discovery calls, and active campaigns.
            </p>

            {user && !isAuthorized && (
              <div className="mt-5 rounded-xl border border-[#DD5036]/40 bg-[#DD5036]/10 p-4 text-xs leading-relaxed space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#DD5036]">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Access Denied for {user.email}</span>
                </div>
                <p className="opacity-85">
                  This Google account is not registered as a verified Hadicpa operator. Sign out and choose an authorized admin email.
                </p>
                <button
                  type="button"
                  onClick={signOutAdmin}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#DD5036] hover:underline cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}

            {authError && (
              <div className="mt-4 rounded-xl border border-[#DD5036]/40 bg-[#DD5036]/10 p-3 text-xs text-[#DD5036]">
                {authError}
              </div>
            )}

            <form onSubmit={handleEmailSignIn} className="mt-6 space-y-3">
              <input
                type="email"
                required
                placeholder="Admin Email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                  isNight
                    ? 'bg-[#181613] border-white/15 text-[#F3EDE6] placeholder:text-[#EAE3DB]/40 focus:border-[#DD5036]'
                    : 'bg-[#FAF8F5] border-[#141414]/15 text-[#141414] placeholder:text-[#171717]/40 focus:border-[#DD5036]'
                }`}
              />
              <input
                type="password"
                required
                placeholder="Password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                  isNight
                    ? 'bg-[#181613] border-white/15 text-[#F3EDE6] placeholder:text-[#EAE3DB]/40 focus:border-[#DD5036]'
                    : 'bg-[#FAF8F5] border-[#141414]/15 text-[#141414] placeholder:text-[#171717]/40 focus:border-[#DD5036]'
                }`}
              />
              <button
                type="submit"
                disabled={signingIn}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] font-semibold text-[14px] py-3 px-5 transition-colors cursor-pointer disabled:opacity-60"
              >
                <span>{signingIn ? 'Signing in...' : 'Sign In'}</span>
              </button>
            </form>

            <div className="mt-3 space-y-3">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={signingIn}
                className={`w-full inline-flex items-center justify-center gap-3 rounded-full border font-semibold text-[13px] py-3 px-5 transition-colors cursor-pointer disabled:opacity-60 ${
                  isNight
                    ? 'border-white/15 text-[#F3EDE6] hover:border-[#DD5036]'
                    : 'border-[#141414]/15 text-[#141414] hover:border-[#141414]'
                }`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.92h5.27c-.23 1.45-1.68 4.25-5.27 4.25-3.17 0-5.76-2.62-5.76-5.85s2.59-5.85 5.76-5.85c1.8 0 3.01.77 3.7 1.43l2.52-2.43C16.79 4.08 14.68 3.2 12.18 3.2 7.21 3.2 3.18 7.23 3.18 12.2s4.03 9 9 9c5.2 0 8.64-3.65 8.64-8.8 0-.59-.07-1.03-.17-1.3Z"
                  />
                </svg>
                <span>{signingIn ? 'Connecting...' : 'Continue with Google'}</span>
              </button>

              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateRoute('/');
                }}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full border py-3 text-[13px] font-medium transition-colors ${
                  isNight
                    ? 'border-white/15 text-[#EAE3DB]/80 hover:border-[#DD5036]'
                    : 'border-[#141414]/15 text-[#171717]/75 hover:border-[#141414]'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Public Website</span>
              </a>
            </div>

            <div className="mt-6 pt-4 border-t border-current/10 text-center text-[11px] opacity-55">
              Protected Access · Authorized Hadicpa Network Team Only
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Theme tokens
  const canvasBg = isNight ? 'bg-[#11100E] text-[#F3EDE6]' : 'bg-[#FAF8F5] text-[#141414]';
  const cardCls = isNight
    ? 'bg-[#1A1815] border-white/10 text-[#F3EDE6]'
    : 'bg-[#FFFFFF] border-[#141414]/10 text-[#141414]';
  const mutedCls = isNight ? 'text-[#EAE3DB]/65' : 'text-[#171717]/60';
  const inputCls = isNight
    ? 'bg-[#11100E] border-white/14 text-[#F3EDE6] placeholder:text-[#EAE3DB]/40 focus:border-[#DD5036]'
    : 'bg-[#FAF8F5] border-[#141414]/14 text-[#141414] placeholder:text-[#171717]/40 focus:border-[#DD5036]';

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'inbox', label: 'Lead Inbox', icon: Inbox, badge: metrics.newCount || undefined },
    { id: 'calls', label: 'Discovery Calls', icon: Calendar, badge: metrics.callLeads || undefined },
    { id: 'clients', label: 'Clients', icon: Briefcase },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`min-h-screen w-full flex flex-col lg:flex-row ${canvasBg}`}>
      {/* Slim Charcoal Left Icon Rail (Desktop) */}
      <aside className="hidden lg:flex w-[76px] shrink-0 bg-[#141414] text-[#F3EDE6] flex-col items-center justify-between py-6 border-r border-white/10 sticky top-0 h-screen">
        <div className="flex flex-col items-center gap-7 w-full">
          <button
            type="button"
            onClick={() => onNavigateRoute('/')}
            title="View Public Website"
            className="w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors"
          >
            <HLogoMark animate="mount" className="w-7 h-7" cutoutBg="#141414" />
          </button>

          <nav aria-label="Admin sections" className="flex flex-col items-center gap-2.5 w-full px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.label}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#DD5036] text-[#141414]'
                      : 'text-[#EAE3DB]/65 hover:text-white hover:bg-white/8'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                  {item.badge ? (
                    <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F3EDE6] text-[#141414] text-[10px] font-bold flex items-center justify-center tabular-nums">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            title="Return to Public Site"
            onClick={() => onNavigateRoute('/')}
            className="w-10 h-10 rounded-xl text-[#EAE3DB]/65 hover:text-white hover:bg-white/8 flex items-center justify-center cursor-pointer"
          >
            <Globe2 className="w-4.5 h-4.5" />
          </button>
          <button
            type="button"
            title="Sign Out"
            onClick={signOutAdmin}
            className="w-10 h-10 rounded-xl text-[#EAE3DB]/65 hover:text-[#DD5036] hover:bg-white/8 flex items-center justify-center cursor-pointer"
          >
            <LogOut className="w-4.5 h-4.5" />
          </button>
        </div>
      </aside>

      {/* Main Workspace Canvas */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Command Header */}
        <header
          className={`sticky top-0 z-30 border-b px-4 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-4 backdrop-blur-md ${
            isNight
              ? 'bg-[#11100E]/92 border-white/10'
              : 'bg-[#FAF8F5]/92 border-[#141414]/10'
          }`}
        >
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar">
            <div className="hidden sm:flex items-baseline font-extrabold text-[17px] tracking-[-0.04em] shrink-0">
              <span>HADICPA NETWORK</span>
              <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-[#DD5036]" />
            </div>

            <div className="flex items-center gap-1">
              {navItems.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? isNight
                          ? 'bg-[#DD5036] text-[#141414] font-semibold'
                          : 'bg-[#141414] text-[#F3EDE6]'
                        : isNight
                          ? 'text-[#EAE3DB]/70 hover:text-white'
                          : 'text-[#171717]/70 hover:text-[#141414]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <div className="relative hidden md:block">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-45" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search leads or clients..."
                className={`pl-8 pr-3 py-1.5 rounded-full border text-[12.5px] w-[190px] outline-none ${inputCls}`}
              />
            </div>

            {/* Day / Night Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Switch between Ivory Day Mode and Noir Night Mode"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isNight
                  ? 'border-white/15 bg-[#1A1815] text-[#F3EDE6] hover:border-[#DD5036]'
                  : 'border-[#141414]/15 bg-white text-[#141414] hover:border-[#141414]'
              }`}
            >
              {isNight ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Day</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#DD5036]" />
                  <span>Night</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCreateLeadOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Quote</span>
            </button>

            <button
              type="button"
              onClick={signOutAdmin}
              title={`Signed in as ${user.email}`}
              className={`hidden sm:inline-flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border text-[12px] cursor-pointer ${
                isNight ? 'border-white/12 text-[#EAE3DB]/80' : 'border-[#141414]/12 text-[#141414]'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-[#DD5036] text-[#141414] font-bold text-[11px] flex items-center justify-center uppercase">
                {(user.displayName || user.email || 'H')[0]}
              </span>
              <span className="max-w-[110px] truncate">{user.displayName || 'Admin'}</span>
            </button>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-7 space-y-6 max-w-[1440px] w-full mx-auto">
          {!dataReady ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[1, 2, 3].map((k) => (
                <div key={k} className={`h-40 rounded-2xl border animate-pulse ${cardCls}`} />
              ))}
            </div>
          ) : null}

          {/* TAB 1: OVERVIEW (Ivory Command + Noir Ops Bento) */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top Row: KPI Grid + Close Rate Gauge + Channel Comparison Bars */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* KPI Block */}
                <div className={`lg:col-span-5 rounded-2xl border p-6 flex flex-col justify-between ${cardCls}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-[15px] font-bold">Executive Pipeline</h2>
                    <span className={`text-[11.5px] ${mutedCls}`}>Live Firestore</span>
                  </div>
                  <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    <div>
                      <div className="text-[32px] font-extrabold leading-none tabular-nums">
                        {metrics.quoteLeads}
                      </div>
                      <div className={`mt-1.5 text-[12px] ${mutedCls}`}>Quote Requests</div>
                    </div>
                    <div>
                      <div className="text-[32px] font-extrabold leading-none tabular-nums">
                        {metrics.callLeads}
                      </div>
                      <div className={`mt-1.5 text-[12px] ${mutedCls}`}>Discovery Calls</div>
                    </div>
                    <div>
                      <div className="text-[32px] font-extrabold leading-none tabular-nums text-[#DD5036]">
                        ${metrics.activePipeline.toLocaleString()}
                      </div>
                      <div className={`mt-1.5 text-[12px] ${mutedCls}`}>Monthly Pipeline Value</div>
                    </div>
                    <div>
                      <div className="text-[32px] font-extrabold leading-none tabular-nums">
                        {campaigns.length}
                      </div>
                      <div className={`mt-1.5 text-[12px] ${mutedCls}`}>Active Client Campaigns</div>
                    </div>
                  </div>
                </div>

                {/* Semi-Circular Close Rate Gauge */}
                <div className={`lg:col-span-3 rounded-2xl border p-6 ${cardCls}`}>
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-[15px] font-bold">Lead Conversion</h2>
                  </div>
                  <CloseRateGauge leads={leads} isNight={isNight} />
                </div>

                {/* Channel Capsule Bars */}
                <div className={`lg:col-span-4 rounded-2xl border p-6 ${cardCls}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-[15px] font-bold">Enquiries by Discipline</h2>
                  </div>
                  <ChannelComparisonBars leads={leads} isNight={isNight} />
                </div>
              </div>

              {/* Middle Row: 10-Day Velocity Chart (Noir Ops style) + Pipeline Funnel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className={`lg:col-span-7 rounded-2xl border p-6 ${cardCls}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h2 className="text-[15px] font-bold">Lead &amp; Booking Velocity</h2>
                      <p className={`text-[12px] ${mutedCls}`}>
                        Incoming Quote Requests vs. Discovery Calls (Last 10 Days)
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-[11.5px]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#DD5036]" />
                        <span>Quotes</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            isNight ? 'bg-[#F59E0B]' : 'bg-[#141414]'
                          }`}
                        />
                        <span>Calls</span>
                      </span>
                    </div>
                  </div>

                  {/* Interactive 7-day strip */}
                  <div className="grid grid-cols-7 gap-2 mb-4">
                    {weekDays.map((d) => {
                      const active = selectedTimelineIso === d.iso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => setSelectedTimelineIso(d.iso)}
                          className={`rounded-xl py-2 text-center border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#DD5036] border-[#DD5036] text-[#141414] font-bold'
                              : isNight
                                ? 'bg-[#11100E] border-white/10 text-[#EAE3DB]/75 hover:border-white/25'
                                : 'bg-[#FAF8F5] border-[#141414]/10 text-[#171717]/75 hover:border-[#141414]/25'
                          }`}
                        >
                          <div className="text-[13px] tabular-nums leading-none">{d.dayNum}</div>
                          <div className="text-[10px] mt-1 opacity-75">{d.weekday}</div>
                        </button>
                      );
                    })}
                  </div>

                  <VelocitySplineChart
                    leads={leads}
                    selectedDateIso={selectedTimelineIso}
                    isNight={isNight}
                  />
                </div>

                {/* Live Lead Queue */}
                <div className={`lg:col-span-5 rounded-2xl border p-6 flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-[15px] font-bold">Live Lead Queue</h2>
                        <p className={`text-[12px] ${mutedCls}`}>
                          Click any lead to inspect, qualify, or reply
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('inbox')}
                        className="text-[12px] font-semibold text-[#DD5036] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>View All</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {leads.length === 0 ? (
                      <div className={`py-8 text-center border rounded-xl ${isNight ? 'border-white/10' : 'border-[#141414]/10'}`}>
                        <p className={`text-sm ${mutedCls}`}>
                          No enquiries yet. Quote &amp; Call form submissions from your website appear here in real time.
                        </p>
                        <button
                          type="button"
                          onClick={() => setCreateLeadOpen(true)}
                          className="mt-3 px-4 py-1.5 rounded-full bg-[#DD5036] text-[#141414] text-xs font-semibold cursor-pointer"
                        >
                          Log First Quote
                        </button>
                      </div>
                    ) : (
                      <div className="divide-y divide-current/10">
                        {leads.slice(0, 5).map((lead) => (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => setSelectedLead(lead)}
                            className="w-full py-3 flex items-center justify-between gap-3 text-left hover:opacity-80 transition-opacity cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-semibold truncate">
                                {lead.company || lead.name || lead.email}
                              </div>
                              <div className={`text-[11.5px] truncate ${mutedCls}`}>
                                {(lead.services && lead.services.length > 0
                                  ? lead.services[0]
                                  : lead.type === 'newsletter'
                                    ? 'Newsletter'
                                    : 'Inquiry')}{' '}
                                · {new Date(lead.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                            <span className={`text-[11.5px] shrink-0 ${getStatusBadgeClasses(lead.status, isNight)}`}>
                              {getStatusLabel(lead.status)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-5 mt-4 border-t border-current/10">
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] opacity-60 mb-3">
                      Pipeline Stage Distribution
                    </div>
                    <PipelineFunnelStream leads={leads} isNight={isNight} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LEAD & QUOTE INBOX (admin_lead_inbox_view) */}
          {activeTab === 'inbox' && (
            <div className={`rounded-2xl border p-6 space-y-5 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-extrabold">Lead &amp; Quote Inbox</h1>
                  <p className={`text-[12.5px] mt-0.5 ${mutedCls}`}>
                    All website quotes, contact requests, discovery calls, and subscribers.
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportLeadsCsv}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-[12.5px] font-medium cursor-pointer ${
                      isNight ? 'border-white/15 hover:border-[#DD5036]' : 'border-[#141414]/15 hover:border-[#141414]'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreateLeadOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[12.5px] font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Lead</span>
                  </button>
                </div>
              </div>

              {/* Stage Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-b border-current/10 pb-3">
                {(
                  [
                    { id: 'all', label: 'All Quotes' },
                    { id: 'new', label: 'New' },
                    { id: 'qualified', label: 'Qualified' },
                    { id: 'proposal_sent', label: 'Proposal Sent' },
                    { id: 'booked', label: 'Booked Call' },
                    { id: 'won', label: 'Won' },
                    { id: 'archived', label: 'Archived' },
                  ] as const
                ).map((f) => {
                  const active = inboxFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setInboxFilter(f.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#DD5036] text-[#141414] font-semibold'
                          : isNight
                            ? 'text-[#EAE3DB]/68 hover:bg-white/6'
                            : 'text-[#171717]/68 hover:bg-[#141414]/5'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {filteredLeads.length === 0 ? (
                <div className="py-14 text-center">
                  <p className={`text-sm ${mutedCls}`}>
                    No leads match this filter yet.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`border-b text-[11px] font-bold uppercase tracking-[0.1em] ${mutedCls} border-current/10`}>
                        <th className="py-3 pr-4">Client &amp; Company</th>
                        <th className="py-3 pr-4">Service Requested</th>
                        <th className="py-3 pr-4">Submitted</th>
                        <th className="py-3 pr-4">Pipeline Stage</th>
                        <th className="py-3 text-right">Est. Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-current/10 text-[13px]">
                      {filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className={`cursor-pointer transition-colors ${
                            isNight ? 'hover:bg-white/4' : 'hover:bg-[#FAF8F5]'
                          }`}
                        >
                          <td className="py-3.5 pr-4">
                            <div className="font-semibold">
                              {lead.company || lead.name || lead.email}
                            </div>
                            <div className={`text-[11.5px] ${mutedCls}`}>
                              {lead.email}
                              {lead.phone ? ` · ${lead.phone}` : ''}
                              {lead.country ? ` · ${lead.country}` : ''}
                            </div>
                          </td>
                          <td className="py-3.5 pr-4">
                            <div>
                              {(lead.services && lead.services.length > 0
                                ? lead.services
                                : [lead.type === 'newsletter' ? 'Newsletter' : 'General']
                              ).join(', ')}
                            </div>
                            {lead.preferredDay && (
                              <div className="text-[11px] text-[#DD5036] tabular-nums mt-0.5">
                                Call: {lead.preferredDay} {lead.preferredSlot || ''} {lead.timezone ? `(${lead.timezone})` : ''}
                              </div>
                            )}
                          </td>
                          <td className={`py-3.5 pr-4 tabular-nums ${mutedCls}`}>
                            {new Date(lead.createdAt).toLocaleString([], {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </td>
                          <td className="py-3.5 pr-4">
                            <span className={getStatusBadgeClasses(lead.status, isNight)}>
                              {getStatusLabel(lead.status)}
                            </span>
                          </td>
                          <td className="py-3.5 text-right font-semibold tabular-nums">
                            ${(lead.estimatedValue || 0).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DISCOVERY CALLS SCHEDULE (admin_calls_schedule_view) */}
          {activeTab === 'calls' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className={`lg:col-span-8 rounded-2xl border p-6 space-y-5 ${cardCls}`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-extrabold">Discovery Calls Schedule</h1>
                    <p className={`text-[12px] ${mutedCls}`}>
                      Timezone: {settings.defaultTimezone} · Click a slot to toggle availability
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWeekOffset((w) => w - 1)}
                      aria-label="Previous week"
                      className="w-8 h-8 rounded-full border border-current/15 flex items-center justify-center hover:border-[#DD5036] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-[12.5px] font-semibold px-2 tabular-nums">
                      {weekDays[0].fullLabel} – {weekDays[6].fullLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setWeekOffset((w) => w + 1)}
                      aria-label="Next week"
                      className="w-8 h-8 rounded-full border border-current/15 flex items-center justify-center hover:border-[#DD5036] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Weekly Grid */}
                <div className="overflow-x-auto">
                  <div className="min-w-[640px]">
                    <div className="grid grid-cols-8 border-b border-current/10 pb-2 text-[11px] font-bold uppercase tracking-wider">
                      <div className={mutedCls}>Slot</div>
                      {weekDays.map((day) => (
                        <div key={day.iso} className="text-center">
                          <div>{day.weekday}</div>
                          <div className={`text-[10.5px] font-normal tabular-nums ${mutedCls}`}>
                            {day.fullLabel}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="divide-y divide-current/10">
                      {CALL_TIME_SLOTS.map((slot) => (
                        <div key={slot} className="grid grid-cols-8 items-stretch min-h-[64px]">
                          <div className={`py-3 pr-2 text-[12px] font-semibold tabular-nums ${mutedCls}`}>
                            {slot}
                          </div>
                          {weekDays.map((day) => {
                            const slotKey = `${day.iso}_${slot}`;
                            const isBlocked = settings.blockedSlots.includes(slotKey);
                            const matchedCall = discoveryCalls.find(
                              (c) => c.preferredDay === day.iso && c.preferredSlot === slot
                            );

                            if (matchedCall) {
                              return (
                                <div key={slotKey} className="p-1">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedCallId(matchedCall.id)}
                                    className={`w-full h-full rounded-lg p-1.5 text-left text-[11px] leading-tight transition-colors cursor-pointer ${
                                      activeCall?.id === matchedCall.id
                                        ? 'bg-[#DD5036] text-[#141414] font-semibold'
                                        : isNight
                                          ? 'bg-[#2C2824] text-[#F3EDE6] hover:bg-[#DD5036] hover:text-[#141414]'
                                          : 'bg-[#141414] text-[#F3EDE6] hover:bg-[#DD5036] hover:text-[#141414]'
                                    }`}
                                  >
                                    <div className="truncate font-semibold">
                                      {matchedCall.company || matchedCall.name || 'Client Call'}
                                    </div>
                                    <div className="opacity-75 truncate text-[10px]">
                                      {getStatusLabel(matchedCall.status)}
                                    </div>
                                  </button>
                                </div>
                              );
                            }

                            return (
                              <div key={slotKey} className="p-1">
                                <button
                                  type="button"
                                  onClick={() => handleToggleBlockSlot(slotKey)}
                                  title={isBlocked ? 'Unblock time slot' : 'Click to block slot'}
                                  className={`w-full h-full rounded-lg border border-dashed text-[10px] transition-colors cursor-pointer ${
                                    isBlocked
                                      ? isNight
                                        ? 'border-[#DD5036]/40 bg-[#DD5036]/12 text-[#DD5036]'
                                        : 'border-[#DD5036]/45 bg-[#DD5036]/10 text-[#DD5036]'
                                      : 'border-transparent hover:border-current/20 text-transparent hover:text-current/40'
                                  }`}
                                >
                                  {isBlocked ? 'Blocked' : 'Block'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Custom Times & Future Dates Global Queue */}
                <div className="pt-4 border-t border-current/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] opacity-75">
                      All Scheduled Calls (Any Date &amp; Custom Times)
                    </h2>
                    <span className={`text-[11.5px] tabular-nums ${mutedCls}`}>
                      {discoveryCalls.length} total {discoveryCalls.length === 1 ? 'booking' : 'bookings'}
                    </span>
                  </div>

                  {discoveryCalls.length === 0 ? (
                    <p className={`text-xs py-2 ${mutedCls}`}>
                      No calls booked yet. Prospects can pick any future date, custom time, and timezone.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[260px] overflow-y-auto pr-1">
                      {discoveryCalls.map((call) => {
                        const isSelected = activeCall?.id === call.id;
                        return (
                          <button
                            key={call.id}
                            type="button"
                            onClick={() => setSelectedCallId(call.id)}
                            className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#DD5036] bg-[#DD5036]/10'
                                : isNight
                                  ? 'border-white/10 bg-[#11100E] hover:border-white/25'
                                  : 'border-[#141414]/10 bg-[#FAF8F5] hover:border-[#141414]/25'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="font-semibold text-[13px] truncate">
                                {call.company || call.name || call.email}
                              </div>
                              <span className={`text-[10.5px] shrink-0 ${getStatusBadgeClasses(call.status, isNight)}`}>
                                {getStatusLabel(call.status)}
                              </span>
                            </div>
                            <div className="mt-1 text-[11.5px] font-medium text-[#DD5036] tabular-nums">
                              {call.preferredDay || 'Date TBD'} · {call.preferredSlot || 'Time TBD'}{' '}
                              <span className="opacity-75">({call.timezone || settings.defaultTimezone})</span>
                            </div>
                            <div className={`mt-0.5 text-[11px] truncate ${mutedCls}`}>
                              {call.country || call.region || 'Global'} ·{' '}
                              {(call.services && call.services[0]) || 'Discovery Call'}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Selected Call Details Card */}
              <div className={`lg:col-span-4 rounded-2xl border p-6 space-y-5 ${cardCls}`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-bold">Selected Call Details</h2>
                  <button
                    type="button"
                    onClick={() => setCreateLeadOpen(true)}
                    className="text-xs font-semibold text-[#DD5036] hover:underline cursor-pointer"
                  >
                    + Book Manual Call
                  </button>
                </div>

                {!activeCall ? (
                  <p className={`text-sm py-6 ${mutedCls}`}>
                    No discovery calls booked yet. Calls scheduled from your website appear automatically.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div
                      className={`rounded-xl p-4 border ${
                        isNight ? 'bg-[#11100E] border-white/10' : 'bg-[#FAF8F5] border-[#141414]/10'
                      }`}
                    >
                      <div className="font-bold text-[15px]">
                        {activeCall.name || activeCall.company || 'Prospective Client'}
                      </div>
                      <div className={`text-xs mt-0.5 ${mutedCls}`}>
                        {activeCall.email}
                        {activeCall.country ? ` · ${activeCall.country}` : ''}
                      </div>
                      {activeCall.preferredDay && (
                        <div className="mt-2.5 text-xs font-semibold text-[#DD5036] tabular-nums">
                          {activeCall.preferredDay} · {activeCall.preferredSlot || 'TBD'} ({activeCall.timezone || settings.defaultTimezone})
                        </div>
                      )}
                    </div>

                    {activeCall.notes && (
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider opacity-60 mb-1">
                          Pre-Call Brief
                        </div>
                        <p className="text-[13px] leading-relaxed opacity-85">{activeCall.notes}</p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(settings.teamsInviteUrl);
                          setCopiedTeams(true);
                          window.setTimeout(() => setCopiedTeams(false), 2000);
                        } catch {
                          // ignore
                        }
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] dark:bg-[#F3EDE6] text-[#F3EDE6] dark:text-[#141414] hover:bg-[#DD5036] hover:text-[#141414] py-2.5 text-[12.5px] font-semibold transition-colors cursor-pointer"
                    >
                      {copiedTeams ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedTeams ? 'Teams Invite Link Copied' : 'Copy Teams Invite Link'}</span>
                    </button>

                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {(
                        [
                          { status: 'booked', label: 'Confirm' },
                          { status: 'won', label: 'Completed' },
                          { status: 'qualified', label: 'Reschedule' },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.label}
                          type="button"
                          onClick={() => updateLeadFields(activeCall.id, { status: btn.status })}
                          className={`py-2 rounded-lg border text-[12px] font-medium cursor-pointer transition-colors ${
                            activeCall.status === btn.status
                              ? 'border-[#DD5036] bg-[#DD5036]/15 text-[#DD5036]'
                              : 'border-current/15 hover:border-[#DD5036]'
                          }`}
                        >
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: CLIENTS & CAMPAIGNS (admin_clients_campaigns_view) */}
          {activeTab === 'clients' && (
            <div className="space-y-6">
              <div className={`rounded-2xl border p-6 space-y-5 ${cardCls}`}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-extrabold">Clients &amp; Active Campaigns</h1>
                    <p className={`text-[12.5px] mt-0.5 ${mutedCls}`}>
                      Track monthly deliverables and transparent direct-to-platform ad billing.
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleExportCampaignsCsv}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-current/15 text-[12.5px] font-medium cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCreateCampaignOpen(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[12.5px] font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Campaign</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-b border-current/10 pb-3">
                  {(
                    [
                      'all',
                      'Full-Funnel Digital',
                      'Paid Media',
                      'Email Retention',
                      'Social Creative',
                    ] as const
                  ).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setClientChannelFilter(ch)}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium cursor-pointer ${
                        clientChannelFilter === ch
                          ? 'bg-[#DD5036] text-[#141414] font-semibold'
                          : isNight
                            ? 'text-[#EAE3DB]/70 hover:bg-white/6'
                            : 'text-[#171717]/70 hover:bg-[#141414]/5'
                      }`}
                    >
                      {ch === 'all' ? 'All Active' : ch}
                    </button>
                  ))}
                </div>

                {filteredCampaigns.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className={`text-sm ${mutedCls}`}>
                      No active client campaigns yet. Convert a Won lead or create a campaign directly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCreateCampaignOpen(true)}
                      className="mt-3 px-5 py-2 rounded-full bg-[#DD5036] text-[#141414] text-xs font-semibold cursor-pointer"
                    >
                      Create First Campaign
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredCampaigns.map((cmp) => {
                      const pct = Math.min(
                        100,
                        Math.round((cmp.deliverablesCompleted / Math.max(1, cmp.deliverablesTotal)) * 100)
                      );
                      return (
                        <div
                          key={cmp.id}
                          className={`rounded-xl border p-5 space-y-3.5 ${
                            isNight ? 'bg-[#11100E] border-white/10' : 'bg-[#FAF8F5] border-[#141414]/10'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-[16px] font-bold">{cmp.clientName}</h3>
                              <div className={`text-[12.5px] ${mutedCls}`}>
                                {cmp.channel} · {cmp.country ? `${cmp.country} (${cmp.region})` : cmp.region}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[14px] font-extrabold text-[#DD5036] tabular-nums">
                                ${cmp.monthlyRetainer.toLocaleString()}/mo
                              </div>
                              <div className={`text-[11px] uppercase ${mutedCls}`}>{cmp.status}</div>
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-[12px] mb-1.5 tabular-nums">
                              <span>
                                {cmp.deliverablesCompleted}/{cmp.deliverablesTotal} deliverables complete ({pct}%)
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  aria-label="Decrement deliverable"
                                  onClick={() => {
                                    const nextDone = Math.max(0, cmp.deliverablesCompleted - 1);
                                    updateCampaignFields(cmp.id, {
                                      deliverablesCompleted: nextDone,
                                      progress: Math.round((nextDone / Math.max(1, cmp.deliverablesTotal)) * 100),
                                    });
                                  }}
                                  className="w-6 h-6 rounded border border-current/20 flex items-center justify-center hover:border-[#DD5036] cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  aria-label="Increment deliverable"
                                  onClick={() => {
                                    const nextDone = Math.min(
                                      cmp.deliverablesTotal,
                                      cmp.deliverablesCompleted + 1
                                    );
                                    updateCampaignFields(cmp.id, {
                                      deliverablesCompleted: nextDone,
                                      progress: Math.round((nextDone / Math.max(1, cmp.deliverablesTotal)) * 100),
                                    });
                                  }}
                                  className="w-6 h-6 rounded border border-current/20 flex items-center justify-center hover:border-[#DD5036] cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <div className={`h-2 w-full rounded-full overflow-hidden ${isNight ? 'bg-white/10' : 'bg-[#141414]/10'}`}>
                              <div
                                style={{ width: `${pct}%` }}
                                className="h-full rounded-full bg-[#DD5036] transition-all duration-300"
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1 text-[11.5px]">
                            <span className="inline-flex items-center gap-1.5 text-[#10B981] font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{cmp.adSpendBilling}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => deleteCampaignRecord(cmp.id)}
                              className="text-xs opacity-50 hover:text-[#DD5036] hover:opacity-100 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: REGIONAL & SOURCE ANALYTICS (Studio Executive Map + Attribution) */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className={`rounded-2xl border p-6 ${cardCls}`}>
                <div className="mb-5">
                  <h1 className="text-xl font-extrabold">Global Pipeline &amp; Live Lead Attribution</h1>
                  <p className={`text-[12.5px] mt-0.5 ${mutedCls}`}>
                    Click any live lead pin, active client marker, or country on the globe to inspect pipeline details.
                  </p>
                </div>
                <RegionalLeadMap
                  leads={leads}
                  campaigns={campaigns}
                  isNight={isNight}
                  onSelectLead={(lead) => setSelectedLead(lead)}
                  onOpenClientsTab={() => setActiveTab('clients')}
                  onOpenCreateLead={() => setCreateLeadOpen(true)}
                />
              </div>

              <div className={`rounded-2xl border p-6 ${cardCls}`}>
                <h2 className="text-[16px] font-bold mb-4">Top Converting Pages</h2>
                {leads.length === 0 ? (
                  <p className={`text-sm ${mutedCls}`}>Page conversion data populates as leads arrive.</p>
                ) : (
                  <div className="space-y-3">
                    {Array.from(
                      leads.reduce((map, l) => {
                        const key = l.sourcePage || '/';
                        map.set(key, (map.get(key) || 0) + 1);
                        return map;
                      }, new Map<string, number>())
                    )
                      .sort((a, b) => b[1] - a[1])
                      .map(([page, count]) => {
                        const pct = Math.round((count / leads.length) * 100);
                        return (
                          <div key={page} className="flex items-center justify-between gap-4 text-[13px]">
                            <span className="font-mono font-medium">{page}</span>
                            <div className="flex items-center gap-3 w-48 sm:w-64">
                              <div className={`flex-1 h-2 rounded-full ${isNight ? 'bg-white/10' : 'bg-[#141414]/10'}`}>
                                <div
                                  style={{ width: `${pct}%` }}
                                  className="h-full rounded-full bg-[#DD5036]"
                                />
                              </div>
                              <span className="tabular-nums font-semibold w-12 text-right">{count}</span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS & TEAM OPERATORS */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveSettings}
                className={`lg:col-span-6 rounded-2xl border p-6 space-y-4 ${cardCls}`}
              >
                <h1 className="text-xl font-extrabold">Workspace Preferences</h1>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider opacity-65 mb-1">
                    Default Microsoft Teams Invite URL
                  </label>
                  <input
                    type="url"
                    required
                    value={teamsInput}
                    onChange={(e) => setTeamsInput(e.target.value)}
                    className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider opacity-65 mb-1">
                    Office Timezone
                  </label>
                  <input
                    type="text"
                    required
                    value={timezoneInput}
                    onChange={(e) => setTimezoneInput(e.target.value)}
                    className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-[13px] font-semibold cursor-pointer"
                >
                  {settingsSaved ? <Check className="w-4 h-4" /> : null}
                  <span>{settingsSaved ? 'Preferences Saved' : 'Save Workspace Settings'}</span>
                </button>
              </form>

              <div className={`lg:col-span-6 rounded-2xl border p-6 space-y-4 ${cardCls}`}>
                <h2 className="text-xl font-extrabold">Authorized Team Operators</h2>
                <p className={`text-[12.5px] ${mutedCls}`}>
                  Bootstrapped owners (`alitouheed.2005@gmail.com` &amp; `haiderhai@hadicpanetwork.com`) always retain console access. Add additional verified managers by Supabase User UUID below.
                </p>

                {admins.length > 0 && (
                  <div className="divide-y divide-current/10 border rounded-xl px-4 border-current/10">
                    {admins.map((m) => (
                      <div key={m.uid} className="py-3 flex items-center justify-between gap-2 text-[13px]">
                        <div>
                          <div className="font-semibold">{m.displayName}</div>
                          <div className={`text-[11.5px] ${mutedCls}`}>
                            {m.email} · {m.role}
                          </div>
                        </div>
                        {m.uid !== user.uid && (
                          <button
                            type="button"
                            onClick={() => removeAdminMember(m.uid)}
                            className="text-xs text-[#DD5036] hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleAddAdmin} className="space-y-2.5 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Manager Name"
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
                    />
                    <input
                      type="email"
                      required
                      placeholder="Google Email"
                      value={newAdminEmail}
                      onChange={(e) => setNewAdminEmail(e.target.value)}
                      className={`rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Supabase User UUID"
                    value={newAdminUid}
                    onChange={(e) => setNewAdminUid(e.target.value)}
                    className={`w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${inputCls}`}
                  />
                  {adminAddError && (
                    <div className="text-xs text-[#DD5036]">{adminAddError}</div>
                  )}
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full border border-current/20 hover:border-[#DD5036] text-[12.5px] font-semibold cursor-pointer"
                  >
                    + Grant Manager Access
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Slide-Over Detail Drawer + Create Modals */}
      <LeadDetailDrawer
        lead={activeDrawerLead}
        teamsUrl={settings.teamsInviteUrl}
        isNight={isNight}
        onClose={() => setSelectedLead(null)}
        onConvertedToClient={() => setActiveTab('clients')}
      />
      <CreateLeadModal
        isOpen={createLeadOpen}
        isNight={isNight}
        onClose={() => setCreateLeadOpen(false)}
      />
      <CreateCampaignModal
        isOpen={createCampaignOpen}
        isNight={isNight}
        onClose={() => setCreateCampaignOpen(false)}
      />
    </div>
  );
}
