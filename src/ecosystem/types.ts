export type RadiusStyle = 'sharp' | 'editorial' | 'soft';

export type HeroLayout =
  | 'split-visual'
  | 'centered-editorial'
  | 'terminal-frame'
  | 'poster-bold'
  | 'lab-canvas';

export type MotionStyle =
  | 'calm-rise'
  | 'precision-slide'
  | 'curtain-scale'
  | 'crisp-snap';

export type PatternStyle = 'grid' | 'dots' | 'lines' | 'radial' | 'none';

export type MiniSiteStatus = 'published' | 'draft' | 'archived';

export type CourseLevel = 'Débutant' | 'Intermédiaire' | 'Avancé';

export type LabKind =
  | 'ai-prompt'
  | 'code-sandbox'
  | 'cyber-audit'
  | 'marketing-funnel'
  | 'business-model'
  | 'ecommerce-margin'
  | 'finance-compound'
  | 'trading-terminal'
  | 'design-palette'
  | 'data-explorer'
  | 'human-reflection'
  | 'language-flashcards'
  | 'tech-blueprint'
  | 'health-protocol'
  | 'project-kanban';

export type PageKind =
  | 'overview'
  | 'curriculum'
  | 'classroom'
  | 'exercises'
  | 'quiz'
  | 'lab'
  | 'project'
  | 'resources'
  | 'glossary'
  | 'faq'
  | 'progress'
  | 'certificate';

export interface ThemeTokens {
  bg: string;
  surface: string;
  ink: string;
  accent: string;
  secondary: string;
  displayFont: string;
  bodyFont: string;
  radius: RadiusStyle;
  dark: boolean;
  heroLayout: HeroLayout;
  motionStyle: MotionStyle;
  pattern: PatternStyle;
}

export interface MiniSiteNavItem {
  page: PageKind;
  label: string;
}

export interface AcademyConfig {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  universeLabel: string;
  labKind: LabKind;
  skills: string[];
  tracks: { title: string; focus: string; siteCountLabel: string }[];
  featuredProject: string;
  resources: { title: string; format: string; description: string }[];
  defaultNavItems: MiniSiteNavItem[];
  theme: ThemeTokens;
  archived?: boolean;
  version?: number;
}

export interface MiniSiteSeed {
  id: string;
  slug: string;
  academyId: string;
  title: string;
  tagline: string;
  description: string;
  level: CourseLevel;
  durationHours: number;
  popularity: number;
  isNew?: boolean;
  isRecommended?: boolean;
  logoGlyph: string;
  keywords: string[];
  themeDelta?: Partial<ThemeTokens>;
  navOverride?: MiniSiteNavItem[];
  enabledPages?: PageKind[];
}

export interface LessonItem {
  id: string;
  title: string;
  durationMin: number;
  format: 'text' | 'infographic' | 'code' | 'demo' | 'case-study';
  summary: string;
  content: string[];
  keyTakeaway: string;
  snippet?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  objective: string;
  lessons: LessonItem[];
}

export interface ExerciseItem {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  expectedKeywords: string[];
  solution: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ProjectSpec {
  title: string;
  brief: string;
  deliverable: string;
  steps: { id: string; label: string; detail: string }[];
}

export interface ResourceItem {
  id: string;
  title: string;
  type: 'Guide' | 'Modèle' | 'Référence' | 'Outil' | 'Étude';
  description: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface MiniSiteConfig extends MiniSiteSeed {
  theme: ThemeTokens;
  navItems: MiniSiteNavItem[];
  enabledPages: PageKind[];
  labKind: LabKind;
  status: MiniSiteStatus;
  version: number;
  isCustom?: boolean;
}

export interface MiniSiteOverride {
  id: string;
  slug: string;
  academyId: string;
  title: string;
  tagline: string;
  description?: string;
  level: CourseLevel;
  durationHours: number;
  status: MiniSiteStatus;
  bg: string;
  surface: string;
  ink: string;
  accent: string;
  secondary: string;
  displayFont?: string;
  bodyFont?: string;
  heroLayout?: HeroLayout;
  motionStyle?: MotionStyle;
  pattern?: PatternStyle;
  radius?: RadiusStyle;
  dark?: boolean;
  version: number;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface AcademyOverride {
  id: string;
  name: string;
  shortName?: string;
  tagline: string;
  description?: string;
  universeLabel?: string;
  bg: string;
  surface: string;
  ink: string;
  accent: string;
  secondary: string;
  displayFont?: string;
  bodyFont?: string;
  radius?: RadiusStyle;
  dark?: boolean;
  archived: boolean;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface MiniSiteRevision {
  id: string;
  siteId: string;
  version: number;
  snapshot: Record<string, unknown>;
  note?: string;
  createdAt?: string;
  createdBy: string;
}

export interface LearnerProgress {
  ownerId: string;
  siteId: string;
  academyId: string;
  completedLessons: string[];
  completedExercises: string[];
  completedProjectSteps: string[];
  quizScore?: number;
  quizPassed?: boolean;
  notes?: string;
  lastLessonId?: string;
  percent: number;
  updatedAt?: string;
}

export interface BookmarkRecord {
  id: string;
  ownerId: string;
  siteId: string;
  title: string;
  kind: 'site' | 'resource';
  createdAt?: string;
}

export interface GoalRecord {
  id: string;
  ownerId: string;
  label: string;
  targetDate?: string;
  done: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CertificateRecord {
  id: string;
  ownerId: string;
  siteId: string;
  siteTitle: string;
  academyName: string;
  holderName: string;
  score: number;
  issuedAt?: string;
}

export interface AuditLogRecord {
  id: string;
  actorId: string;
  action: string;
  targetType: 'academy' | 'minisite' | 'revision';
  targetId: string;
  summary: string;
  createdAt?: string;
}

export type ExploreRoute =
  | { view: 'portal' }
  | { view: 'academies' }
  | { view: 'catalog' }
  | { view: 'academy'; academyId: string }
  | { view: 'site'; slug: string; page?: PageKind }
  | { view: 'learner' }
  | { view: 'admin' };
