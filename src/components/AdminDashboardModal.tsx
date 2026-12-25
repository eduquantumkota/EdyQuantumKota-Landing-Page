import React, { useState, useEffect, useMemo, useCallback, Component } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  setDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import {
  X,
  ShieldCheck,
  Mail,
  Users,
  TrendingUp,
  MousePointerClick,
  FileDown,
  Smartphone,
  Monitor,
  Clock,
  Search,
  Download,
  RefreshCw,
  LogOut,
  ArrowLeft,
  MessageCircle,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Trash2,
  Plus,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';
import { TRACKED_SECTIONS } from '../lib/analyticsTracker';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'onboarded' | 'archived';

interface LeadRecord {
  id: string;
  sessionId: string;
  name: string;
  city: string;
  phone: string;
  role: string;
  source: string;
  status: LeadStatus;
  notes?: string;
  language: string;
  maxScrollDepth: number;
  sectionsViewed: string[];
  createdAt?: Timestamp | null;
}

interface SessionRecord {
  id: string;
  sessionId: string;
  deviceType: 'mobile' | 'desktop';
  viewportWidth: number;
  language: string;
  referrer: string;
  maxScrollDepth: number;
  sectionsViewed: string[];
  actions: string[];
  durationSeconds: number;
  leadSubmitted: boolean;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

interface AdminRecord {
  uid: string;
  email: string;
  name: string;
  addedAt?: Timestamp | null;
}

const BOOTSTRAPPED_ADMIN_EMAIL = 'eduquantumkota@gmail.com';

class AdminErrorBoundary extends Component<
  { children: React.ReactNode; onReset: () => void },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode; onReset: () => void }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 max-w-xl mx-auto my-12 bg-white rounded-3xl border border-red-200 shadow-lg text-center space-y-4">
          <AlertTriangle size={36} className="text-red-500 mx-auto" />
          <h3 className="text-xl font-black text-[#002D62]">Dashboard Error Encountered</h3>
          <p className="text-xs text-slate-600 break-words bg-slate-50 p-3 rounded-xl border border-slate-200">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, message: '' });
              this.props.onReset();
            }}
            className="px-6 py-3 bg-[#002D62] text-white rounded-xl text-xs font-black"
          >
            Reload Console
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function formatDateTime(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  return ts.toDate().toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s.toString().padStart(2, '0')}s`;
}

const NON_FRANCHISE_TAGS = ['job seeker', 'student / parent', 'other query'];

function isNonFranchiseRole(role?: string): boolean {
  const lower = (role || '').toLowerCase();
  return NON_FRANCHISE_TAGS.some((tag) => lower.startsWith(tag));
}

const ATTRIBUTION_NOTE_KEYS = new Set([
  'gclid',
  'gbraid',
  'wbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]);

const STRUCTURED_KEYS = new Set([
  'type',
  'institute',
  'students',
  'other talk',
  'timeline',
  'budget',
  'reason',
  'call time',
  'calc',
  'near',
  'track',
  ...ATTRIBUTION_NOTE_KEYS,
]);

function parseStructuredNotes(notes?: string): {
  pairs: { label: string; value: string }[];
  isStructured: boolean;
} {
  if (!notes || !notes.includes(':')) {
    return { pairs: [], isStructured: false };
  }
  const chunks = notes
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
  const pairs: { label: string; value: string }[] = [];
  let matchedKnown = 0;
  let matchedAttribution = 0;

  for (const chunk of chunks) {
    const colonIdx = chunk.indexOf(':');
    if (colonIdx > 0) {
      const label = chunk.slice(0, colonIdx).trim();
      const value = chunk.slice(colonIdx + 1).trim();
      if (label && value) {
        const lower = label.toLowerCase();
        if (STRUCTURED_KEYS.has(lower)) {
          matchedKnown += 1;
        }
        if (ATTRIBUTION_NOTE_KEYS.has(lower)) {
          matchedAttribution += 1;
        }
        pairs.push({ label, value });
      }
    }
  }

  return { pairs, isStructured: matchedKnown >= 2 || matchedAttribution >= 1 };
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdminVerified, setIsAdminVerified] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);

  const [emailHint, setEmailHint] = useState(BOOTSTRAPPED_ADMIN_EMAIL);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'sessions' | 'access'>('overview');
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const [admins, setAdmins] = useState<AdminRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | LeadStatus>('all');
  const [leadTypeFilter, setLeadTypeFilter] = useState<'all' | 'franchise' | 'non_franchise'>('all');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [confirmDeleteLeadId, setConfirmDeleteLeadId] = useState<string | null>(null);
  const [confirmClearLeads, setConfirmClearLeads] = useState(false);
  const [confirmClearSessions, setConfirmClearSessions] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [cleanupMsg, setCleanupMsg] = useState<string | null>(null);

  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [adminActionMsg, setAdminActionMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (!currentUser) {
        setIsAdminVerified(false);
        return;
      }

      if (!currentUser.emailVerified) {
        setIsAdminVerified(false);
        return;
      }

      if (currentUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) {
        setIsAdminVerified(true);
        return;
      }

      setCheckingAdmin(true);
      try {
        const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAdminVerified(adminSnap.exists());
      } catch {
        setIsAdminVerified(false);
      } finally {
        setCheckingAdmin(false);
      }
    });
    return unsubscribe;
  }, []);

  const fetchDashboardData = useCallback(async () => {
    if (!authReady || !user || !isAdminVerified) return;
    setLoadingData(true);
    setLoadError(null);
    const errors: string[] = [];
    try {
      const leadsQuery = query(
        collection(db, 'leads'),
        orderBy('createdAt', 'desc'),
        limit(150)
      );
      const sessionsQuery = query(
        collection(db, 'visitor_sessions'),
        orderBy('updatedAt', 'desc'),
        limit(250)
      );

      const [leadsSnap, sessionsSnap, adminsSnap] = await Promise.all([
        getDocs(leadsQuery).catch((err) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.error('Failed to load leads:', msg);
          errors.push(`Leads: ${msg}`);
          return null;
        }),
        getDocs(sessionsQuery).catch((err) => {
          const msg = err instanceof Error ? err.message : String(err);
          console.error('Failed to load visitor_sessions:', msg);
          errors.push(`Sessions: ${msg}`);
          return null;
        }),
        getDocs(query(collection(db, 'admins'), limit(50))).catch(() => null),
      ]);

      if (leadsSnap) {
        setLeads(
          leadsSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<LeadRecord, 'id'>),
          }))
        );
      }
      if (sessionsSnap) {
        setSessions(
          sessionsSnap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SessionRecord, 'id'>),
          }))
        );
      }
      if (adminsSnap) {
        setAdmins(
          adminsSnap.docs.map((d) => ({
            ...(d.data() as AdminRecord),
          }))
        );
      }
      if (errors.length > 0) {
        setLoadError(errors.join(' | '));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('Dashboard fetch error:', msg);
      setLoadError(msg);
    } finally {
      setLoadingData(false);
    }
  }, [authReady, user, isAdminVerified]);

  useEffect(() => {
    if (isOpen && authReady && isAdminVerified) {
      void fetchDashboardData();
    }
  }, [isOpen, authReady, isAdminVerified, fetchDashboardData]);

  const handleVerifiedEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);
    try {
      if (emailHint.trim()) {
        googleProvider.setCustomParameters({
          prompt: 'select_account',
          login_hint: emailHint.trim(),
        });
      }
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed';
      setAuthError(msg);
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setLeads([]);
    setSessions([]);
  };

  const handleUpdateLeadStatus = async (leadId: string, status: LeadStatus) => {
    const path = `leads/${leadId}`;
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        status,
        updatedAt: serverTimestamp(),
      });
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status } : l)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handleSaveLeadNotes = async (leadId: string) => {
    const path = `leads/${leadId}`;
    const cleanNotes = notesDraft.trim().slice(0, 500);
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        notes: cleanNotes,
        updatedAt: serverTimestamp(),
      });
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, notes: cleanNotes } : l))
      );
      setEditingNotesId(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    const path = `leads/${leadId}`;
    setCleanupMsg(null);
    try {
      await deleteDoc(doc(db, 'leads', leadId));
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      setConfirmDeleteLeadId(null);
      setCleanupMsg('Lead permanently deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const handleClearAllLeads = async () => {
    if (leads.length === 0 || isClearing) return;
    setIsClearing(true);
    setCleanupMsg(null);
    try {
      const batch = writeBatch(db);
      for (const lead of leads) {
        batch.delete(doc(db, 'leads', lead.id));
      }
      await batch.commit();
      const count = leads.length;
      setLeads([]);
      setConfirmClearLeads(false);
      setCleanupMsg(`Cleared ${count} test lead${count === 1 ? '' : 's'} from dashboard.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, 'leads');
    } finally {
      setIsClearing(false);
    }
  };

  const handleClearAllSessions = async () => {
    if (sessions.length === 0 || isClearing) return;
    setIsClearing(true);
    setCleanupMsg(null);
    try {
      const batch = writeBatch(db);
      for (const s of sessions) {
        batch.delete(doc(db, 'visitor_sessions', s.id));
      }
      await batch.commit();
      const count = sessions.length;
      setSessions([]);
      setConfirmClearSessions(false);
      setCleanupMsg(`Cleared ${count} test visitor session${count === 1 ? '' : 's'}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, 'visitor_sessions');
    } finally {
      setIsClearing(false);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminActionMsg(null);
    const uid = newAdminUid.trim();
    const email = newAdminEmail.trim().toLowerCase();
    const name = newAdminName.trim();
    if (!/^[a-zA-Z0-9_-]{6,128}$/.test(uid) || !email.includes('@') || !name) {
      setAdminActionMsg('Enter a valid Firebase UID, email, and name.');
      return;
    }
    const path = `admins/${uid}`;
    try {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        email,
        name,
        addedAt: serverTimestamp(),
      });
      setNewAdminUid('');
      setNewAdminEmail('');
      setNewAdminName('');
      setAdminActionMsg('Authorized admin added.');
      void fetchDashboardData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const handleRemoveAdmin = async (uid: string) => {
    const path = `admins/${uid}`;
    try {
      await deleteDoc(doc(db, 'admins', uid));
      setAdmins((prev) => prev.filter((a) => a.uid !== uid));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const analytics = useMemo(() => {
    const totalVisits = sessions.length;
    const mobileVisits = sessions.filter((s) => s.deviceType === 'mobile').length;
    const desktopVisits = totalVisits - mobileVisits;
    const avgScroll =
      totalVisits > 0
        ? Math.round(
            sessions.reduce((acc, s) => acc + (s.maxScrollDepth || 0), 0) / totalVisits
          )
        : 0;
    const deepReaders = sessions.filter((s) => (s.maxScrollDepth || 0) >= 75).length;
    const avgDuration =
      totalVisits > 0
        ? Math.round(
            sessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0) / totalVisits
          )
        : 0;
    const pdfDownloads = sessions.filter((s) =>
      s.actions?.some((a) => a.toLowerCase().includes('proposal pdf'))
    ).length;

    const sectionStats = TRACKED_SECTIONS.map((sec) => {
      const count = sessions.filter((s) => s.sectionsViewed?.includes(sec.id)).length;
      const pct = totalVisits > 0 ? Math.round((count / totalVisits) * 100) : 0;
      return { ...sec, count, pct };
    });

    const actionCounts: Record<string, number> = {};
    for (const s of sessions) {
      for (const act of s.actions || []) {
        actionCounts[act] = (actionCounts[act] || 0) + 1;
      }
    }
    const topActions = Object.entries(actionCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    const langCounts: Record<string, number> = { en: 0, hi: 0, mr: 0, gu: 0 };
    for (const s of sessions) {
      if (s.language && s.language in langCounts) {
        langCounts[s.language] += 1;
      }
    }

    const conversionRate =
      totalVisits > 0 ? ((leads.length / totalVisits) * 100).toFixed(1) : '0.0';

    return {
      totalVisits,
      mobileVisits,
      desktopVisits,
      avgScroll,
      deepReaders,
      avgDuration,
      pdfDownloads,
      sectionStats,
      topActions,
      langCounts,
      conversionRate,
    };
  }, [sessions, leads]);

  const filteredLeads = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return leads.filter((l) => {
      const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
      const nonFranchise = isNonFranchiseRole(l.role);
      const matchesType =
        leadTypeFilter === 'all' ||
        (leadTypeFilter === 'non_franchise' && nonFranchise) ||
        (leadTypeFilter === 'franchise' && !nonFranchise);
      const matchesQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.role.toLowerCase().includes(q) ||
        (l.notes || '').toLowerCase().includes(q);
      return matchesStatus && matchesType && matchesQuery;
    });
  }, [leads, searchTerm, statusFilter, leadTypeFilter]);

  const exportLeadsCsv = () => {
    const headers = [
      'Name',
      'City',
      'Phone',
      'Role',
      'Source',
      'Status',
      'Language',
      'Scroll %',
      'Sections Viewed',
      'Submitted At',
      'Notes',
    ];
    const rows = filteredLeads.map((l) => [
      `"${(l.name || '').replace(/"/g, '""')}"`,
      `"${(l.city || '').replace(/"/g, '""')}"`,
      l.phone,
      `"${(l.role || '').replace(/"/g, '""')}"`,
      `"${(l.source || '').replace(/"/g, '""')}"`,
      l.status,
      l.language,
      String(l.maxScrollDepth ?? 0),
      `"${(l.sectionsViewed || []).join(' | ')}"`,
      `"${formatDateTime(l.createdAt)}"`,
      `"${(l.notes || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EduQuantum_Leads_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  // Authenticated Admin Console View
  if (authReady && user && isAdminVerified) {
    return (
      <div className="fixed inset-0 z-[120] bg-slate-100 overflow-y-auto text-slate-900">
        {/* Sticky Executive Header */}
        <header className="sticky top-0 z-30 bg-[#002D62] text-white border-b border-white/15 px-4 py-3 shadow-md">
          <div className="container mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Back to website"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                  EduQuantum Kota · Intelligence Console
                </div>
                <div className="text-sm sm:text-base font-black flex items-center gap-2">
                  <span>Admin Analytics & Lead CRM</span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={11} /> {user.email}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void fetchDashboardData()}
                disabled={loadingData}
                className="px-3 py-2 rounded-xl bg-[#D4AF37] text-[#002D62] font-black text-xs inline-flex items-center gap-1.5 hover:bg-amber-400 transition-colors disabled:opacity-60"
              >
                <RefreshCw size={14} className={loadingData ? 'animate-spin' : ''} />
                <span className="hidden sm:inline">Refresh Live</span>
              </button>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="container mx-auto max-w-7xl mt-3 pt-2.5 border-t border-white/10 flex gap-2 overflow-x-auto hide-scroll">
            {[
              { id: 'overview', label: 'Analytics Overview', count: analytics.totalVisits },
              { id: 'leads', label: 'Partner Leads', count: leads.length },
              { id: 'sessions', label: 'Visitor Journeys', count: sessions.length },
              { id: 'access', label: 'Admin Access', count: admins.length + 1 },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-colors inline-flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-white text-[#002D62]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] tabular-nums ${
                    activeTab === tab.id
                      ? 'bg-[#002D62] text-[#D4AF37]'
                      : 'bg-black/20 text-white'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </header>

        <AdminErrorBoundary onReset={() => void fetchDashboardData()}>
          <main className="container mx-auto max-w-7xl px-4 py-6 sm:py-8 space-y-6">
            {loadError && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs">
                  <AlertTriangle size={18} className="text-red-600 shrink-0 mt-0.5" />
                  <div className="break-words">
                    <div className="font-black">Could not load live Firestore data</div>
                    <div className="text-red-700 mt-0.5">{loadError}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void fetchDashboardData()}
                  disabled={loadingData}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black shrink-0 disabled:opacity-60"
                >
                  Retry
                </button>
              </div>
            )}

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <>
                {/* Top 4 KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
                      <span>Platform Visits</span>
                      <Users size={16} className="text-[#002D62]" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-[#002D62] tabular-nums">
                      {analytics.totalVisits}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-1 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1">
                        <Smartphone size={11} /> {analytics.mobileVisits} Mob
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Monitor size={11} /> {analytics.desktopVisits} Desk
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
                      <span>Partner Leads</span>
                      <CheckCircle2 size={16} className="text-emerald-600" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-[#002D62] tabular-nums">
                      {leads.length}
                    </div>
                    <div className="text-[11px] font-semibold text-emerald-700 mt-1">
                      {analytics.conversionRate}% Visitor Conversion
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
                      <span>Avg. Scroll Depth</span>
                      <TrendingUp size={16} className="text-[#D4AF37]" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-[#002D62] tabular-nums">
                      {analytics.avgScroll}%
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-1">
                      {analytics.deepReaders} Visitors read 75%+ page
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
                      <span>Proposal Downloads</span>
                      <FileDown size={16} className="text-[#002D62]" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-[#002D62] tabular-nums">
                      {analytics.pdfDownloads}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-1 flex items-center gap-1">
                      <Clock size={11} /> Avg. Stay: {formatDuration(analytics.avgDuration)}
                    </div>
                  </div>
                </div>

                {/* Section Engagement Funnel + Actions Checked */}
                <div className="grid lg:grid-cols-12 gap-6">
                  {/* Section Engagement */}
                  <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="text-lg font-black text-[#002D62] flex items-center gap-2">
                          <Eye size={18} className="text-[#D4AF37]" /> Sections Visited by Users
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Shows how deeply visitors scroll and which sections hold attention.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      {analytics.sectionStats.map((sec, i) => (
                        <div key={sec.id} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#002D62]">
                              {i + 1}. {sec.label}
                            </span>
                            <span className="font-black text-[#002D62] tabular-nums">
                              {sec.count} visits ({sec.pct}%)
                            </span>
                          </div>
                          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                sec.pct >= 50 ? 'bg-[#002D62]' : 'bg-[#D4AF37]'
                              }`}
                              style={{ width: `${sec.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions & Language Split */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                      <h3 className="text-lg font-black text-[#002D62] flex items-center gap-2 mb-4">
                        <MousePointerClick size={18} className="text-[#D4AF37]" /> What Visitors Checked
                      </h3>
                      {analytics.topActions.length === 0 ? (
                        <p className="text-xs text-slate-500 py-6 text-center">
                          Interactive clicks (PDF downloads, ROI presets, Map pins, SIP tabs) will appear here as visitors browse.
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {analytics.topActions.map(([label, count]) => (
                            <div
                              key={label}
                              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs"
                            >
                              <span className="font-bold text-[#002D62] truncate pr-3">{label}</span>
                              <span className="px-2.5 py-1 rounded-lg bg-[#002D62] text-[#D4AF37] font-black tabular-nums shrink-0">
                                {count}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                      <h3 className="text-sm font-black uppercase tracking-wider text-[#002D62] mb-3">
                        Visitor Language Distribution
                      </h3>
                      <div className="grid grid-cols-4 gap-2.5">
                        {[
                          { code: 'en', name: 'English' },
                          { code: 'hi', name: 'Hindi' },
                          { code: 'mr', name: 'Marathi' },
                          { code: 'gu', name: 'Gujarati' },
                        ].map((lang) => (
                          <div
                            key={lang.code}
                            className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center"
                          >
                            <div className="text-lg font-black text-[#002D62] tabular-nums">
                              {analytics.langCounts[lang.code] || 0}
                            </div>
                            <div className="text-[11px] font-bold text-slate-500">{lang.name}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: LEADS & FORM SUBMISSIONS */}
            {activeTab === 'leads' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black text-[#002D62]">
                      Submitted Partner Inquiry Forms ({filteredLeads.length})
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Every customer who submitted Hero Form or Territory Check Modal with their scroll depth & sections viewed.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative">
                      <Search
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="text"
                        placeholder="Search name, city, phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>

                    <select
                      value={leadTypeFilter}
                      onChange={(e) =>
                        setLeadTypeFilter(e.target.value as 'all' | 'franchise' | 'non_franchise')
                      }
                      className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-[#002D62]"
                    >
                      <option value="all">All Types</option>
                      <option value="franchise">Franchise Leads</option>
                      <option value="non_franchise">Non-Franchise (Job/Other)</option>
                    </select>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as 'all' | LeadStatus)}
                      className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-[#002D62]"
                    >
                      <option value="all">All Statuses</option>
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="onboarded">Onboarded</option>
                      <option value="archived">Archived</option>
                    </select>

                    <button
                      type="button"
                      onClick={exportLeadsCsv}
                      className="px-4 py-2 bg-[#002D62] text-white rounded-xl text-xs font-black inline-flex items-center gap-1.5 hover:bg-blue-900"
                    >
                      <Download size={14} /> Export CSV
                    </button>

                    {leads.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmClearLeads((v) => !v);
                          setCleanupMsg(null);
                        }}
                        className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-black inline-flex items-center gap-1.5 hover:bg-red-100"
                      >
                        <Trash2 size={14} /> Clear All Leads
                      </button>
                    )}
                  </div>
                </div>

                {cleanupMsg && (
                  <div className="mx-5 sm:mx-6 mt-4 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center justify-between gap-2">
                    <span>{cleanupMsg}</span>
                    <button
                      type="button"
                      onClick={() => setCleanupMsg(null)}
                      className="text-emerald-700 hover:text-emerald-900"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}

                {confirmClearLeads && leads.length > 0 && (
                  <div className="mx-5 sm:mx-6 mt-4 p-4 rounded-2xl bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs font-bold text-red-800">
                      Permanently delete all <strong>{leads.length}</strong> lead{leads.length === 1 ? '' : 's'}? Export CSV first if you want a backup.
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmClearLeads(false)}
                        disabled={isClearing}
                        className="px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-700"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleClearAllLeads()}
                        disabled={isClearing}
                        className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-black disabled:opacity-60"
                      >
                        {isClearing ? 'Deleting...' : 'Yes, Delete All'}
                      </button>
                    </div>
                  </div>
                )}

                {filteredLeads.length === 0 ? (
                  <div className="p-12 text-center text-sm text-slate-500 font-semibold">
                    No matching partner inquiries yet. When visitors submit the Enquiry Form or Territory Check modal, full details appear here immediately.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {filteredLeads.map((lead) => {
                      const nonFranchise = isNonFranchiseRole(lead.role);
                      const parsed = parseStructuredNotes(lead.notes);
                      return (
                      <div key={lead.id} className="p-5 sm:p-6 hover:bg-slate-50/70 space-y-3">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-base font-black text-[#002D62]">{lead.name}</span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                  nonFranchise
                                    ? 'bg-sky-100 text-sky-800'
                                    : 'bg-[#D4AF37]/25 text-[#002D62]'
                                }`}
                              >
                                {lead.role}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                                {lead.source}
                              </span>
                            </div>
                            <div className="text-xs font-semibold text-slate-600 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                              <span>City: <strong className="text-[#002D62]">{lead.city}</strong></span>
                              <span>·</span>
                              <span className="tabular-nums">Phone: <strong className="text-[#002D62]">{lead.phone}</strong></span>
                              <span>·</span>
                              <span>Scroll: <strong className="text-[#002D62]">{lead.maxScrollDepth ?? 0}%</strong></span>
                              <span>·</span>
                              <span>{formatDateTime(lead.createdAt)}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={`https://wa.me/91${lead.phone}?text=${encodeURIComponent(
                                `Hi ${lead.name}, following up on your EduQuantum Kota inquiry for ${lead.city}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold inline-flex items-center gap-1 hover:bg-emerald-700"
                            >
                              <MessageCircle size={13} /> WhatsApp
                            </a>
                            <a
                              href={`tel:+91${lead.phone}`}
                              className="px-3 py-1.5 bg-slate-100 text-[#002D62] rounded-lg text-xs font-bold inline-flex items-center gap-1 hover:bg-slate-200"
                            >
                              <Phone size={13} /> Call
                            </a>
                            <select
                              value={lead.status}
                              onChange={(e) =>
                                void handleUpdateLeadStatus(lead.id, e.target.value as LeadStatus)
                              }
                              className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-black text-[#002D62]"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="qualified">Qualified</option>
                              <option value="onboarded">Onboarded</option>
                              <option value="archived">Archived</option>
                            </select>
                            {confirmDeleteLeadId === lead.id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteLead(lead.id)}
                                  className="px-2.5 py-1.5 bg-red-600 text-white rounded-lg text-xs font-black hover:bg-red-700"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteLeadId(null)}
                                  className="px-2 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteLeadId(lead.id)}
                                aria-label="Delete lead"
                                title="Delete lead"
                                className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Structured Chatbot Answers */}
                        {parsed.isStructured && (
                          <div className="flex flex-wrap gap-2 pt-0.5">
                            {parsed.pairs
                              .filter((p) => p.label.toLowerCase() !== 'type')
                              .map((pair, idx) => (
                                <span
                                  key={`${pair.label}-${idx}`}
                                  className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700"
                                >
                                  <span className="text-slate-500">{pair.label}:</span>{' '}
                                  <strong className="text-[#002D62]">{pair.value}</strong>
                                </span>
                              ))}
                          </div>
                        )}

                        {/* Sections viewed before submit + Admin Notes */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
                          <div>
                            Sections checked: <span className="font-semibold text-slate-700">{lead.sectionsViewed?.join(' → ') || 'top'}</span>
                          </div>
                          {editingNotesId === lead.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={notesDraft}
                                maxLength={500}
                                onChange={(e) => setNotesDraft(e.target.value)}
                                placeholder="Add follow-up notes..."
                                className="px-2.5 py-1 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 min-w-[200px]"
                              />
                              <button
                                type="button"
                                onClick={() => void handleSaveLeadNotes(lead.id)}
                                className="px-3 py-1 bg-[#002D62] text-white rounded-lg text-xs font-bold"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNotesId(lead.id);
                                setNotesDraft(lead.notes || '');
                              }}
                              className="text-[#002D62] font-bold hover:text-[#D4AF37] text-left"
                            >
                              {parsed.isStructured
                                ? 'Edit Details / Follow-up Note'
                                : lead.notes
                                ? `Notes: ${lead.notes} (Edit)`
                                : '+ Add Follow-up Note'}
                            </button>
                          )}
                        </div>
                      </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: VISITOR JOURNEYS */}
            {activeTab === 'sessions' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black text-[#002D62]">
                      Visitor Activity & Scroll Depth Log ({sessions.length})
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Real-time log of each visitor’s device, scroll percentage, viewed sections, and specific buttons clicked.
                    </p>
                  </div>
                  {sessions.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmClearSessions((v) => !v);
                        setCleanupMsg(null);
                      }}
                      className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-black inline-flex items-center gap-1.5 hover:bg-red-100 self-start sm:self-auto"
                    >
                      <Trash2 size={14} /> Clear Test Sessions
                    </button>
                  )}
                </div>

                {cleanupMsg && (
                  <div className="mx-5 sm:mx-6 mt-4 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center justify-between gap-2">
                    <span>{cleanupMsg}</span>
                    <button
                      type="button"
                      onClick={() => setCleanupMsg(null)}
                      className="text-emerald-700 hover:text-emerald-900"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}

                {confirmClearSessions && sessions.length > 0 && (
                  <div className="mx-5 sm:mx-6 mt-4 p-4 rounded-2xl bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs font-bold text-red-800">
                      Permanently delete all <strong>{sessions.length}</strong> recorded visitor session{sessions.length === 1 ? '' : 's'}? Your analytics will reset to 0.
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmClearSessions(false)}
                        disabled={isClearing}
                        className="px-3.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-700"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleClearAllSessions()}
                        disabled={isClearing}
                        className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-black disabled:opacity-60"
                      >
                        {isClearing ? 'Clearing...' : 'Yes, Reset Sessions'}
                      </button>
                    </div>
                  </div>
                )}

                {sessions.length === 0 ? (
                  <div className="p-12 text-center text-sm text-slate-500 font-semibold">
                    No visitor sessions recorded yet.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {sessions.map((s) => (
                      <div key={s.id} className="p-4 sm:p-5 space-y-2 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#002D62]/10 text-[#002D62] font-black">
                              {s.deviceType === 'mobile' ? (
                                <Smartphone size={12} />
                              ) : (
                                <Monitor size={12} />
                              )}
                              {s.deviceType.toUpperCase()} ({s.viewportWidth}px)
                            </span>
                            <span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-700 uppercase">
                              {s.language}
                            </span>
                            <span className="font-black text-[#002D62] tabular-nums">
                              Scroll: {s.maxScrollDepth}%
                            </span>
                            <span className="text-slate-500 tabular-nums">
                              Stay: {formatDuration(s.durationSeconds || 0)}
                            </span>
                            {s.leadSubmitted && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black">
                                Lead Submitted ✓
                              </span>
                            )}
                          </div>
                          <span className="text-slate-400 font-semibold">
                            {formatDateTime(s.updatedAt || s.createdAt)} · Ref: {s.referrer}
                          </span>
                        </div>

                        <div className="text-slate-600">
                          <strong className="text-[#002D62]">Sections Viewed:</strong>{' '}
                          {s.sectionsViewed?.length ? s.sectionsViewed.join(' → ') : 'Hero'}
                        </div>
                        {s.actions && s.actions.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {s.actions.map((act, i) => (
                              <span
                                key={`${act}-${i}`}
                                className="px-2.5 py-1 rounded-lg bg-amber-50 border border-[#D4AF37]/30 text-[#002D62] font-bold text-[11px]"
                              >
                                {act}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: ADMIN ACCESS CONTROL */}
            {activeTab === 'access' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <h3 className="text-lg font-black text-[#002D62] flex items-center gap-2">
                    <ShieldCheck size={18} className="text-[#D4AF37]" /> Active Verified Admin
                  </h3>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                    <div>
                      <strong>Email:</strong> {user.email}
                    </div>
                    <div>
                      <strong>Email Verified:</strong>{' '}
                      <span className="text-emerald-600 font-black">
                        {user.emailVerified ? 'Verified ✓' : 'No'}
                      </span>
                    </div>
                    <div className="break-all">
                      <strong>Firebase UID:</strong> {user.uid}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {BOOTSTRAPPED_ADMIN_EMAIL} is configured as the primary owner. Additional team accounts can be authorized by entering their verified Google Firebase UID below.
                  </p>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <h3 className="text-lg font-black text-[#002D62]">Authorize Team Admin</h3>
                  <form onSubmit={handleAddAdmin} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Team Member Firebase UID"
                      value={newAdminUid}
                      onChange={(e) => setNewAdminUid(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                    />
                    <input
                      type="email"
                      placeholder="Verified Gmail Address"
                      value={newAdminEmail}
                      onChange={(e) => setNewAdminEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                    />
                    <input
                      type="text"
                      placeholder="Admin Display Name"
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#002D62] text-white rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5"
                    >
                      <Plus size={14} /> Authorize Admin UID
                    </button>
                    {adminActionMsg && (
                      <p className="text-xs font-bold text-[#002D62]">{adminActionMsg}</p>
                    )}
                  </form>

                  {admins.length > 0 && (
                    <div className="pt-3 border-t border-slate-100 space-y-2">
                      {admins.map((a) => (
                        <div
                          key={a.uid}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 text-xs"
                        >
                          <div>
                            <div className="font-black text-[#002D62]">{a.name}</div>
                            <div className="text-slate-500">{a.email}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleRemoveAdmin(a.uid)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                            aria-label="Remove admin"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </main>
        </AdminErrorBoundary>
      </div>
    );
  }

  // Email-Verified Admin Login Gate Modal
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#002D62]/85 backdrop-blur-md">
      <div className="relative bg-white w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 text-slate-900">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admin login"
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#002D62]"
        >
          <X size={18} />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-[#002D62] text-[#D4AF37] flex items-center justify-center mb-5">
          <ShieldCheck size={24} />
        </div>

        <p className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1">
          EduQuantum Kota · Admin Access
        </p>
        <h2 className="text-2xl font-brand font-black text-[#002D62] mb-2">
          Admin Login via Email Verification
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed mb-6">
          Sign in with your verified Google email (<strong className="text-[#002D62]">{BOOTSTRAPPED_ADMIN_EMAIL}</strong>) to unlock customer inquiry leads, scroll depth heatmaps, and visitor activity analytics.
        </p>

        {!authReady || checkingAdmin ? (
          <div className="py-8 text-center text-xs font-bold text-slate-500">
            Verifying authentication status...
          </div>
        ) : user && !isAdminVerified ? (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 space-y-3 text-xs">
            <div className="font-black text-red-700">
              Unauthorized Email Account
            </div>
            <p className="text-red-600">
              Signed in as <strong>{user.email}</strong> (Verified: {user.emailVerified ? 'Yes' : 'No'}). Only authorized EduQuantum Admin emails can open the analytics dashboard.
            </p>
            <p className="text-[11px] text-slate-600 break-all">
              Your UID (for team authorization): {user.uid}
            </p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="w-full py-2.5 bg-[#002D62] text-white rounded-xl font-black text-xs"
            >
              Switch Email Account
            </button>
          </div>
        ) : (
          <form onSubmit={handleVerifiedEmailLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Authorized Admin Email Address
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  required
                  value={emailHint}
                  onChange={(e) => setEmailHint(e.target.value)}
                  placeholder="eduquantumkota@gmail.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3.5 bg-[#002D62] text-white rounded-xl font-black text-sm shadow-lg hover:bg-blue-900 transition-colors disabled:opacity-60"
            >
              {signingIn ? 'Opening Email Verification...' : 'Verify Email & Open Dashboard'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
