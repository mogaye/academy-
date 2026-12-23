export type LanguageCode =
  | 'fr'
  | 'en'
  | 'es'
  | 'de'
  | 'it'
  | 'pt'
  | 'ar'
  | 'zh'
  | 'ja'
  | 'ru';

export interface LanguageMeta {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français', dir: 'ltr' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', dir: 'ltr' },
  { code: 'es', shortLabel: 'ES', nativeName: 'Español', dir: 'ltr' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano', dir: 'ltr' },
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', shortLabel: 'AR', nativeName: 'العربية', dir: 'rtl' },
  { code: 'zh', shortLabel: 'ZH', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', shortLabel: 'JA', nativeName: '日本語', dir: 'ltr' },
  { code: 'ru', shortLabel: 'RU', nativeName: 'Русский', dir: 'ltr' },
];

export interface TranslationPack {
  seoTitle: string;
  seoDescription: string;
  nav: {
    home: string;
    vision: string;
    academies: string;
    discover: string;
    about: string;
    explore: string;
    languageAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  s01: {
    kicker: string;
    taglineTop: string;
    signature: string;
    desc: string;
    portal: string;
    scroll: string;
  };
  s02: {
    kicker: string;
    prefix: string;
    words: [string, string, string, string];
    sub: string;
    p1: string;
    p2: string;
  };
  s03: {
    kicker: string;
    title: [string, string, string];
    desc: string;
    universes: Array<{
      title: string;
      subtitle: string;
      modules: [string, string, string];
    }>;
  };
  s04: {
    kicker: string;
    title: [string, string];
    desc: string;
    miniSiteBadge: string;
    portalLabel: string;
    satellites: [string, string, string, string];
  };
  s05: {
    kicker: string;
    title: [string, string];
    sub: string;
    features: Array<{
      title: string;
      detail: string;
      universe: string;
      previewTitle: string;
      items: [string, string, string];
    }>;
  };
  s06: {
    kicker: string;
    title: string;
    sub: string;
    tracks: Array<{
      label: string;
      detail: string;
      disciplines: string;
    }>;
  };
  s07: {
    kicker: string;
    title: [string, string, string];
    sub: string;
    pillars: Array<{
      title: string;
      body: string;
    }>;
  };
  s08: {
    kicker: string;
    title: string;
    relevantLabel: string;
    profiles: Array<{
      label: string;
      headline: string;
      description: string;
      academies: string;
    }>;
  };
  s09: {
    kicker: string;
    title: [string, string];
    sub: string;
    academyLabel: string;
    items: Array<{
      name: string;
      focus: string;
      description: string;
      topics: [string, string, string, string];
    }>;
  };
  s10: {
    kicker: string;
    title: [string, string];
    sub: string;
    conceptBadge: string;
    plannedTitle: string;
    disclaimer: string;
    closeLabel: string;
    concepts: Array<{
      title: string;
      academy: string;
      domain: string;
      summary: string;
      highlights: [string, string, string];
    }>;
  };
  s11: {
    kicker: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleLine2Accent: string;
    sub: string;
    body: string;
  };
  s12: {
    kicker: string;
    title: [string, string];
    sub: string;
    cta: string;
  };
  footer: {
    about: string;
    navTitle: string;
    legalTitle: string;
    legalBody: string;
    backToTop: string;
    rights: string;
    tagline: string;
  };
  mockups: {
    excelCells: [
      string, string, string, string,
      string, string, string, string,
      string, string, string, string,
      string, string, string, string,
    ];
    uiuxTitle: [string, string];
    uiuxMeta: string;
    aiStepLabel: string;
    aiHeadline: string;
    aiBadge: string;
    aiSteps: [string, string, string];
    bizTitle: [string, string];
    bizMeta: string;
    bizRows: [[string, string], [string, string], [string, string]];
  };
}
