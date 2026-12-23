import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  testConnection,
} from '../firebase';
import { resolveAcademies, resolveMiniSites, slugifyId } from './pedagogy';
import type {
  AcademyConfig,
  AcademyOverride,
  AuditLogRecord,
  BookmarkRecord,
  CertificateRecord,
  GoalRecord,
  LearnerProgress,
  MiniSiteConfig,
  MiniSiteOverride,
  MiniSiteRevision,
} from './types';

interface EcosystemContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  academies: AcademyConfig[];
  miniSites: MiniSiteConfig[];
  academyMap: Map<string, AcademyConfig>;
  miniSiteBySlug: Map<string, MiniSiteConfig>;
  progressBySite: Record<string, LearnerProgress>;
  bookmarks: BookmarkRecord[];
  goals: GoalRecord[];
  certificates: CertificateRecord[];
  auditLogs: AuditLogRecord[];
  loadingOverrides: boolean;
  syncError: string | null;
  signInGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  saveSiteProgress: (
    site: MiniSiteConfig,
    patch: Partial<
      Pick<
        LearnerProgress,
        | 'completedLessons'
        | 'completedExercises'
        | 'completedProjectSteps'
        | 'quizScore'
        | 'quizPassed'
        | 'notes'
        | 'lastLessonId'
        | 'percent'
      >
    >
  ) => Promise<void>;
  toggleBookmark: (site: MiniSiteConfig, title?: string, kind?: 'site' | 'resource') => Promise<void>;
  addGoal: (label: string, targetDate?: string) => Promise<void>;
  toggleGoal: (goalId: string) => Promise<void>;
  deleteGoal: (goalId: string) => Promise<void>;
  issueCertificate: (site: MiniSiteConfig, score: number) => Promise<void>;
  saveAcademyOverride: (override: Omit<AcademyOverride, 'updatedAt' | 'updatedBy'>) => Promise<void>;
  saveMiniSiteOverride: (
    override: Omit<MiniSiteOverride, 'updatedAt' | 'updatedBy'>,
    note?: string
  ) => Promise<void>;
  fetchSiteRevisions: (siteId: string) => Promise<MiniSiteRevision[]>;
  restoreRevision: (siteId: string, revision: MiniSiteRevision) => Promise<void>;
  loadAuditLogs: () => Promise<void>;
  clearSyncError: () => void;
}

const EcosystemContext = createContext<EcosystemContextValue | null>(null);

const LOCAL_PREVIEW_KEY = 'ae_explorer_guest_progress_v1';

function readGuestProgress(): Record<string, LearnerProgress> {
  try {
    const raw = window.localStorage.getItem(LOCAL_PREVIEW_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, LearnerProgress>;
  } catch {
    return {};
  }
}

export const EcosystemProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [academyOverrides, setAcademyOverrides] = useState<AcademyOverride[]>([]);
  const [siteOverrides, setSiteOverrides] = useState<MiniSiteOverride[]>([]);
  const [loadingOverrides, setLoadingOverrides] = useState(false);
  const [progressBySite, setProgressBySite] = useState<Record<string, LearnerProgress>>(() =>
    typeof window !== 'undefined' ? readGuestProgress() : {}
  );
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [goals, setGoals] = useState<GoalRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [syncError, setSyncError] = useState<string | null>(null);

  const isAdmin = Boolean(user?.email === ADMIN_EMAIL && user?.emailVerified);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Load published academy & mini-site overrides from Firestore (all if admin)
  const loadCatalogOverrides = useCallback(async (currentIsAdmin: boolean) => {
    setLoadingOverrides(true);
    try {
      const acadQuery = currentIsAdmin
        ? query(collection(db, 'academies'), limit(100))
        : query(collection(db, 'academies'), where('archived', '==', false), limit(100));
      const siteQuery = currentIsAdmin
        ? query(collection(db, 'minisites'), limit(250))
        : query(collection(db, 'minisites'), where('status', '==', 'published'), limit(250));

      const [acadSnap, siteSnap] = await Promise.all([
        getDocs(acadQuery),
        getDocs(siteQuery),
      ]);

      setAcademyOverrides(
        acadSnap.docs.map((d) => ({ ...(d.data() as AcademyOverride), id: d.id }))
      );
      setSiteOverrides(
        siteSnap.docs.map((d) => ({ ...(d.data() as MiniSiteOverride), id: d.id }))
      );
    } catch (error) {
      // Quietly log when permissions or empty collections deny before setup completes
      console.error('Catalog load warning:', error);
    } finally {
      setLoadingOverrides(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    void loadCatalogOverrides(isAdmin);
  }, [authReady, isAdmin, loadCatalogOverrides]);

  // Sync user profile + load learner subcollections when signed in
  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      setProgressBySite(readGuestProgress());
      setBookmarks([]);
      setGoals([]);
      setCertificates([]);
      return;
    }

    const uid = user.uid;
    let cancelled = false;

    const loadUserSpace = async () => {
      try {
        if (user.emailVerified) {
          const profileRef = doc(db, 'users', uid);
          const profileSnap = await getDocs(
            query(collection(db, 'users'), where('uid', '==', uid), limit(1))
          ).catch(() => null);
          const nowPayload = {
            uid,
            displayName: (user.displayName || user.email || 'Apprenant').slice(0, 100),
            email: (user.email || '').slice(0, 160),
            photoURL: (user.photoURL || '').slice(0, 500),
            updatedAt: serverTimestamp(),
          };
          if (!profileSnap || profileSnap.empty) {
            await setDoc(
              profileRef,
              { ...nowPayload, createdAt: serverTimestamp() },
              { merge: true }
            ).catch(() => undefined);
          }
        }

        const [progSnap, bmSnap, goalSnap, certSnap] = await Promise.all([
          getDocs(query(collection(db, 'users', uid, 'progress'), where('ownerId', '==', uid), limit(150))),
          getDocs(query(collection(db, 'users', uid, 'bookmarks'), where('ownerId', '==', uid), limit(100))),
          getDocs(query(collection(db, 'users', uid, 'goals'), where('ownerId', '==', uid), limit(50))),
          getDocs(query(collection(db, 'users', uid, 'certificates'), where('ownerId', '==', uid), limit(100))),
        ]);

        if (cancelled) return;

        const nextProg: Record<string, LearnerProgress> = {};
        progSnap.docs.forEach((d) => {
          const data = d.data() as LearnerProgress;
          nextProg[d.id] = {
            ...data,
            updatedAt:
              typeof (data.updatedAt as unknown as { toDate?: () => Date })?.toDate === 'function'
                ? (data.updatedAt as unknown as { toDate: () => Date }).toDate().toISOString()
                : undefined,
          };
        });
        setProgressBySite(nextProg);

        setBookmarks(
          bmSnap.docs.map((d) => {
            const data = d.data() as BookmarkRecord;
            return { ...data, id: d.id };
          })
        );
        setGoals(
          goalSnap.docs.map((d) => {
            const data = d.data() as GoalRecord;
            return { ...data, id: d.id };
          })
        );
        setCertificates(
          certSnap.docs.map((d) => {
            const data = d.data() as CertificateRecord;
            return {
              ...data,
              id: d.id,
              issuedAt:
                typeof (data.issuedAt as unknown as { toDate?: () => Date })?.toDate === 'function'
                  ? (data.issuedAt as unknown as { toDate: () => Date }).toDate().toISOString()
                  : undefined,
            };
          })
        );
      } catch (error) {
        if (!cancelled) {
          console.error('User space load error:', error);
        }
      }
    };

    void loadUserSpace();
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const academies = useMemo(
    () => resolveAcademies(academyOverrides),
    [academyOverrides]
  );

  const miniSites = useMemo(
    () => resolveMiniSites(academies, siteOverrides),
    [academies, siteOverrides]
  );

  const academyMap = useMemo(
    () => new Map(academies.map((a) => [a.id, a])),
    [academies]
  );

  const miniSiteBySlug = useMemo(() => {
    const m = new Map<string, MiniSiteConfig>();
    for (const site of miniSites) {
      m.set(site.slug, site);
      m.set(site.id, site);
    }
    return m;
  }, [miniSites]);

  const signInGoogle = useCallback(async () => {
    setSyncError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setSyncError('Connexion Google annulée ou bloquée par le navigateur.');
      console.error('Sign-in error:', error);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const saveSiteProgress = useCallback(
    async (
      site: MiniSiteConfig,
      patch: Partial<
        Pick<
          LearnerProgress,
          | 'completedLessons'
          | 'completedExercises'
          | 'completedProjectSteps'
          | 'quizScore'
          | 'quizPassed'
          | 'notes'
          | 'lastLessonId'
          | 'percent'
        >
      >
    ) => {
      const existing = progressBySite[site.id];
      const merged: LearnerProgress = {
        ownerId: user?.uid ?? 'guest',
        siteId: site.id,
        academyId: site.academyId,
        completedLessons: (patch.completedLessons ?? existing?.completedLessons ?? []).slice(0, 100),
        completedExercises: (patch.completedExercises ?? existing?.completedExercises ?? []).slice(0, 100),
        completedProjectSteps: (patch.completedProjectSteps ?? existing?.completedProjectSteps ?? []).slice(0, 50),
        quizScore: patch.quizScore ?? existing?.quizScore ?? 0,
        quizPassed: patch.quizPassed ?? existing?.quizPassed ?? false,
        notes: (patch.notes ?? existing?.notes ?? '').slice(0, 4000),
        lastLessonId: (patch.lastLessonId ?? existing?.lastLessonId ?? '').slice(0, 80),
        percent: Math.max(0, Math.min(100, Math.round(patch.percent ?? existing?.percent ?? 0))),
        updatedAt: new Date().toISOString(),
      };

      setProgressBySite((prev) => {
        const next = { ...prev, [site.id]: merged };
        if (!user) {
          try {
            window.localStorage.setItem(LOCAL_PREVIEW_KEY, JSON.stringify(next));
          } catch {
            // ignore storage quota errors
          }
        }
        return next;
      });

      if (!user) return;
      const path = `users/${user.uid}/progress/${site.id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'progress', site.id), {
          ownerId: user.uid,
          siteId: site.id,
          academyId: site.academyId,
          completedLessons: merged.completedLessons,
          completedExercises: merged.completedExercises,
          completedProjectSteps: merged.completedProjectSteps,
          quizScore: merged.quizScore,
          quizPassed: merged.quizPassed,
          notes: merged.notes,
          lastLessonId: merged.lastLessonId,
          percent: merged.percent,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        setSyncError('Impossible d’enregistrer la progression pour le moment.');
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [progressBySite, user]
  );

  const toggleBookmark = useCallback(
    async (site: MiniSiteConfig, title?: string, kind: 'site' | 'resource' = 'site') => {
      const bmId = slugifyId(`${kind}-${site.id}-${title ?? 'main'}`);
      const existing = bookmarks.find((b) => b.id === bmId);
      if (existing) {
        setBookmarks((prev) => prev.filter((b) => b.id !== bmId));
        if (!user) return;
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', bmId));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/bookmarks/${bmId}`);
        }
        return;
      }

      const record: BookmarkRecord = {
        id: bmId,
        ownerId: user?.uid ?? 'guest',
        siteId: site.id,
        title: (title ?? site.title).slice(0, 140),
        kind,
        createdAt: new Date().toISOString(),
      };
      setBookmarks((prev) => [record, ...prev]);

      if (!user) return;
      try {
        await setDoc(doc(db, 'users', user.uid, 'bookmarks', bmId), {
          ownerId: user.uid,
          siteId: site.id,
          title: record.title,
          kind,
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/bookmarks/${bmId}`);
      }
    },
    [bookmarks, user]
  );

  const addGoal = useCallback(
    async (label: string, targetDate?: string) => {
      const clean = label.trim().slice(0, 180);
      if (!clean) return;
      const id = `goal-${Date.now().toString(36)}`;
      const record: GoalRecord = {
        id,
        ownerId: user?.uid ?? 'guest',
        label: clean,
        targetDate: targetDate?.slice(0, 32) || '',
        done: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setGoals((prev) => [record, ...prev]);
      if (!user) return;
      try {
        await setDoc(doc(db, 'users', user.uid, 'goals', id), {
          ownerId: user.uid,
          label: clean,
          targetDate: record.targetDate,
          done: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/goals/${id}`);
      }
    },
    [user]
  );

  const toggleGoal = useCallback(
    async (goalId: string) => {
      const current = goals.find((g) => g.id === goalId);
      if (!current) return;
      const nextDone = !current.done;
      setGoals((prev) =>
        prev.map((g) => (g.id === goalId ? { ...g, done: nextDone } : g))
      );
      if (!user) return;
      try {
        await setDoc(
          doc(db, 'users', user.uid, 'goals', goalId),
          {
            ownerId: user.uid,
            label: current.label,
            targetDate: current.targetDate || '',
            done: nextDone,
            createdAt: current.createdAt ? serverTimestamp() : serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}/goals/${goalId}`);
      }
    },
    [goals, user]
  );

  const deleteGoal = useCallback(
    async (goalId: string) => {
      setGoals((prev) => prev.filter((g) => g.id !== goalId));
      if (!user) return;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'goals', goalId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/goals/${goalId}`);
      }
    },
    [user]
  );

  const issueCertificate = useCallback(
    async (site: MiniSiteConfig, score: number) => {
      if (score < 60) return;
      const existing = certificates.find((c) => c.id === site.id);
      if (existing) return;
      const acadName = academyMap.get(site.academyId)?.name ?? 'ACADEMY ELEVATE';
      const holderName = (user?.displayName || user?.email || 'Apprenant').slice(0, 120);
      const cert: CertificateRecord = {
        id: site.id,
        ownerId: user?.uid ?? 'guest',
        siteId: site.id,
        siteTitle: site.title.slice(0, 140),
        academyName: acadName.slice(0, 100),
        holderName,
        score: Math.min(100, Math.max(60, Math.round(score))),
        issuedAt: new Date().toISOString(),
      };
      setCertificates((prev) => [cert, ...prev]);
      if (!user) return;
      try {
        await setDoc(doc(db, 'users', user.uid, 'certificates', site.id), {
          ownerId: user.uid,
          siteId: site.id,
          siteTitle: cert.siteTitle,
          academyName: cert.academyName,
          holderName: cert.holderName,
          score: cert.score,
          issuedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/certificates/${site.id}`);
      }
    },
    [academyMap, certificates, user]
  );

  const saveAcademyOverride = useCallback(
    async (override: Omit<AcademyOverride, 'updatedAt' | 'updatedBy'>) => {
      if (!user || !isAdmin) {
        setSyncError('Connexion administrateur requise pour enregistrer les modifications.');
        return;
      }
      const cleanId = slugifyId(override.id);
      const payload = {
        id: cleanId,
        name: override.name.trim().slice(0, 100),
        shortName: (override.shortName || override.name).trim().slice(0, 40),
        tagline: override.tagline.trim().slice(0, 180),
        description: (override.description || override.tagline).trim().slice(0, 800),
        universeLabel: (override.universeLabel || 'Univers dédié').trim().slice(0, 120),
        bg: override.bg,
        surface: override.surface,
        ink: override.ink,
        accent: override.accent,
        secondary: override.secondary,
        displayFont: (override.displayFont || "'Sora', sans-serif").slice(0, 80),
        bodyFont: (override.bodyFont || "'DM Sans', sans-serif").slice(0, 80),
        radius: override.radius || 'editorial',
        dark: Boolean(override.dark),
        archived: Boolean(override.archived),
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      };
      const logId = `log-${Date.now().toString(36)}`;
      try {
        const batch = writeBatch(db);
        batch.set(doc(db, 'academies', cleanId), payload);
        batch.set(doc(db, 'auditLogs', logId), {
          actorId: user.uid,
          action: override.archived ? 'archive_academy' : 'save_academy',
          targetType: 'academy',
          targetId: cleanId,
          summary: `Académie mise à jour : ${payload.name}`.slice(0, 240),
          createdAt: serverTimestamp(),
        });
        await batch.commit();
        await loadCatalogOverrides(true);
      } catch (error) {
        setSyncError('Échec de sauvegarde de l’académie.');
        handleFirestoreError(error, OperationType.WRITE, `academies/${cleanId}`);
      }
    },
    [isAdmin, loadCatalogOverrides, user]
  );

  const saveMiniSiteOverride = useCallback(
    async (
      override: Omit<MiniSiteOverride, 'updatedAt' | 'updatedBy'>,
      note = 'Modification depuis le Studio Admin'
    ) => {
      if (!user || !isAdmin) {
        setSyncError('Connexion administrateur requise pour enregistrer les modifications.');
        return;
      }
      const cleanId = slugifyId(override.id);
      const cleanSlug = slugifyId(override.slug || cleanId);
      const nextVersion = Math.max(1, Math.round(override.version || 1));
      const payload = {
        id: cleanId,
        slug: cleanSlug,
        academyId: slugifyId(override.academyId),
        title: override.title.trim().slice(0, 120),
        tagline: override.tagline.trim().slice(0, 200),
        description: (override.description || override.tagline).trim().slice(0, 1000),
        level: override.level,
        durationHours: Math.max(1, Math.min(400, Number(override.durationHours) || 12)),
        status: override.status,
        bg: override.bg,
        surface: override.surface,
        ink: override.ink,
        accent: override.accent,
        secondary: override.secondary,
        displayFont: (override.displayFont || "'Sora', sans-serif").slice(0, 80),
        bodyFont: (override.bodyFont || "'DM Sans', sans-serif").slice(0, 80),
        heroLayout: override.heroLayout || 'split-visual',
        motionStyle: override.motionStyle || 'calm-rise',
        pattern: override.pattern || 'grid',
        radius: override.radius || 'editorial',
        dark: Boolean(override.dark),
        version: nextVersion,
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      };
      const revId = `v${nextVersion}-${Date.now().toString(36)}`;
      const logId = `log-${Date.now().toString(36)}`;
      try {
        await setDoc(doc(db, 'minisites', cleanId), payload);
        await setDoc(doc(db, 'minisites', cleanId, 'revisions', revId), {
          siteId: cleanId,
          version: nextVersion,
          snapshot: {
            id: payload.id,
            slug: payload.slug,
            academyId: payload.academyId,
            title: payload.title,
            tagline: payload.tagline,
            description: payload.description,
            level: payload.level,
            durationHours: payload.durationHours,
            status: payload.status,
            bg: payload.bg,
            surface: payload.surface,
            ink: payload.ink,
            accent: payload.accent,
            secondary: payload.secondary,
            displayFont: payload.displayFont,
            bodyFont: payload.bodyFont,
            heroLayout: payload.heroLayout,
            motionStyle: payload.motionStyle,
            pattern: payload.pattern,
            radius: payload.radius,
            dark: payload.dark,
            version: payload.version,
          },
          note: note.slice(0, 200),
          createdAt: serverTimestamp(),
          createdBy: user.uid,
        });
        await setDoc(doc(db, 'auditLogs', logId), {
          actorId: user.uid,
          action: 'save_minisite',
          targetType: 'minisite',
          targetId: cleanId,
          summary: `${payload.title} (v${nextVersion} · ${payload.status})`.slice(0, 240),
          createdAt: serverTimestamp(),
        });
        await loadCatalogOverrides(true);
      } catch (error) {
        setSyncError('Échec de sauvegarde de la formation.');
        handleFirestoreError(error, OperationType.WRITE, `minisites/${cleanId}`);
      }
    },
    [isAdmin, loadCatalogOverrides, user]
  );

  const fetchSiteRevisions = useCallback(
    async (siteId: string): Promise<MiniSiteRevision[]> => {
      if (!isAdmin) return [];
      try {
        const snap = await getDocs(
          query(
            collection(db, 'minisites', siteId, 'revisions'),
            orderBy('version', 'desc'),
            limit(20)
          )
        );
        return snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            siteId: data.siteId as string,
            version: data.version as number,
            snapshot: data.snapshot as Record<string, unknown>,
            note: data.note as string | undefined,
            createdBy: data.createdBy as string,
            createdAt:
              typeof data.createdAt?.toDate === 'function'
                ? data.createdAt.toDate().toISOString()
                : undefined,
          };
        });
      } catch (error) {
        console.error('Fetch revisions error:', error);
        return [];
      }
    },
    [isAdmin]
  );

  const restoreRevision = useCallback(
    async (siteId: string, revision: MiniSiteRevision) => {
      const s = revision.snapshot as Partial<MiniSiteOverride>;
      await saveMiniSiteOverride(
        {
          id: siteId,
          slug: String(s.slug || siteId),
          academyId: String(s.academyId || 'ai'),
          title: String(s.title || siteId),
          tagline: String(s.tagline || ''),
          description: String(s.description || ''),
          level: (s.level as MiniSiteOverride['level']) || 'Débutant',
          durationHours: Number(s.durationHours) || 12,
          status: (s.status as MiniSiteOverride['status']) || 'published',
          bg: String(s.bg || '#0B1224'),
          surface: String(s.surface || '#131F3A'),
          ink: String(s.ink || '#EEF4FF'),
          accent: String(s.accent || '#38BDF8'),
          secondary: String(s.secondary || '#818CF8'),
          displayFont: String(s.displayFont || "'Sora', sans-serif"),
          bodyFont: String(s.bodyFont || "'DM Sans', sans-serif"),
          heroLayout: (s.heroLayout as MiniSiteOverride['heroLayout']) || 'split-visual',
          motionStyle: (s.motionStyle as MiniSiteOverride['motionStyle']) || 'calm-rise',
          pattern: (s.pattern as MiniSiteOverride['pattern']) || 'grid',
          radius: (s.radius as MiniSiteOverride['radius']) || 'editorial',
          dark: Boolean(s.dark),
          version: (Number(s.version) || 1) + 1,
        },
        `Restauration de la v${revision.version}`
      );
    },
    [saveMiniSiteOverride]
  );

  const loadAuditLogs = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const snap = await getDocs(
        query(collection(db, 'auditLogs'), orderBy('createdAt', 'desc'), limit(25))
      );
      setAuditLogs(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            actorId: data.actorId as string,
            action: data.action as string,
            targetType: data.targetType as AuditLogRecord['targetType'],
            targetId: data.targetId as string,
            summary: data.summary as string,
            createdAt:
              typeof data.createdAt?.toDate === 'function'
                ? data.createdAt.toDate().toISOString()
                : undefined,
          };
        })
      );
    } catch (error) {
      console.error('Audit logs error:', error);
    }
  }, [isAdmin]);

  const value: EcosystemContextValue = {
    authReady,
    user,
    isAdmin,
    academies,
    miniSites,
    academyMap,
    miniSiteBySlug,
    progressBySite,
    bookmarks,
    goals,
    certificates,
    auditLogs,
    loadingOverrides,
    syncError,
    signInGoogle,
    signOutUser,
    saveSiteProgress,
    toggleBookmark,
    addGoal,
    toggleGoal,
    deleteGoal,
    issueCertificate,
    saveAcademyOverride,
    saveMiniSiteOverride,
    fetchSiteRevisions,
    restoreRevision,
    loadAuditLogs,
    clearSyncError: () => setSyncError(null),
  };

  return (
    <EcosystemContext.Provider value={value}>
      {children}
    </EcosystemContext.Provider>
  );
};

export function useEcosystem(): EcosystemContextValue {
  const ctx = useContext(EcosystemContext);
  if (!ctx) throw new Error('useEcosystem must be used inside EcosystemProvider');
  return ctx;
}
