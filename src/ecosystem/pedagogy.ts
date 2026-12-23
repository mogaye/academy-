import { BASE_ACADEMIES } from './academies';
import { BASE_MINI_SITE_SEEDS } from './catalog';
import type {
  AcademyConfig,
  AcademyOverride,
  CourseLevel,
  CourseModule,
  ExerciseItem,
  FaqEntry,
  GlossaryEntry,
  MiniSiteConfig,
  MiniSiteOverride,
  PageKind,
  ProjectSpec,
  QuizQuestion,
  ResourceItem,
} from './types';

export const DEFAULT_ENABLED_PAGES: PageKind[] = [
  'overview',
  'curriculum',
  'classroom',
  'exercises',
  'quiz',
  'lab',
  'project',
  'resources',
  'glossary',
  'faq',
  'progress',
  'certificate',
];

export const ALL_PAGE_LABELS: Record<PageKind, string> = {
  overview: 'Accueil',
  curriculum: 'Programme',
  classroom: 'Salle de cours',
  exercises: 'Exercices',
  quiz: 'Quiz',
  lab: 'Laboratoire',
  project: 'Projet',
  resources: 'Ressources',
  glossary: 'Glossaire',
  faq: 'FAQ',
  progress: 'Progression',
  certificate: 'Certificat',
};

export function slugifyId(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

/** Merge base 15 academies with Firestore admin overrides and custom academies. */
export function resolveAcademies(overrides: AcademyOverride[]): AcademyConfig[] {
  const map = new Map<string, AcademyConfig>();
  for (const base of BASE_ACADEMIES) {
    map.set(base.id, base);
  }
  for (const ov of overrides) {
    const existing = map.get(ov.id);
    if (existing) {
      map.set(ov.id, {
        ...existing,
        name: ov.name || existing.name,
        shortName: ov.shortName || existing.shortName,
        tagline: ov.tagline || existing.tagline,
        description: ov.description || existing.description,
        universeLabel: ov.universeLabel || existing.universeLabel,
        archived: ov.archived,
        theme: {
          ...existing.theme,
          bg: ov.bg || existing.theme.bg,
          surface: ov.surface || existing.theme.surface,
          ink: ov.ink || existing.theme.ink,
          accent: ov.accent || existing.theme.accent,
          secondary: ov.secondary || existing.theme.secondary,
          displayFont: ov.displayFont || existing.theme.displayFont,
          bodyFont: ov.bodyFont || existing.theme.bodyFont,
          radius: ov.radius || existing.theme.radius,
          dark: typeof ov.dark === 'boolean' ? ov.dark : existing.theme.dark,
        },
      });
    } else {
      map.set(ov.id, {
        id: ov.id,
        name: ov.name,
        shortName: ov.shortName || ov.name.slice(0, 12),
        tagline: ov.tagline,
        description: ov.description || ov.tagline,
        universeLabel: ov.universeLabel || 'Espace de formation dédié',
        labKind: 'human-reflection',
        skills: ['Fondamentaux', 'Pratique', 'Projet'],
        tracks: [{ title: 'Parcours principal', focus: ov.tagline, siteCountLabel: 'Sur mesure' }],
        featuredProject: `Concevoir un livrable pratique autour de ${ov.name}.`,
        resources: [{ title: `Guide ${ov.name}`, format: 'Guide', description: 'Repères essentiels et méthode.' }],
        defaultNavItems: [
          { page: 'overview', label: 'Accueil' },
          { page: 'curriculum', label: 'Programme' },
          { page: 'classroom', label: 'Cours' },
          { page: 'lab', label: 'Atelier' },
          { page: 'quiz', label: 'Quiz' },
          { page: 'project', label: 'Projet' },
        ],
        archived: ov.archived,
        theme: {
          bg: ov.bg,
          surface: ov.surface,
          ink: ov.ink,
          accent: ov.accent,
          secondary: ov.secondary,
          displayFont: ov.displayFont || "'Sora', sans-serif",
          bodyFont: ov.bodyFont || "'DM Sans', sans-serif",
          radius: ov.radius || 'editorial',
          dark: Boolean(ov.dark),
          heroLayout: 'split-visual',
          motionStyle: 'calm-rise',
          pattern: 'grid',
        },
      });
    }
  }
  return Array.from(map.values());
}

/** Merge base 100 mini-sites with Firestore admin overrides and custom mini-sites. */
export function resolveMiniSites(
  academies: AcademyConfig[],
  overrides: MiniSiteOverride[]
): MiniSiteConfig[] {
  const academyMap = new Map(academies.map((a) => [a.id, a]));
  const siteMap = new Map<string, MiniSiteConfig>();

  for (const seed of BASE_MINI_SITE_SEEDS) {
    const acad = academyMap.get(seed.academyId) ?? academies[0];
    siteMap.set(seed.id, {
      ...seed,
      theme: {
        ...acad.theme,
        ...(seed.themeDelta ?? {}),
      },
      navItems: seed.navOverride ?? acad.defaultNavItems,
      enabledPages: seed.enabledPages ?? DEFAULT_ENABLED_PAGES,
      labKind: acad.labKind,
      status: 'published',
      version: 1,
    });
  }

  for (const ov of overrides) {
    const acad = academyMap.get(ov.academyId) ?? academies[0];
    const existing = siteMap.get(ov.id);
    if (existing) {
      siteMap.set(ov.id, {
        ...existing,
        slug: ov.slug || existing.slug,
        academyId: ov.academyId || existing.academyId,
        title: ov.title || existing.title,
        tagline: ov.tagline || existing.tagline,
        description: ov.description || existing.description,
        level: ov.level || existing.level,
        durationHours: ov.durationHours || existing.durationHours,
        status: ov.status || existing.status,
        version: ov.version || existing.version,
        labKind: acad.labKind,
        theme: {
          ...existing.theme,
          bg: ov.bg || existing.theme.bg,
          surface: ov.surface || existing.theme.surface,
          ink: ov.ink || existing.theme.ink,
          accent: ov.accent || existing.theme.accent,
          secondary: ov.secondary || existing.theme.secondary,
          displayFont: ov.displayFont || existing.theme.displayFont,
          bodyFont: ov.bodyFont || existing.theme.bodyFont,
          heroLayout: ov.heroLayout || existing.theme.heroLayout,
          motionStyle: ov.motionStyle || existing.theme.motionStyle,
          pattern: ov.pattern || existing.theme.pattern,
          radius: ov.radius || existing.theme.radius,
          dark: typeof ov.dark === 'boolean' ? ov.dark : existing.theme.dark,
        },
      });
    } else {
      siteMap.set(ov.id, {
        id: ov.id,
        slug: ov.slug || ov.id,
        academyId: ov.academyId,
        title: ov.title,
        tagline: ov.tagline,
        description: ov.description || ov.tagline,
        level: ov.level || 'Débutant',
        durationHours: ov.durationHours || 12,
        popularity: 80,
        isNew: true,
        isRecommended: false,
        logoGlyph: ov.title.slice(0, 2).toUpperCase(),
        keywords: [ov.title.toLowerCase(), acad.name.toLowerCase()],
        labKind: acad.labKind,
        navItems: acad.defaultNavItems,
        enabledPages: DEFAULT_ENABLED_PAGES,
        status: ov.status || 'published',
        version: ov.version || 1,
        isCustom: true,
        theme: {
          bg: ov.bg || acad.theme.bg,
          surface: ov.surface || acad.theme.surface,
          ink: ov.ink || acad.theme.ink,
          accent: ov.accent || acad.theme.accent,
          secondary: ov.secondary || acad.theme.secondary,
          displayFont: ov.displayFont || acad.theme.displayFont,
          bodyFont: ov.bodyFont || acad.theme.bodyFont,
          heroLayout: ov.heroLayout || acad.theme.heroLayout,
          motionStyle: ov.motionStyle || acad.theme.motionStyle,
          pattern: ov.pattern || acad.theme.pattern,
          radius: ov.radius || acad.theme.radius,
          dark: typeof ov.dark === 'boolean' ? ov.dark : acad.theme.dark,
        },
      });
    }
  }

  return Array.from(siteMap.values());
}

export interface SiteFilterOptions {
  query?: string;
  academyId?: string;
  level?: CourseLevel | 'all';
  tab?: 'all' | 'recommended' | 'popular' | 'new';
  includeUnpublished?: boolean;
}

export function filterMiniSites(
  sites: MiniSiteConfig[],
  options: SiteFilterOptions
): MiniSiteConfig[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const list = sites.filter((site) => {
    if (!options.includeUnpublished && site.status !== 'published') return false;
    if (options.academyId && options.academyId !== 'all' && site.academyId !== options.academyId) {
      return false;
    }
    if (options.level && options.level !== 'all' && site.level !== options.level) {
      return false;
    }
    if (options.tab === 'recommended' && !site.isRecommended) return false;
    if (options.tab === 'new' && !site.isNew) return false;
    if (q) {
      const hay = `${site.title} ${site.tagline} ${site.description} ${site.keywords.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (options.tab === 'popular') {
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }
  return list;
}

export function computeProgressPercent(params: {
  completedLessons: number;
  totalLessons: number;
  completedExercises: number;
  totalExercises: number;
  completedProjectSteps: number;
  totalProjectSteps: number;
  quizPassed?: boolean;
}): number {
  const total =
    params.totalLessons + params.totalExercises + params.totalProjectSteps + 1;
  if (total <= 0) return 0;
  const done =
    Math.min(params.completedLessons, params.totalLessons) +
    Math.min(params.completedExercises, params.totalExercises) +
    Math.min(params.completedProjectSteps, params.totalProjectSteps) +
    (params.quizPassed ? 1 : 0);
  return Math.max(0, Math.min(100, Math.round((done / total) * 100)));
}

export interface SiteCurriculumBundle {
  modules: CourseModule[];
  exercises: ExerciseItem[];
  quiz: QuizQuestion[];
  project: ProjectSpec;
  resources: ResourceItem[];
  glossary: GlossaryEntry[];
  faq: FaqEntry[];
  totalLessons: number;
}

/**
 * Generates coherent, discipline-aware courses, chapters, multi-format lessons,
 * exercises, quizzes, project checklists, glossary, resources, and FAQ for any
 * of the 100 mini-sites without imposing identical design.
 */
export function buildMiniSiteCurriculum(
  site: MiniSiteConfig,
  academy: AcademyConfig
): SiteCurriculumBundle {
  const focus = site.keywords[0] ?? site.title.toLowerCase();
  const secondary = site.keywords[1] ?? academy.shortName.toLowerCase();

  const modules: CourseModule[] = [
    {
      id: `${site.id}-m1`,
      title: `Fondations de ${site.title}`,
      objective: `Poser des bases solides et comprendre l’architecture essentielle de ${focus}.`,
      lessons: [
        {
          id: `${site.id}-l1`,
          title: `Comprendre les enjeux de ${site.title}`,
          durationMin: 14,
          format: 'text',
          summary: `Vue d’ensemble, vocabulaire structurant et applications concrètes dans l’univers ${academy.name}.`,
          content: [
            `${site.tagline} Avant de manipuler les outils avancés, l’enjeu principal consiste à identifier les principes qui restent stables malgré l’évolution rapide du secteur.`,
            `Dans cette première étape, vous cartographiez les composants clés de ${focus}, ses contraintes habituelles et la façon dont un professionnel vérifie la qualité d’un résultat.`,
          ],
          keyTakeaway: `La maîtrise durable de ${site.title} repose sur une méthode claire plutôt que sur la mémorisation mécanique.`,
        },
        {
          id: `${site.id}-l2`,
          title: `Architecture et repères essentiels`,
          durationMin: 18,
          format: 'infographic',
          summary: `Schéma mental en trois couches pour organiser votre pratique et relier ${focus} à ${secondary}.`,
          content: [
            `Couche 1 — Cadrage : formuler l’objectif, le public cible et les critères mesurables avant toute exécution.`,
            `Couche 2 — Méthode : découper la problématique en étapes vérifiables, tester rapidement et documenter les hypothèses.`,
            `Couche 3 — Révision : comparer le résultat attendu au résultat obtenu afin d’ancrer une progression régulière.`,
          ],
          keyTakeaway: `Un flux structuré réduit les erreurs et rend chaque décision explicable.`,
        },
      ],
    },
    {
      id: `${site.id}-m2`,
      title: `Pratique guidée & outils`,
      objective: `Passer de la théorie à des cas réels en combinant ${focus} et ${secondary}.`,
      lessons: [
        {
          id: `${site.id}-l3`,
          title: `Démonstration commentée étape par étape`,
          durationMin: 22,
          format: site.academyId === 'programming' || site.academyId === 'data' || site.academyId === 'ai' ? 'code' : 'demo',
          summary: `Mise en pratique complète sur un scénario réaliste avec points de contrôle qualité.`,
          content: [
            `Observez la progression complète : partir d’un brief imparfait, isoler la priorité n°1, produire une première version exploitable puis affiner les détails critiques.`,
            `Prenez le temps de reproduire chaque étape dans l’atelier interactif afin d’ancrer vos réflexes.`,
          ],
          snippet:
            site.academyId === 'programming' || site.academyId === 'data'
              ? `// Modèle de structure — ${site.title}\nfunction evaluateStep(input: string) {\n  const clean = input.trim();\n  if (!clean) return { ready: false, note: 'Préciser le contexte' };\n  return { ready: true, focus: '${focus}', next: 'Tester sur cas limite' };\n}`
              : site.academyId === 'ai'
              ? `Rôle : Expert en ${site.title}\nContexte : Préciser le public et la contrainte principale\nTâche : Structurer une réponse vérifiable autour de ${focus}\nFormat : Synthèse actionnable + critères de contrôle`
              : `1. Définir l’objectif précis (${focus})\n2. Choisir l’indicateur de réussite (${secondary})\n3. Tester sur un cas réduit\n4. Corriger et documenter la décision`,
          keyTakeaway: `Comparer une première version à une grille critique fait progresser deux fois plus vite.`,
        },
        {
          id: `${site.id}-l4`,
          title: `Étude de cas : éviter les pièges fréquents`,
          durationMin: 16,
          format: 'case-study',
          summary: `Analyse d’une situation réelle et des arbitrages qui font la différence sur le terrain.`,
          content: [
            `Dans la majorité des projets liés à ${site.title}, les échecs ne proviennent pas d’un manque d’outils mais d’un cadrage flou, d’une absence de vérification ou d’une complexité ajoutée trop tôt.`,
            `Cette étude de cas compare deux approches sur le même objectif et met en évidence les décisions simples qui garantissent un livrable fiable.`,
          ],
          keyTakeaway: `La simplicité maîtrisée surpasse toujours un montage complexe non vérifié.`,
        },
      ],
    },
    {
      id: `${site.id}-m3`,
      title: `Maîtrise & autonomie`,
      objective: `Consolider vos acquis sur un projet complet et préparer votre certification.`,
      lessons: [
        {
          id: `${site.id}-l5`,
          title: `Structurer son propre système de travail`,
          durationMin: 15,
          format: 'text',
          summary: `Créer une routine personnelle durable autour de ${site.title}.`,
          content: [
            `Rassemblez vos modèles, notes de lecture et erreurs rencontrées dans votre espace apprenant afin de bâtir une référence vivante.`,
            `Validez ensuite le quiz et les étapes du projet pratique pour débloquer votre certificat ${site.title}.`,
          ],
          keyTakeaway: `Documenter ce que vous apprenez transforme une leçon ponctuelle en compétence durable.`,
        },
      ],
    },
  ];

  const exercises: ExerciseItem[] = [
    {
      id: `${site.id}-ex1`,
      title: `Cadrage rapide : ${site.title}`,
      prompt: `Formulez en quelques lignes un objectif concret appliquant « ${focus} » avec un critère de réussite mesurable.`,
      hint: `Incluez un résultat attendu, une contrainte (temps ou budget) et un indicateur vérifiable.`,
      expectedKeywords: ['objectif', 'critère', 'mesur', 'résultat', focus],
      solution: `Exemple : « Mettre en place une première solution ${focus} testable en 48h, avec un critère de réussite chiffré et une revue finale portant sur la clarté et la fiabilité. »`,
    },
    {
      id: `${site.id}-ex2`,
      title: `Diagnostic critique`,
      prompt: `Listez deux erreurs fréquentes en ${site.title} et décrivez la règle simple qui permet de les éviter.`,
      hint: `Pensez au manque de cadrage, à l’absence de test ou à la négligence de ${secondary}.`,
      expectedKeywords: ['erreur', 'test', 'vérif', 'règle', 'cadre'],
      solution: `1) Démarrer sans vérifier les hypothèses -> écrire un brief d’une page. 2) Négliger la relecture -> valider chaque livrable avec une checklist en 3 points.`,
    },
  ];

  const quiz: QuizQuestion[] = [
    {
      id: `${site.id}-q1`,
      question: `Quelle est la première étape recommandée avant de se lancer dans un projet de ${site.title} ?`,
      options: [
        'Multiplier immédiatement les outils complexes',
        'Clarifier l’objectif, le contexte et un critère de réussite mesurable',
        'Copier une solution sans l’adapter au besoin',
        'Ignorer la phase de vérification finale',
      ],
      correctIndex: 1,
      explanation: `Un cadrage précis oriente chaque décision et évite de gaspiller du temps sur des détails secondaires.`,
    },
    {
      id: `${site.id}-q2`,
      question: `Dans l’académie ${academy.name}, quel rôle joue le laboratoire interactif ?`,
      options: [
        'Remplacer entièrement la lecture',
        'Permettre d’expérimenter concrètement les mécanismes de la discipline',
        'Servir uniquement d’archive statique',
        'Masquer les critères d’évaluation',
      ],
      correctIndex: 1,
      explanation: `La pratique active renforce la compréhension et accélère le passage à l’autonomie.`,
    },
    {
      id: `${site.id}-q3`,
      question: `Comment fiabiliser durablement un livrable lié à ${focus} ?`,
      options: [
        'Sauter l’étape de test pour aller plus vite',
        'Documenter les choix et valider sur un cas concret avec une grille de contrôle',
        'Ajouter des fonctionnalités non demandées',
        'Travailler sans retour ni itération',
      ],
      correctIndex: 1,
      explanation: `Tester et documenter garantit la reproductibilité et facilite la progression continue.`,
    },
  ];

  const project: ProjectSpec = {
    title: `Projet appliqué — ${site.title}`,
    brief: `Produire un livrable complet et argumenté mobilisant les principes clés de ${site.title} au sein de l’académie ${academy.name}.`,
    deliverable: `Un dossier synthétique présentant le cadrage, l’expérimentation menée et les enseignements mesurés.`,
    steps: [
      { id: `${site.id}-p1`, label: 'Définir le besoin et le périmètre', detail: `Préciser le contexte, la cible et les critères de réussite autour de ${focus}.` },
      { id: `${site.id}-p2`, label: 'Construire le prototype ou le modèle', detail: `Utiliser le laboratoire interactif et appliquer la méthode du module 2.` },
      { id: `${site.id}-p3`, label: 'Tester et corriger les points faibles', detail: `Passer en revue les cas limites et améliorer la clarté du résultat.` },
      { id: `${site.id}-p4`, label: 'Finaliser et documenter le bilan', detail: `Synthétiser les résultats, limites et prochaines évolutions dans vos notes.` },
    ],
  };

  const resources: ResourceItem[] = [
    ...academy.resources.map((r, i) => ({
      id: `${site.id}-ar-${i}`,
      title: r.title,
      type: (r.format as ResourceItem['type']) || 'Guide',
      description: r.description,
    })),
    {
      id: `${site.id}-sr-1`,
      title: `Fiche mémo — ${site.title}`,
      type: 'Référence',
      description: `Synthèse des notions clés, de la méthodologie et des pièges à éviter en ${focus}.`,
    },
  ];

  const glossary: GlossaryEntry[] = [
    { term: focus.charAt(0).toUpperCase() + focus.slice(1), definition: `Domaine central abordé tout au long de la formation ${site.title}.` },
    { term: 'Cadrage', definition: `Définition précise de l’objectif, des contraintes et des critères de validation avant exécution.` },
    { term: 'Itération', definition: `Cycle court de production, test et amélioration fondé sur des observations concrètes.` },
    { term: 'Livrable', definition: `Résultat tangible et vérifiable produit à l’issue d’une étape ou d’un projet.` },
  ];

  const faq: FaqEntry[] = [
    {
      question: `Quel niveau faut-il pour démarrer ${site.title} ?`,
      answer: `Cette formation est calibrée pour un niveau ${site.level.toLowerCase()}. Les fondations sont rappelées dès le premier module afin de progresser à votre rythme.`,
    },
    {
      question: `Ma progression est-elle sauvegardée si je change de formation ?`,
      answer: `Oui. Lorsque vous êtes connecté, chaque leçon terminée, note, quiz et certificat reste synchronisé dans votre espace apprenant à travers les 15 académies.`,
    },
    {
      question: `Comment obtenir le certificat de validation ?`,
      answer: `Validez les leçons essentielles et réussissez le quiz d’évaluation avec un score d’au moins 60 % pour émettre votre certificat.`,
    },
  ];

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  return { modules, exercises, quiz, project, resources, glossary, faq, totalLessons };
}
