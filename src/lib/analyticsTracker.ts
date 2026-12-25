import {
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
  collection,
} from 'firebase/firestore';
import { db } from './firebase';
import { captureAdAttribution, appendAttributionToNotes } from '../utils/attribution';
import { normalizeIndianPhone } from '../utils/phone';

export type SupportedLang = 'en' | 'hi' | 'mr' | 'gu';

export const TRACKED_SECTIONS: { id: string; label: string }[] = [
  { id: 'top', label: 'Hero & Enquiry Form' },
  { id: 'programs', label: 'Academic Tracks & Study Kit' },
  { id: 'solo_vs_franchise', label: 'Solo vs. EduQuantum' },
  { id: 'economics', label: 'Unit Economics & ROI' },
  { id: 'models', label: 'SIP Track & 18-Point Matrix' },
  { id: 'results', label: '2026 NEET & JEE Toppers' },
  { id: 'roadmap', label: 'Screening & 7-Step Roadmap' },
  { id: 'network', label: '11-City India Map' },
  { id: 'stories', label: 'Partner Success Stories' },
  { id: 'founder', label: 'G.G. Sir Founder Profile' },
  { id: 'faculty', label: 'Kota Faculty Team' },
  { id: 'gallery', label: 'Campus Gallery & Footer' },
];

function generateSafeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && crypto.getRandomValues
      ? Array.from(crypto.getRandomValues(new Uint8Array(6)))
          .map((b) => b.toString(36).padStart(2, '0'))
          .join('')
          .slice(0, 10)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function getSanitizedReferrer(): string {
  if (typeof document === 'undefined' || !document.referrer) return 'Direct';
  try {
    const url = new URL(document.referrer);
    return (url.hostname || 'Direct').slice(0, 200);
  } catch {
    return 'Direct';
  }
}

class AnalyticsTracker {
  private sessionId: string = generateSafeId('eq');
  private startedAt: number = Date.now();
  private language: SupportedLang = 'en';
  private maxScrollDepth = 0;
  private sectionsViewed: Set<string> = new Set(['top']);
  private actions: string[] = [];
  private leadSubmitted = false;

  private createdInFirestore = false;
  private createPromise: Promise<boolean> | null = null;
  private observer: IntersectionObserver | null = null;
  private lastSyncedScroll = 0;
  private lastSyncedSectionsCount = 0;
  private lastSyncedActionsCount = 0;
  private lastSyncedLang: SupportedLang = 'en';
  private lastSyncedLeadSubmitted = false;

  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private isInitialized = false;

  public observeSections(): void {
    if (typeof window === 'undefined' || !this.observer) return;
    window.setTimeout(() => {
      if (!this.observer) return;
      for (const sec of TRACKED_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) this.observer.observe(el);
      }
    }, 300);
  }

  public init(initialLang: string): () => void {
    if (this.isInitialized || typeof window === 'undefined') return () => {};
    this.isInitialized = true;
    this.language = this.normalizeLang(initialLang);
    if (!this.createdInFirestore) {
      this.lastSyncedLang = this.language;
    }
    captureAdAttribution();

    // Initial deferred session creation (800ms avoids instant bot bounces while catching real ad visitors)
    const bootTimer = setTimeout(() => {
      void this.ensureSessionCreated();
    }, 800);

    // Scroll depth listener (throttled in memory, synced only on meaningful milestones)
    let scrollTick = false;
    const handleScroll = () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        scrollTick = false;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight <= 0) return;
        const pct = Math.min(
          100,
          Math.max(0, Math.round((window.scrollY / docHeight) * 100))
        );
        if (pct > this.maxScrollDepth) {
          this.maxScrollDepth = pct;
          // Trigger debounced sync when reaching 15%+ jumps or bottom milestones
          if (
            pct - this.lastSyncedScroll >= 15 ||
            (pct >= 90 && this.lastSyncedScroll < 90)
          ) {
            this.scheduleSync();
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Section IntersectionObserver
    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          let added = false;
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.id) {
              const id = entry.target.id.slice(0, 40);
              if (!this.sectionsViewed.has(id) && this.sectionsViewed.size < 15) {
                this.sectionsViewed.add(id);
                added = true;
              }
            }
          }
          if (added) {
            this.scheduleSync();
          }
        },
        { threshold: 0.25 }
      );
      this.observer = observer;
      this.observeSections();
    }

    // Flush cleanly when visitor switches tabs or leaves page
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        void this.flushSync(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearTimeout(bootTimer);
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = null;
      }
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer?.disconnect();
      if (this.observer === observer) {
        this.observer = null;
      }
      // Reset flag so React StrictMode re-mounts cleanly re-attach listeners & boot timer
      this.isInitialized = false;
    };
  }

  private normalizeLang(lang: string): SupportedLang {
    if (lang === 'hi' || lang === 'mr' || lang === 'gu') return lang;
    return 'en';
  }

  public setLanguage(lang: string): void {
    const normalized = this.normalizeLang(lang);
    if (normalized !== this.language) {
      this.language = normalized;
      this.trackAction(`Language Switched: ${normalized.toUpperCase()}`);
    }
  }

  public trackAction(label: string): void {
    const clean = label.trim().slice(0, 100);
    if (!clean) return;
    if (!this.actions.includes(clean) && this.actions.length < 25) {
      this.actions.push(clean);
      this.scheduleSync();
    }
  }

  private getDurationSeconds(): number {
    const elapsed = Math.round((Date.now() - this.startedAt) / 1000);
    return Math.min(86400, Math.max(0, elapsed));
  }

  private async ensureSessionCreated(): Promise<boolean> {
    if (this.createdInFirestore) return true;
    if (this.createPromise) return this.createPromise;

    const sectionsArray = Array.from(this.sectionsViewed).slice(0, 15);
    const actionsArray = this.actions.slice(0, 25);

    this.createPromise = (async () => {
      try {
        await setDoc(doc(db, 'visitor_sessions', this.sessionId), {
          sessionId: this.sessionId,
          deviceType: window.innerWidth < 768 ? 'mobile' : 'desktop',
          viewportWidth: Math.min(8000, Math.max(200, Math.round(window.innerWidth))),
          language: this.language,
          referrer: getSanitizedReferrer(),
          maxScrollDepth: this.maxScrollDepth,
          sectionsViewed: sectionsArray,
          actions: actionsArray,
          durationSeconds: this.getDurationSeconds(),
          leadSubmitted: this.leadSubmitted,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        this.createdInFirestore = true;
        this.lastSyncedScroll = this.maxScrollDepth;
        this.lastSyncedSectionsCount = sectionsArray.length;
        this.lastSyncedActionsCount = actionsArray.length;
        this.lastSyncedLang = this.language;
        this.lastSyncedLeadSubmitted = this.leadSubmitted;
        return true;
      } catch (error) {
        console.warn('Analytics session init skipped:', error);
        return false;
      } finally {
        this.createPromise = null;
      }
    })();

    return this.createPromise;
  }

  private scheduleSync(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      void this.flushSync(false);
    }, 4000);
  }

  private async flushSync(forceDuration: boolean): Promise<void> {
    if (!this.createdInFirestore) {
      await this.ensureSessionCreated();
      return;
    }

    const sectionsArray = Array.from(this.sectionsViewed).slice(0, 15);
    const actionsArray = this.actions.slice(0, 25);

    const hasDiff =
      this.maxScrollDepth > this.lastSyncedScroll ||
      sectionsArray.length > this.lastSyncedSectionsCount ||
      actionsArray.length > this.lastSyncedActionsCount ||
      this.language !== this.lastSyncedLang ||
      this.leadSubmitted !== this.lastSyncedLeadSubmitted ||
      forceDuration;

    if (!hasDiff) return;

    try {
      await updateDoc(doc(db, 'visitor_sessions', this.sessionId), {
        language: this.language,
        maxScrollDepth: this.maxScrollDepth,
        sectionsViewed: sectionsArray,
        actions: actionsArray,
        durationSeconds: this.getDurationSeconds(),
        leadSubmitted: this.leadSubmitted,
        updatedAt: serverTimestamp(),
      });
      this.lastSyncedScroll = this.maxScrollDepth;
      this.lastSyncedSectionsCount = sectionsArray.length;
      this.lastSyncedActionsCount = actionsArray.length;
      this.lastSyncedLang = this.language;
      this.lastSyncedLeadSubmitted = this.leadSubmitted;
    } catch (error) {
      console.warn('Analytics sync skipped:', error);
    }
  }

  public async submitPartnerLead(input: {
    name: string;
    city: string;
    phone: string;
    role: string;
    source: string;
    notes?: string;
  }): Promise<boolean> {
    const cleanName = input.name.trim().slice(0, 120);
    const cleanCity = input.city.trim().slice(0, 120);
    const cleanPhone = normalizeIndianPhone(input.phone);
    const cleanRole = (input.role.trim() || 'Partner').slice(0, 80);
    const cleanSource = (input.source.trim() || 'Website Form').slice(0, 100);
    const combinedNotes = appendAttributionToNotes(input.notes, 500);

    if (cleanName.length < 2 || cleanCity.length < 2 || !cleanPhone) {
      return false;
    }

    const leadRef = doc(collection(db, 'leads'));
    const sectionsArray = Array.from(this.sectionsViewed).slice(0, 15);

    const payload: Record<string, unknown> = {
      sessionId: this.sessionId,
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: cleanRole.length >= 2 ? cleanRole : 'Partner',
      source: cleanSource,
      status: 'new',
      language: this.language,
      maxScrollDepth: this.maxScrollDepth,
      sectionsViewed: sectionsArray,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (combinedNotes) {
      payload.notes = combinedNotes;
    }

    try {
      await setDoc(leadRef, payload);
      this.leadSubmitted = true;
      this.trackAction(`Lead Submitted: ${cleanSource}`);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem('eq_lead_submitted', 'true');
        } catch {
          // Ignore storage errors
        }
      }
      // Best-effort session sync after lead is already safely saved
      void this.flushSync(true);
      return true;
    } catch (error) {
      console.error('Failed to save lead to Firestore:', error);
      return false;
    }
  }
}

export const analyticsTracker = new AnalyticsTracker();
