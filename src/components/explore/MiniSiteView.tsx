import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import {
  ALL_PAGE_LABELS,
  buildMiniSiteCurriculum,
  computeProgressPercent,
} from '../../ecosystem/pedagogy';
import { getMotionClass, getPatternStyle, getRadiusValue, themeVars } from '../../ecosystem/styles';
import { useEcosystem } from '../../ecosystem/store';
import type { AcademyConfig, MiniSiteConfig, PageKind } from '../../ecosystem/types';
import { InteractiveLab } from './InteractiveLabs';

interface MiniSiteViewProps {
  site: MiniSiteConfig;
  academy: AcademyConfig;
  initialPage?: PageKind;
  onBackToAcademy: () => void;
  onBackToPortal: () => void;
}

/**
 * Level 3 & 4 — Autonomous Mini-Site with its own palette, typography, logo
 * glyph, independent navigation, hero composition, motion style, and reusable
 * pedagogical engine (courses, classroom, exercises, quiz, lab, project,
 * resources, glossary, FAQ, progress, notes, certificate).
 */
export const MiniSiteView: React.FC<MiniSiteViewProps> = ({
  site,
  academy,
  initialPage,
  onBackToAcademy,
  onBackToPortal,
}) => {
  const {
    user,
    progressBySite,
    bookmarks,
    certificates,
    saveSiteProgress,
    toggleBookmark,
    issueCertificate,
    signInGoogle,
  } = useEcosystem();

  const [activePage, setActivePage] = useState<PageKind>(
    initialPage ?? site.navItems[0]?.page ?? 'overview'
  );
  const curriculum = useMemo(
    () => buildMiniSiteCurriculum(site, academy),
    [academy, site]
  );

  const [activeLessonId, setActiveLessonId] = useState<string>(
    curriculum.modules[0]?.lessons[0]?.id ?? ''
  );
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [quizChoices, setQuizChoices] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const progress = progressBySite[site.id];
  const completedLessons = progress?.completedLessons ?? [];
  const completedExercises = progress?.completedExercises ?? [];
  const completedProjectSteps = progress?.completedProjectSteps ?? [];
  const quizPassed = Boolean(progress?.quizPassed);
  const [notesDraft, setNotesDraft] = useState(progress?.notes ?? '');
  const [notesSaved, setNotesSaved] = useState(false);

  const isBookmarked = bookmarks.some((b) => b.siteId === site.id && b.kind === 'site');
  const existingCert = certificates.find((c) => c.siteId === site.id);

  const { theme } = site;
  const radius = getRadiusValue(theme.radius);
  const motionClass = getMotionClass(theme.motionStyle);

  const allLessons = useMemo(
    () => curriculum.modules.flatMap((m) => m.lessons),
    [curriculum.modules]
  );
  const currentLesson =
    allLessons.find((l) => l.id === activeLessonId) ?? allLessons[0];

  const updateProgress = async (patch: {
    completedLessons?: string[];
    completedExercises?: string[];
    completedProjectSteps?: string[];
    quizScore?: number;
    quizPassed?: boolean;
    notes?: string;
    lastLessonId?: string;
  }) => {
    const cl = patch.completedLessons ?? completedLessons;
    const ce = patch.completedExercises ?? completedExercises;
    const cp = patch.completedProjectSteps ?? completedProjectSteps;
    const qp = patch.quizPassed ?? quizPassed;
    const percent = computeProgressPercent({
      completedLessons: cl.length,
      totalLessons: curriculum.totalLessons,
      completedExercises: ce.length,
      totalExercises: curriculum.exercises.length,
      completedProjectSteps: cp.length,
      totalProjectSteps: curriculum.project.steps.length,
      quizPassed: qp,
    });
    await saveSiteProgress(site, { ...patch, percent });
  };

  const toggleLessonDone = (lessonId: string) => {
    const next = completedLessons.includes(lessonId)
      ? completedLessons.filter((id) => id !== lessonId)
      : [...completedLessons, lessonId];
    void updateProgress({ completedLessons: next, lastLessonId: lessonId });
  };

  const toggleExerciseDone = (exId: string) => {
    const next = completedExercises.includes(exId)
      ? completedExercises.filter((id) => id !== exId)
      : [...completedExercises, exId];
    void updateProgress({ completedExercises: next });
  };

  const toggleProjectStep = (stepId: string) => {
    const next = completedProjectSteps.includes(stepId)
      ? completedProjectSteps.filter((id) => id !== stepId)
      : [...completedProjectSteps, stepId];
    void updateProgress({ completedProjectSteps: next });
  };

  const handleSubmitQuiz = async () => {
    setQuizSubmitted(true);
    const correct = curriculum.quiz.filter(
      (q) => quizChoices[q.id] === q.correctIndex
    ).length;
    const score = Math.round((correct / curriculum.quiz.length) * 100);
    const passed = score >= 60;
    await updateProgress({ quizScore: score, quizPassed: passed });
    if (passed) {
      await issueCertificate(site, score);
    }
  };

  const handleSaveNotes = async () => {
    await updateProgress({ notes: notesDraft });
    setNotesSaved(true);
    window.setTimeout(() => setNotesSaved(false), 1800);
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: theme.surface,
    borderColor: `${theme.ink}20`,
    borderRadius: radius,
  };

  const navPages = site.navItems;
  const secondaryPages: PageKind[] = (
    ['overview', 'curriculum', 'classroom', 'exercises', 'quiz', 'lab', 'project', 'resources', 'glossary', 'faq', 'progress', 'certificate'] as PageKind[]
  ).filter((p) => !navPages.some((n) => n.page === p));

  const pct = progress?.percent ?? 0;

  return (
    <div
      className="min-h-screen w-full transition-colors duration-300"
      style={{
        ...themeVars(theme),
        ...getPatternStyle(theme.pattern, theme.ink, theme.accent),
      }}
    >
      {/* Independent Mini-Site Header (clean 3-zone contract) */}
      <header
        className="sticky top-0 z-40 w-full border-b backdrop-blur-md"
        style={{ backgroundColor: `${theme.bg}EC`, borderColor: `${theme.ink}1C` }}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10 lg:px-14">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackToAcademy}
              title={`Retour à ${academy.name}`}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border opacity-75 transition-opacity hover:opacity-100"
              style={{ borderColor: `${theme.ink}28`, borderRadius: radius }}
              aria-label={`Retour à ${academy.name}`}
            >
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
            </button>
            <button
              type="button"
              onClick={() => setActivePage('overview')}
              className="flex min-w-0 cursor-pointer items-center gap-2.5 text-start"
            >
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center font-mono text-[12px] font-bold"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.dark ? '#0B0F14' : '#FFFFFF',
                  borderRadius: radius,
                }}
              >
                {site.logoGlyph}
              </span>
              <span
                className="truncate text-[15px] font-bold tracking-[-0.015em]"
                style={{ fontFamily: theme.displayFont }}
              >
                {site.title}
              </span>
            </button>
          </div>

          <nav
            aria-label={`Navigation ${site.title}`}
            className="hidden items-center gap-5 lg:flex"
          >
            {navPages.slice(0, 5).map((item) => {
              const active = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => setActivePage(item.page)}
                  className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1 text-[13px] transition-opacity ${
                    active ? 'font-bold opacity-100' : 'opacity-72 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute bottom-0 start-0 h-[2px] w-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => void toggleBookmark(site, site.title, 'site')}
            className="inline-flex h-[36px] shrink-0 cursor-pointer items-center gap-1.5 border px-3.5 text-[12px] font-semibold whitespace-nowrap transition-colors"
            style={{
              borderColor: isBookmarked ? theme.accent : `${theme.ink}2C`,
              backgroundColor: isBookmarked ? theme.accent : 'transparent',
              color: isBookmarked ? (theme.dark ? '#0B0F14' : '#FFFFFF') : theme.ink,
              borderRadius: radius,
            }}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isBookmarked ? 'Enregistré' : 'Sauvegarder'}</span>
          </button>
        </div>

        {/* Progress hairline tied directly to this mini-site */}
        <div className="h-[2px] w-full" style={{ backgroundColor: `${theme.ink}10` }}>
          <div
            className="h-full transition-all duration-500"
            style={{ width: `${pct}%`, backgroundColor: theme.accent }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1440px] px-5 py-10 md:px-10 md:py-14 lg:px-14">
        {/* Compact secondary navigation bar for mobile & extra pedagogical pages */}
        <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b pb-4 text-[13px]" style={{ borderColor: `${theme.ink}18` }}>
          <button
            type="button"
            onClick={onBackToPortal}
            className="cursor-pointer opacity-65 hover:opacity-100"
          >
            Portail
          </button>
          <span className="opacity-30">/</span>
          <button
            type="button"
            onClick={onBackToAcademy}
            className="cursor-pointer opacity-65 hover:opacity-100"
          >
            {academy.name}
          </button>
          <span className="opacity-30">·</span>
          <span className="font-mono tabular-nums" style={{ color: theme.accent }}>
            {pct}% complété
          </span>

          <div className="ms-auto flex flex-wrap items-center gap-2">
            {[...navPages, ...secondaryPages.slice(0, 3).map((p) => ({ page: p, label: ALL_PAGE_LABELS[p] }))]
              .filter((v, i, arr) => arr.findIndex((x) => x.page === v.page) === i)
              .map((item) => {
                const inTopNav = navPages.slice(0, 5).some((n) => n.page === item.page);
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => setActivePage(item.page)}
                    className={`cursor-pointer whitespace-nowrap px-2.5 py-1 text-[12px] font-medium transition-colors ${
                      inTopNav ? 'lg:hidden' : ''
                    }`}
                    style={{
                      backgroundColor: activePage === item.page ? `${theme.accent}22` : 'transparent',
                      color: activePage === item.page ? theme.accent : theme.ink,
                      borderRadius: radius,
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
          </div>
        </div>

        {/* ===== OVERVIEW ===== */}
        {activePage === 'overview' && (
          <div key="overview" className={motionClass}>
            <div
              className={`grid grid-cols-1 gap-10 pb-14 ${
                theme.heroLayout === 'centered-editorial'
                  ? 'mx-auto max-w-[820px] text-center'
                  : 'lg:grid-cols-12 lg:items-center'
              }`}
            >
              <div className={theme.heroLayout === 'centered-editorial' ? '' : 'lg:col-span-7'}>
                <p className="text-[12px] font-semibold opacity-70">
                  {academy.name} · {site.level} · {site.durationHours}h
                </p>
                <h1
                  className={`mt-4 font-bold leading-[1.06] tracking-[-0.03em] ${
                    theme.heroLayout === 'poster-bold'
                      ? 'text-[clamp(2.8rem,6.5vw,5.4rem)]'
                      : 'text-[clamp(2.2rem,4.8vw,4rem)]'
                  }`}
                  style={{ fontFamily: theme.displayFont, textWrap: 'balance' }}
                >
                  {site.title}
                </h1>
                <p className="mt-5 text-[18px] leading-[1.6] opacity-84">
                  {site.description}
                </p>
                <div
                  className={`mt-8 flex flex-wrap gap-3 ${
                    theme.heroLayout === 'centered-editorial' ? 'justify-center' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActivePage('classroom')}
                    className="cursor-pointer px-6 py-3 text-[13px] font-semibold transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.dark ? '#0B0F14' : '#FFFFFF',
                      borderRadius: radius,
                    }}
                  >
                    Ouvrir la salle de cours
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePage('lab')}
                    className="cursor-pointer border px-6 py-3 text-[13px] font-semibold transition-opacity hover:opacity-80"
                    style={{ borderColor: `${theme.ink}30`, borderRadius: radius }}
                  >
                    Lancer le laboratoire
                  </button>
                </div>
              </div>

              {theme.heroLayout !== 'centered-editorial' && (
                <div className="border p-7 lg:col-span-5" style={cardStyle}>
                  <p className="text-[12px] font-semibold opacity-70">Contenu de cette formation</p>
                  <div className="mt-5 space-y-3 text-[14px]">
                    <div className="flex justify-between border-b pb-2.5" style={{ borderColor: `${theme.ink}14` }}>
                      <span>Modules structurés</span>
                      <strong className="font-mono tabular-nums">{curriculum.modules.length}</strong>
                    </div>
                    <div className="flex justify-between border-b pb-2.5" style={{ borderColor: `${theme.ink}14` }}>
                      <span>Leçons multi-formats</span>
                      <strong className="font-mono tabular-nums">{curriculum.totalLessons}</strong>
                    </div>
                    <div className="flex justify-between border-b pb-2.5" style={{ borderColor: `${theme.ink}14` }}>
                      <span>Exercices pratiques</span>
                      <strong className="font-mono tabular-nums">{curriculum.exercises.length}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Quiz & certification</span>
                      <strong className="font-mono tabular-nums">{quizPassed ? 'Validé' : 'Inclus'}</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 border-t pt-12 md:grid-cols-3" style={{ borderColor: `${theme.ink}18` }}>
              {curriculum.modules.map((mod, idx) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActiveLessonId(mod.lessons[0]?.id ?? '');
                    setActivePage('classroom');
                  }}
                  className="cursor-pointer border p-6 text-start transition-transform hover:-translate-y-0.5"
                  style={cardStyle}
                >
                  <span className="font-mono text-[12px] opacity-60">Module {idx + 1}</span>
                  <h3 className="mt-2 text-[18px] font-bold" style={{ fontFamily: theme.displayFont }}>
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-[13px] opacity-78">{mod.objective}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ===== CURRICULUM ===== */}
        {activePage === 'curriculum' && (
          <div key="curriculum" className={`${motionClass} space-y-6`}>
            <h2 className="text-[28px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Programme pédagogique
            </h2>
            {curriculum.modules.map((mod, idx) => (
              <div key={mod.id} className="border p-6" style={cardStyle}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[19px] font-bold" style={{ fontFamily: theme.displayFont }}>
                    {idx + 1}. {mod.title}
                  </h3>
                  <span className="font-mono text-[12px] opacity-65 tabular-nums">
                    {mod.lessons.length} leçons
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] opacity-80">{mod.objective}</p>
                <div className="mt-5 divide-y border-t" style={{ borderColor: `${theme.ink}16` }}>
                  {mod.lessons.map((lesson) => {
                    const done = completedLessons.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => {
                          setActiveLessonId(lesson.id);
                          setActivePage('classroom');
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-start hover:opacity-80"
                        style={{ borderColor: `${theme.ink}12` }}
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0"
                            style={{ color: done ? theme.accent : `${theme.ink}40` }}
                          />
                          <div>
                            <p className="text-[14px] font-semibold">{lesson.title}</p>
                            <p className="text-[12px] opacity-68">{lesson.format} · {lesson.durationMin} min</p>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 opacity-50 rtl:-scale-x-100" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== CLASSROOM ===== */}
        {activePage === 'classroom' && currentLesson && (
          <div key="classroom" className={`${motionClass} grid grid-cols-1 gap-6 lg:grid-cols-12`}>
            <aside className="border p-5 lg:col-span-4 lg:self-start" style={cardStyle}>
              <h3 className="text-[14px] font-bold opacity-80">Leçons du cours</h3>
              <div className="mt-4 space-y-1.5">
                {allLessons.map((lesson) => {
                  const selected = lesson.id === currentLesson.id;
                  const done = completedLessons.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setActiveLessonId(lesson.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-start text-[13px] transition-colors"
                      style={{
                        backgroundColor: selected ? `${theme.accent}22` : 'transparent',
                        color: selected ? theme.accent : theme.ink,
                        borderRadius: radius,
                      }}
                    >
                      <span className="truncate font-medium">{lesson.title}</span>
                      {done && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </aside>

            <article className="border p-7 md:p-9 lg:col-span-8" style={cardStyle}>
              <p className="text-[12px] font-semibold opacity-65">
                {currentLesson.format} · {currentLesson.durationMin} min
              </p>
              <h2 className="mt-2 text-[26px] font-bold leading-[1.2]" style={{ fontFamily: theme.displayFont }}>
                {currentLesson.title}
              </h2>
              <p className="mt-3 text-[16px] opacity-82">{currentLesson.summary}</p>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.72] opacity-90">
                {currentLesson.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {currentLesson.snippet && (
                <pre
                  className="mt-6 overflow-x-auto border p-4 font-mono text-[13px] leading-[1.6]"
                  style={{ backgroundColor: theme.bg, borderColor: `${theme.ink}20`, borderRadius: radius }}
                >
                  {currentLesson.snippet}
                </pre>
              )}

              <div
                className="mt-7 border p-4 text-[14px]"
                style={{ backgroundColor: theme.bg, borderColor: `${theme.accent}45`, borderRadius: radius }}
              >
                <strong style={{ color: theme.accent }}>À retenir : </strong>
                {currentLesson.keyTakeaway}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleLessonDone(currentLesson.id)}
                  className="cursor-pointer px-5 py-2.5 text-[13px] font-semibold"
                  style={{
                    backgroundColor: completedLessons.includes(currentLesson.id)
                      ? 'transparent'
                      : theme.accent,
                    color: completedLessons.includes(currentLesson.id)
                      ? theme.ink
                      : theme.dark
                      ? '#0B0F14'
                      : '#FFFFFF',
                    border: `1px solid ${theme.accent}`,
                    borderRadius: radius,
                  }}
                >
                  {completedLessons.includes(currentLesson.id)
                    ? 'Leçon terminée'
                    : 'Marquer comme terminée'}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage('lab')}
                  className="cursor-pointer border px-5 py-2.5 text-[13px] font-semibold"
                  style={{ borderColor: `${theme.ink}2C`, borderRadius: radius }}
                >
                  Tester dans le laboratoire
                </button>
              </div>
            </article>
          </div>
        )}

        {/* ===== LAB / SIMULATOR ===== */}
        {activePage === 'lab' && (
          <div key="lab" className={`${motionClass} space-y-6`}>
            <div>
              <h2 className="text-[28px] font-bold" style={{ fontFamily: theme.displayFont }}>
                Laboratoire interactif
              </h2>
              <p className="mt-1.5 text-[14px] opacity-78">
                Expérimentation pratique adaptée à la discipline {academy.name}.
              </p>
            </div>
            <InteractiveLab kind={site.labKind} siteTitle={site.title} theme={theme} />
          </div>
        )}

        {/* ===== EXERCISES ===== */}
        {activePage === 'exercises' && (
          <div key="exercises" className={`${motionClass} space-y-6`}>
            <h2 className="text-[28px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Exercices pratiques
            </h2>
            {curriculum.exercises.map((ex) => {
              const done = completedExercises.includes(ex.id);
              const val = exerciseAnswers[ex.id] ?? '';
              return (
                <div key={ex.id} className="border p-6" style={cardStyle}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[18px] font-bold">{ex.title}</h3>
                    <span className="text-[12px] font-semibold" style={{ color: done ? theme.accent : theme.ink, opacity: done ? 1 : 0.6 }}>
                      {done ? 'Validé' : 'À faire'}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] opacity-85">{ex.prompt}</p>
                  <p className="mt-1 text-[12px] opacity-65">Indice : {ex.hint}</p>
                  <textarea
                    rows={3}
                    value={val}
                    onChange={(e) => setExerciseAnswers((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                    placeholder="Rédigez votre réponse ici..."
                    className="mt-4 w-full border bg-transparent p-3 text-[14px]"
                    style={{ borderColor: `${theme.ink}2A`, borderRadius: radius }}
                  />
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => toggleExerciseDone(ex.id)}
                      className="cursor-pointer px-4 py-2 text-[13px] font-semibold"
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.dark ? '#0B0F14' : '#FFFFFF',
                        borderRadius: radius,
                      }}
                    >
                      {done ? 'Retirer la validation' : 'Valider ma réponse'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRevealedSolutions((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))}
                      className="cursor-pointer border px-4 py-2 text-[13px]"
                      style={{ borderColor: `${theme.ink}2C`, borderRadius: radius }}
                    >
                      {revealedSolutions[ex.id] ? 'Masquer le corrigé' : 'Voir le corrigé'}
                    </button>
                  </div>
                  {revealedSolutions[ex.id] && (
                    <p className="mt-4 border-t pt-3 text-[13px] opacity-85" style={{ borderColor: `${theme.ink}18` }}>
                      {ex.solution}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ===== QUIZ ===== */}
        {activePage === 'quiz' && (
          <div key="quiz" className={`${motionClass} space-y-6`}>
            <h2 className="text-[28px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Évaluation & Quiz
            </h2>
            {curriculum.quiz.map((q, qIdx) => {
              const selected = quizChoices[q.id];
              return (
                <div key={q.id} className="border p-6" style={cardStyle}>
                  <p className="text-[15px] font-bold">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="mt-4 space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const active = selected === optIdx;
                      const isCorrect = quizSubmitted && optIdx === q.correctIndex;
                      const isWrong = quizSubmitted && active && optIdx !== q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setQuizChoices((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className="block w-full cursor-pointer border px-4 py-3 text-start text-[14px] transition-colors"
                          style={{
                            borderColor: isCorrect
                              ? '#16A34A'
                              : isWrong
                              ? '#DC2626'
                              : active
                              ? theme.accent
                              : `${theme.ink}22`,
                            backgroundColor: active ? `${theme.accent}1A` : 'transparent',
                            borderRadius: radius,
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="mt-3 text-[13px] opacity-80">{q.explanation}</p>
                  )}
                </div>
              );
            })}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => void handleSubmitQuiz()}
                className="cursor-pointer px-6 py-3 text-[13px] font-semibold"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.dark ? '#0B0F14' : '#FFFFFF',
                  borderRadius: radius,
                }}
              >
                Corriger le quiz
              </button>
              {quizSubmitted && (
                <span className="font-mono text-[14px] font-bold tabular-nums" style={{ color: theme.accent }}>
                  Score : {progress?.quizScore ?? 0}% {progress?.quizPassed ? '· Certificat débloqué' : '· Réessayez pour atteindre 60%'}
                </span>
              )}
            </div>
          </div>
        )}

        {/* ===== PROJECT ===== */}
        {activePage === 'project' && (
          <div key="project" className={`${motionClass} border p-7`} style={cardStyle}>
            <h2 className="text-[26px] font-bold" style={{ fontFamily: theme.displayFont }}>
              {curriculum.project.title}
            </h2>
            <p className="mt-3 max-w-[68ch] text-[15px] opacity-85">{curriculum.project.brief}</p>
            <p className="mt-2 text-[13px] opacity-70">Livrable : {curriculum.project.deliverable}</p>
            <div className="mt-6 space-y-3">
              {curriculum.project.steps.map((st) => {
                const done = completedProjectSteps.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => toggleProjectStep(st.id)}
                    className="flex w-full cursor-pointer items-start gap-3 border p-4 text-start"
                    style={{ borderColor: done ? theme.accent : `${theme.ink}20`, borderRadius: radius }}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: done ? theme.accent : `${theme.ink}40` }}
                    />
                    <div>
                      <p className="text-[14px] font-semibold">{st.label}</p>
                      <p className="mt-0.5 text-[13px] opacity-76">{st.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ===== RESOURCES ===== */}
        {activePage === 'resources' && (
          <div key="resources" className={`${motionClass} space-y-4`}>
            <h2 className="text-[28px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Ressources sélectionnées
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {curriculum.resources.map((res) => (
                <div key={res.id} className="border p-6" style={cardStyle}>
                  <p className="text-[12px] opacity-65">{res.type}</p>
                  <h3 className="mt-1.5 text-[17px] font-bold">{res.title}</h3>
                  <p className="mt-2 text-[14px] opacity-80">{res.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== GLOSSARY ===== */}
        {activePage === 'glossary' && (
          <div key="glossary" className={`${motionClass} border p-6`} style={cardStyle}>
            <h2 className="text-[26px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Glossaire
            </h2>
            <div className="mt-5 divide-y" style={{ borderColor: `${theme.ink}18` }}>
              {curriculum.glossary.map((entry) => (
                <div key={entry.term} className="py-4" style={{ borderColor: `${theme.ink}14` }}>
                  <h3 className="text-[15px] font-bold">{entry.term}</h3>
                  <p className="mt-1 text-[14px] opacity-80">{entry.definition}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== FAQ ===== */}
        {activePage === 'faq' && (
          <div key="faq" className={`${motionClass} space-y-4`}>
            <h2 className="text-[26px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Questions fréquentes
            </h2>
            {curriculum.faq.map((item) => (
              <div key={item.question} className="border p-6" style={cardStyle}>
                <h3 className="text-[16px] font-bold">{item.question}</h3>
                <p className="mt-2 text-[14px] opacity-82">{item.answer}</p>
              </div>
            ))}
          </div>
        )}

        {/* ===== PROGRESS & NOTES ===== */}
        {activePage === 'progress' && (
          <div key="progress" className={`${motionClass} grid grid-cols-1 gap-6 lg:grid-cols-12`}>
            <div className="border p-6 lg:col-span-5" style={cardStyle}>
              <h2 className="text-[22px] font-bold" style={{ fontFamily: theme.displayFont }}>
                Votre progression
              </h2>
              <p className="mt-4 font-mono text-[42px] font-bold tabular-nums" style={{ color: theme.accent }}>
                {pct}%
              </p>
              <div className="mt-5 space-y-2 text-[14px] opacity-85">
                <p>Leçons : {completedLessons.length} / {curriculum.totalLessons}</p>
                <p>Exercices : {completedExercises.length} / {curriculum.exercises.length}</p>
                <p>Étapes projet : {completedProjectSteps.length} / {curriculum.project.steps.length}</p>
                <p>Quiz : {progress?.quizPassed ? `Validé (${progress.quizScore}%)` : 'En attente'}</p>
              </div>
              {!user && (
                <button
                  type="button"
                  onClick={() => void signInGoogle()}
                  className="mt-6 cursor-pointer border px-4 py-2 text-[12px] font-semibold"
                  style={{ borderColor: `${theme.ink}30`, borderRadius: radius }}
                >
                  Connecter Google pour synchroniser
                </button>
              )}
            </div>
            <div className="border p-6 lg:col-span-7" style={cardStyle}>
              <h3 className="text-[18px] font-bold">Journal & notes personnelles</h3>
              <textarea
                rows={7}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Notez vos idées, analyses, stratégies ou synthèses..."
                className="mt-4 w-full border bg-transparent p-3.5 text-[14px] leading-[1.6]"
                style={{ borderColor: `${theme.ink}2A`, borderRadius: radius }}
              />
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleSaveNotes()}
                  className="cursor-pointer px-5 py-2 text-[13px] font-semibold"
                  style={{
                    backgroundColor: theme.accent,
                    color: theme.dark ? '#0B0F14' : '#FFFFFF',
                    borderRadius: radius,
                  }}
                >
                  Enregistrer les notes
                </button>
                {notesSaved && <span className="text-[13px]" style={{ color: theme.accent }}>Sauvegardé</span>}
              </div>
            </div>
          </div>
        )}

        {/* ===== CERTIFICATE ===== */}
        {activePage === 'certificate' && (
          <div key="certificate" className={`${motionClass} border p-8 md:p-12 text-center`} style={cardStyle}>
            <Award className="mx-auto h-10 w-10" style={{ color: theme.accent }} />
            <h2 className="mt-4 text-[28px] font-bold" style={{ fontFamily: theme.displayFont }}>
              {existingCert ? 'Certificat délivré' : 'Certificat de validation'}
            </h2>
            {existingCert ? (
              <div className="mx-auto mt-6 max-w-[520px] border p-8" style={{ backgroundColor: theme.bg, borderColor: theme.accent, borderRadius: radius }}>
                <p className="text-[12px] uppercase tracking-[0.14em] opacity-70">ACADEMY ELEVATE · {existingCert.academyName}</p>
                <p className="mt-4 text-[24px] font-bold" style={{ fontFamily: theme.displayFont }}>
                  {existingCert.holderName}
                </p>
                <p className="mt-2 text-[15px] opacity-85">a validé la formation</p>
                <p className="mt-1 text-[20px] font-bold" style={{ color: theme.accent }}>{existingCert.siteTitle}</p>
                <p className="mt-4 font-mono text-[13px] tabular-nums opacity-75">
                  Score : {existingCert.score}%
                </p>
              </div>
            ) : (
              <p className="mx-auto mt-3 max-w-[50ch] text-[14px] opacity-80">
                Réussissez le quiz d’évaluation avec un score minimal de 60 % pour émettre automatiquement votre certificat {site.title}.
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
