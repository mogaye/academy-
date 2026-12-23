export type NavSectionId =
  | 'design-at-wise'
  | 'foundations'
  | 'components'
  | 'patterns'
  | 'resources';

export interface NavItem {
  id: NavSectionId;
  label: string;
  tagline: string;
  roomBg: string;
  roomInk: string;
  description: string;
}

export interface ColorToken {
  name: string;
  cssVar: string;
  hex: string;
  role: string;
  group: 'brand' | 'accent' | 'neutral' | 'semantic';
  ink: string;
}

export interface TypographyStep {
  token: string;
  family: string;
  size: string;
  weight: number;
  lineHeight: string;
  letterSpacing: string;
  sample: string;
}

export interface SpacingToken {
  name: string;
  value: string;
  px: number;
}

export interface MultilingualWord {
  word: string;
  lang: string;
  fontClass: 'font-inter' | 'font-zen' | 'font-gujarati';
}

export interface LogoColorRoom {
  id: string;
  name: string;
  bg: string;
  fg: string;
}

export interface SearchEntry {
  id: string;
  title: string;
  category: string;
  detail: string;
  value?: string;
  targetSection?: NavSectionId;
  anchor?: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'design-at-wise',
    label: 'Design at Wise',
    tagline: 'Money without borders, designed for clarity',
    roomBg: '#99CDD8',
    roomInk: '#3c463d',
    description:
      'Our design language pairs serene coastal pastel rooms with billboard-compressed display type and quiet, disciplined product UI.',
  },
  {
    id: 'foundations',
    label: 'Foundations',
    tagline: 'Color rooms, typography, and spacing rhythm',
    roomBg: '#ffffff',
    roomInk: '#3c463d',
    description:
      'Every surface uses an intentional token from our palette — zero neutral black, zero drop shadows, and generous 86px card radii.',
  },
  {
    id: 'components',
    label: 'Components',
    tagline: 'Pills, transaction rows, and crisp UI blocks',
    roomBg: '#657166',
    roomInk: '#FDE8D3',
    description:
      'Reusable building blocks anchored by 9999px pill buttons, flat contrast elevation, and Inter ss01 tabular legibility.',
  },
  {
    id: 'patterns',
    label: 'Patterns',
    tagline: 'Rhythm between bold statement and calm pause',
    roomBg: '#DAEBE3',
    roomInk: '#3c463d',
    description:
      'Pages alternate between soft pastel color rooms, crisp white editorial pauses, and clean split-screen media frames.',
  },
  {
    id: 'resources',
    label: 'Resources',
    tagline: 'Core CSS variables, Tailwind theme, and tokens',
    roomBg: '#F3C3B2',
    roomInk: '#3c463d',
    description:
      'Copy-ready design tokens for the Powder Sky, Mist Mint, Cream Peach, Blush Clay, Sage Stone, and Olive Slate system.',
  },
];

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Powder Sky',
    cssVar: '--color-powder-sky',
    hex: '#99CDD8',
    role: 'Hero background, floating debit card surface, primary pastel room',
    group: 'brand',
    ink: '#3c463d',
  },
  {
    name: 'Mist Mint',
    cssVar: '--color-mist-mint',
    hex: '#DAEBE3',
    role: 'Inverse specimen room background and calm transition band',
    group: 'brand',
    ink: '#3c463d',
  },
  {
    name: 'Cream Peach',
    cssVar: '--color-cream-peach',
    hex: '#FDE8D3',
    role: 'Display headline on Olive Slate and closing footer accent strip',
    group: 'accent',
    ink: '#3c463d',
  },
  {
    name: 'Blush Clay',
    cssVar: '--color-blush-clay',
    hex: '#F3C3B2',
    role: 'Warm split panel background for Real Fast showcase band',
    group: 'accent',
    ink: '#3c463d',
  },
  {
    name: 'Sage Stone',
    cssVar: '--color-sage-stone',
    hex: '#CFD6C4',
    role: 'Asymmetric mosaic room background framing crisp white surfaces',
    group: 'brand',
    ink: '#3c463d',
  },
  {
    name: 'Olive Slate',
    cssVar: '--color-olive-slate',
    hex: '#657166',
    role: 'Primary deep color room, gallery canvas, and large display contrast',
    group: 'brand',
    ink: '#FDE8D3',
  },
  {
    name: 'Slate Ink',
    cssVar: '--color-slate-ink',
    hex: '#3c463d',
    role: 'Accessible high-contrast ink for nav links, headlines, and body copy',
    group: 'neutral',
    ink: '#FDE8D3',
  },
  {
    name: 'White',
    cssVar: '--color-white',
    hex: '#ffffff',
    role: 'Editorial pause sections, pure white media pages and photo frames',
    group: 'neutral',
    ink: '#3c463d',
  },
  {
    name: 'Positive',
    cssVar: '--color-positive',
    hex: '#456b56',
    role: 'Success states and positive transaction indicators',
    group: 'semantic',
    ink: '#ffffff',
  },
  {
    name: 'Negative',
    cssVar: '--color-negative',
    hex: '#9c4a3f',
    role: 'Error states and negative transaction indicators',
    group: 'semantic',
    ink: '#ffffff',
  },
  {
    name: 'Coastal Link',
    cssVar: '--color-accent-blue',
    hex: '#467887',
    role: 'Interactive accent links and accessible focus rings',
    group: 'semantic',
    ink: '#ffffff',
  },
  {
    name: 'Warning',
    cssVar: '--color-warning',
    hex: '#8f6339',
    role: 'Warning states and attention-needed labels',
    group: 'semantic',
    ink: '#ffffff',
  },
];

export const TYPOGRAPHY_SCALE: TypographyStep[] = [
  {
    token: 'Display',
    family: 'Inter',
    size: '72px',
    weight: 600,
    lineHeight: '1.00',
    letterSpacing: '-2.16px',
    sample: 'Global clarity',
  },
  {
    token: 'Heading Lg',
    family: 'Inter',
    size: '58px',
    weight: 600,
    lineHeight: '1.03',
    letterSpacing: '-1.39px',
    sample: 'Built for scale',
  },
  {
    token: 'Heading',
    family: 'Inter',
    size: '45px',
    weight: 600,
    lineHeight: '1.17',
    letterSpacing: '-0.50px',
    sample: 'Made for the world',
  },
  {
    token: 'Heading Sm',
    family: 'Inter',
    size: '25px',
    weight: 400,
    lineHeight: '1.25',
    letterSpacing: '-0.18px',
    sample: 'Clear editorial rhythm',
  },
  {
    token: 'Subheading',
    family: 'Inter',
    size: '22px',
    weight: 400,
    lineHeight: '1.25',
    letterSpacing: '-0.12px',
    sample: 'Fast, fair, transparent',
  },
  {
    token: 'Body',
    family: 'Inter',
    size: '18px',
    weight: 400,
    lineHeight: '1.44',
    letterSpacing: '-0.09px',
    sample: 'Inter 400 with OpenType ss01 keeps every screen razor sharp.',
  },
  {
    token: 'Body Sm',
    family: 'Inter',
    size: '16px',
    weight: 400,
    lineHeight: '1.50',
    letterSpacing: '-0.08px',
    sample: 'Navigation links, pills, and compact transaction metadata.',
  },
];

export const SPACING_TOKENS: SpacingToken[] = [
  { name: 'space-4', value: '4px', px: 4 },
  { name: 'space-10', value: '10px', px: 10 },
  { name: 'space-14', value: '14px', px: 14 },
  { name: 'space-20', value: '20px', px: 20 },
  { name: 'space-24', value: '24px', px: 24 },
  { name: 'space-35', value: '35px', px: 35 },
  { name: 'space-43', value: '43px', px: 43 },
  { name: 'space-63', value: '63px', px: 63 },
  { name: 'space-101', value: '101px', px: 101 },
];

export const MULTILINGUAL_WORDS: MultilingualWord[] = [
  { word: '世界', lang: 'ja', fontClass: 'font-zen' },
  { word: 'mundo', lang: 'es', fontClass: 'font-inter' },
  { word: 'દુનિયા', lang: 'gu', fontClass: 'font-gujarati' },
  { word: 'world', lang: 'en', fontClass: 'font-inter' },
  { word: 'monde', lang: 'fr', fontClass: 'font-inter' },
];

export const LOGO_COLOR_ROOMS: LogoColorRoom[] = [
  { id: 'olive-peach', name: 'Olive Slate / Cream Peach', bg: '#657166', fg: '#FDE8D3' },
  { id: 'sky-slate', name: 'Powder Sky / Slate Ink', bg: '#99CDD8', fg: '#3c463d' },
  { id: 'blush-slate', name: 'Blush Clay / Slate Ink', bg: '#F3C3B2', fg: '#3c463d' },
  { id: 'mint-olive', name: 'Mist Mint / Olive Slate', bg: '#DAEBE3', fg: '#657166' },
  { id: 'sage-slate', name: 'Sage Stone / Slate Ink', bg: '#CFD6C4', fg: '#3c463d' },
];

export const SEARCH_INDEX: SearchEntry[] = [
  ...NAV_ITEMS.map((item) => ({
    id: `nav-${item.id}`,
    title: item.label,
    category: 'Section',
    detail: item.tagline,
    targetSection: item.id,
  })),
  ...COLOR_TOKENS.map((color) => ({
    id: `color-${color.name.toLowerCase().replace(/\s+/g, '-')}`,
    title: color.name,
    category: 'Color Token',
    detail: color.role,
    value: color.hex,
    targetSection: 'foundations' as NavSectionId,
  })),
  ...TYPOGRAPHY_SCALE.map((step) => ({
    id: `type-${step.token.toLowerCase().replace(/\s+/g, '-')}`,
    title: `${step.family} ${step.token}`,
    category: 'Typography',
    detail: `${step.size} · Weight ${step.weight} · Leading ${step.lineHeight}`,
    value: step.size,
    targetSection: 'foundations' as NavSectionId,
  })),
  {
    id: 'band-hero',
    title: 'Wise Design Hero',
    category: 'Showcase',
    detail: 'Full-bleed Powder Sky hero with stacked Wise Sans headline',
    anchor: 'hero',
  },
  {
    id: 'band-world',
    title: 'Made for the world',
    category: 'Showcase',
    detail: 'Multilingual editorial pause (世界, mundo, દુનિયા, world, monde)',
    anchor: 'multilingual',
  },
  {
    id: 'band-card',
    title: 'Floating Wise Card',
    category: 'Showcase',
    detail: 'Pure white video replacement page with notched Powder Sky card',
    anchor: 'card-showcase',
  },
  {
    id: 'band-logo-rooms',
    title: 'Color-Changing Wise Logo',
    category: 'Showcase',
    detail: 'Animated full-bleed pastel room transitions',
    anchor: 'logo-rooms',
  },
  {
    id: 'band-real-to-rio',
    title: 'Real To Rio',
    category: 'Showcase',
    detail: 'Olive Slate split section with Cream Peach type and white photo frame',
    anchor: 'real-to-rio',
  },
  {
    id: 'band-real-fast',
    title: 'Real Fast',
    category: 'Showcase',
    detail: 'Blush Clay split section with white photo frame and Slate Ink type',
    anchor: 'real-fast',
  },
  {
    id: 'band-differently',
    title: 'Made for people doing money differently',
    category: 'Showcase',
    detail: 'Editorial white statement above 50/50 split frames',
    anchor: 'differently',
  },
  {
    id: 'band-mint-room',
    title: 'Wise Sans Room',
    category: 'Showcase',
    detail: 'Mist Mint inverse specimen room with Olive Slate type and white frame',
    anchor: 'forest-room',
  },
  {
    id: 'band-sage-mosaic',
    title: 'Sage Stone Mosaic',
    category: 'Showcase',
    detail: 'Asymmetric Sage Stone room with two pure white frames',
    anchor: 'papaya-mosaic',
  },
  {
    id: 'band-olive-room',
    title: 'Olive Slate Canvas',
    category: 'Showcase',
    detail: 'Olive Slate gallery room with wide white canvas frame',
    anchor: 'crimson-room',
  },
];
