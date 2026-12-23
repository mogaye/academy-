export interface NavLinkItem {
  id: string;
  key: 'home' | 'vision' | 'academies' | 'discover' | 'about';
}

export interface SectionTheme {
  id: string;
  bg: string;
  ink: string;
  dark?: boolean;
}

export interface DisciplineUniverseMeta {
  id: string;
  bg: string;
  ink: string;
  accent: string;
  navLabel: string;
}

export interface AcademyFamilyMeta {
  id: string;
  code: string;
  bg: string;
  ink: string;
  accent: string;
}

export interface SkillTrackMeta {
  id: string;
  direction: 1 | -1;
}

export interface MiniSiteConceptMeta {
  id: 'excel-lab' | 'uiux-field' | 'ai-workshop' | 'brand-launch';
  bg: string;
  ink: string;
  accent: string;
}

/**
 * Exact 6-color botanical olive & sand palette from uploaded reference.
 */
export const PALETTE = {
  deepPine: '#28332B',
  mossOlive: '#53634C',
  sageHerb: '#879477',
  lichenSand: '#B8B99A',
  warmLinen: '#E1D8BC',
  softParchment: '#F7F1E5',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'identity', key: 'home' },
  { id: 'vision', key: 'vision' },
  { id: 'academies', key: 'academies' },
  { id: 'discover', key: 'discover' },
  { id: 'future', key: 'about' },
];

export const SECTION_THEMES: SectionTheme[] = [
  { id: 'identity', bg: PALETTE.lichenSand, ink: PALETTE.deepPine },
  { id: 'vision', bg: PALETTE.softParchment, ink: PALETTE.deepPine },
  { id: 'world', bg: PALETTE.warmLinen, ink: PALETTE.deepPine },
  { id: 'concept', bg: PALETTE.softParchment, ink: PALETTE.deepPine },
  { id: 'experience', bg: PALETTE.mossOlive, ink: PALETTE.softParchment, dark: true },
  { id: 'skills', bg: PALETTE.warmLinen, ink: PALETTE.deepPine },
  { id: 'freedom', bg: PALETTE.lichenSand, ink: PALETTE.deepPine },
  { id: 'people', bg: PALETTE.softParchment, ink: PALETTE.deepPine },
  { id: 'academies', bg: PALETTE.warmLinen, ink: PALETTE.deepPine },
  { id: 'discover', bg: PALETTE.softParchment, ink: PALETTE.deepPine },
  { id: 'future', bg: PALETTE.deepPine, ink: PALETTE.softParchment, dark: true },
  { id: 'beginning', bg: PALETTE.mossOlive, ink: PALETTE.softParchment, dark: true },
];

export const DISCIPLINE_UNIVERSE_META: DisciplineUniverseMeta[] = [
  {
    id: 'technology',
    bg: PALETTE.deepPine,
    ink: PALETTE.softParchment,
    accent: PALETTE.lichenSand,
    navLabel: 'tech.elevate',
  },
  {
    id: 'business',
    bg: PALETTE.softParchment,
    ink: PALETTE.deepPine,
    accent: PALETTE.sageHerb,
    navLabel: 'business.elevate',
  },
  {
    id: 'design',
    bg: PALETTE.mossOlive,
    ink: PALETTE.softParchment,
    accent: PALETTE.warmLinen,
    navLabel: 'design.elevate',
  },
  {
    id: 'ai',
    bg: PALETTE.lichenSand,
    ink: PALETTE.deepPine,
    accent: PALETTE.deepPine,
    navLabel: 'ai.elevate',
  },
  {
    id: 'communication',
    bg: PALETTE.warmLinen,
    ink: PALETTE.deepPine,
    accent: PALETTE.mossOlive,
    navLabel: 'comm.elevate',
  },
  {
    id: 'creation',
    bg: PALETTE.deepPine,
    ink: PALETTE.warmLinen,
    accent: PALETTE.softParchment,
    navLabel: 'create.elevate',
  },
];

export const EXPERIENCE_FEATURE_IDS = ['identity', 'lessons', 'practice'] as const;
export type ExperienceFeatureId = (typeof EXPERIENCE_FEATURE_IDS)[number];

export const SKILL_TRACK_META: SkillTrackMeta[] = [
  { id: 'digital', direction: 1 },
  { id: 'creative', direction: -1 },
  { id: 'business', direction: 1 },
  { id: 'technical', direction: -1 },
  { id: 'professional', direction: 1 },
];

export const AMBITION_PROFILE_IDS = [
  'students',
  'entrepreneurs',
  'professionals',
  'creators',
  'transition',
  'autodidacts',
] as const;

export const ACADEMY_FAMILY_META: AcademyFamilyMeta[] = [
  {
    id: 'tech',
    code: '01',
    bg: PALETTE.deepPine,
    ink: PALETTE.softParchment,
    accent: PALETTE.lichenSand,
  },
  {
    id: 'business',
    code: '02',
    bg: PALETTE.softParchment,
    ink: PALETTE.deepPine,
    accent: PALETTE.sageHerb,
  },
  {
    id: 'design',
    code: '03',
    bg: PALETTE.mossOlive,
    ink: PALETTE.softParchment,
    accent: PALETTE.warmLinen,
  },
  {
    id: 'digital',
    code: '04',
    bg: PALETTE.lichenSand,
    ink: PALETTE.deepPine,
    accent: PALETTE.deepPine,
  },
  {
    id: 'office',
    code: '05',
    bg: PALETTE.deepPine,
    ink: PALETTE.warmLinen,
    accent: PALETTE.softParchment,
  },
  {
    id: 'creative',
    code: '06',
    bg: PALETTE.sageHerb,
    ink: PALETTE.deepPine,
    accent: PALETTE.softParchment,
  },
];

export const MINI_SITE_CONCEPT_META: MiniSiteConceptMeta[] = [
  {
    id: 'excel-lab',
    bg: PALETTE.lichenSand,
    ink: PALETTE.deepPine,
    accent: PALETTE.mossOlive,
  },
  {
    id: 'uiux-field',
    bg: PALETTE.mossOlive,
    ink: PALETTE.softParchment,
    accent: PALETTE.warmLinen,
  },
  {
    id: 'ai-workshop',
    bg: PALETTE.deepPine,
    ink: PALETTE.softParchment,
    accent: PALETTE.lichenSand,
  },
  {
    id: 'brand-launch',
    bg: PALETTE.warmLinen,
    ink: PALETTE.deepPine,
    accent: PALETTE.deepPine,
  },
];

export type WorldChapterTransition =
  | 'mask-rise'
  | 'slide-left'
  | 'scale-curtain'
  | 'slide-right'
  | 'tilt-settle'
  | 'wipe-split';

export interface WorldChapterTheme {
  id: string;
  bg: string;
  ink: string;
  accent: string;
  dark: boolean;
  transition: WorldChapterTransition;
}

export const WORLD_CHAPTER_THEMES: WorldChapterTheme[] = [
  { id: 'know', bg: PALETTE.warmLinen, ink: PALETTE.deepPine, accent: PALETTE.mossOlive, dark: false, transition: 'mask-rise' },
  { id: 'wait', bg: PALETTE.deepPine, ink: PALETTE.softParchment, accent: PALETTE.lichenSand, dark: true, transition: 'slide-left' },
  { id: 'evolve', bg: PALETTE.softParchment, ink: PALETTE.deepPine, accent: PALETTE.sageHerb, dark: false, transition: 'scale-curtain' },
  { id: 'horizons', bg: PALETTE.mossOlive, ink: PALETTE.softParchment, accent: PALETTE.warmLinen, dark: true, transition: 'slide-right' },
  { id: 'other-way', bg: PALETTE.lichenSand, ink: PALETTE.deepPine, accent: PALETTE.deepPine, dark: false, transition: 'tilt-settle' },
  { id: 'rhythm', bg: PALETTE.softParchment, ink: PALETTE.deepPine, accent: PALETTE.mossOlive, dark: false, transition: 'wipe-split' },
  { id: 'action', bg: PALETTE.deepPine, ink: PALETTE.warmLinen, accent: PALETTE.sageHerb, dark: true, transition: 'mask-rise' },
  { id: 'six-worlds', bg: PALETTE.warmLinen, ink: PALETTE.deepPine, accent: PALETTE.mossOlive, dark: false, transition: 'slide-left' },
  { id: 'borders', bg: PALETTE.mossOlive, ink: PALETTE.softParchment, accent: PALETTE.lichenSand, dark: true, transition: 'scale-curtain' },
  { id: 'curiosity', bg: PALETTE.lichenSand, ink: PALETTE.deepPine, accent: PALETTE.deepPine, dark: false, transition: 'slide-right' },
  { id: 'future-now', bg: PALETTE.deepPine, ink: PALETTE.softParchment, accent: PALETTE.warmLinen, dark: true, transition: 'tilt-settle' },
  { id: 'next-step', bg: PALETTE.softParchment, ink: PALETTE.deepPine, accent: PALETTE.sageHerb, dark: false, transition: 'wipe-split' },
];

