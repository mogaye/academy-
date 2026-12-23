import type {
  CourseLevel,
  HeroLayout,
  MiniSiteSeed,
  MotionStyle,
  PatternStyle,
  RadiusStyle,
  ThemeTokens,
} from './types';
import { BASE_ACADEMIES } from './academies';

interface CompactSeed {
  slug: string;
  title: string;
  tagline: string;
  level: CourseLevel;
  hours: number;
  glyph: string;
  pop: number;
  isNew?: boolean;
  rec?: boolean;
  kw: string[];
  accent?: string;
  bg?: string;
  surface?: string;
  ink?: string;
  dark?: boolean;
  hero?: HeroLayout;
  motion?: MotionStyle;
  pattern?: PatternStyle;
  radius?: RadiusStyle;
}

const RAW_CATALOG: Record<string, CompactSeed[]> = {
  ai: [
    { slug: 'prompt-engineering-lab', title: 'Prompt Engineering', tagline: 'Formuler des consignes précises, fiables et réutilisables.', level: 'Débutant', hours: 14, glyph: 'PR', pop: 98, rec: true, kw: ['prompt', 'llm', 'chatgpt', 'gemini', 'ia'], accent: '#38BDF8', hero: 'lab-canvas' },
    { slug: 'ai-agents-studio', title: 'Agents IA & Workflows', tagline: 'Orchestrer des assistants autonomes et outils connectés.', level: 'Avancé', hours: 26, glyph: 'AG', pop: 96, isNew: true, rec: true, kw: ['agents', 'outils', 'automatisation', 'workflow'], accent: '#A78BFA', bg: '#100E26', surface: '#1B183B', hero: 'terminal-frame' },
    { slug: 'rag-knowledge-systems', title: 'RAG & Recherche sémantique', tagline: 'Connecter les modèles de langage à vos bases documentaires.', level: 'Avancé', hours: 22, glyph: 'RG', pop: 89, isNew: true, kw: ['rag', 'embeddings', 'vecteurs', 'recherche'], accent: '#2DD4BF', bg: '#091A1F', surface: '#112A31' },
    { slug: 'generative-media-ai', title: 'IA Générative Visuelle', tagline: 'Direction de scène, images, audio et vidéo assistés par IA.', level: 'Intermédiaire', hours: 18, glyph: 'GV', pop: 91, kw: ['image', 'vidéo', 'audio', 'génératif'], accent: '#F472B6', bg: '#1B1024', surface: '#281836', hero: 'poster-bold' },
    { slug: 'machine-learning-foundations', title: 'Machine Learning Appliqué', tagline: 'Comprendre régression, classification et évaluation de modèles.', level: 'Intermédiaire', hours: 32, glyph: 'ML', pop: 86, kw: ['ml', 'statistiques', 'python', 'prédiction'], accent: '#60A5FA' },
    { slug: 'ai-automation-ops', title: 'Automatisation IA No-Code', tagline: 'Relier emails, CRM et documents grâce à des flux intelligents.', level: 'Débutant', hours: 12, glyph: 'AU', pop: 93, rec: true, kw: ['no-code', 'automatisation', 'productivité'], accent: '#34D399', bg: '#0A191A', surface: '#122A2B' },
    { slug: 'ai-ethics-governance', title: 'Éthique & Gouvernance IA', tagline: 'Fiabilité, biais, conformité et déploiement responsable.', level: 'Intermédiaire', hours: 10, glyph: 'ET', pop: 74, kw: ['éthique', 'biais', 'rgpd', 'gouvernance'], accent: '#FBBF24', bg: '#141720', surface: '#1F2433', hero: 'centered-editorial' },
  ],
  programming: [
    { slug: 'python-atelier', title: 'Python Moderne', tagline: 'Maîtriser la syntaxe, les scripts et l’automatisation propre.', level: 'Débutant', hours: 28, glyph: 'PY', pop: 97, rec: true, kw: ['python', 'scripts', 'code', 'bases'], accent: '#FBBF24', bg: '#11161D', surface: '#1B232E' },
    { slug: 'typescript-core', title: 'TypeScript & JavaScript', tagline: 'Écrire des applications web typées, robustes et lisibles.', level: 'Intermédiaire', hours: 30, glyph: 'TS', pop: 95, rec: true, kw: ['typescript', 'javascript', 'web', 'frontend'], accent: '#60A5FA', bg: '#0D1422', surface: '#172238' },
    { slug: 'react-interfaces', title: 'React & Interfaces Web', tagline: 'Composants réactifs, état applicatif et performances fluides.', level: 'Intermédiaire', hours: 34, glyph: 'RX', pop: 94, kw: ['react', 'ui', 'hooks', 'vite'], accent: '#38BDF8', hero: 'lab-canvas' },
    { slug: 'api-backend-node', title: 'API & Backend Node.js', tagline: 'Concevoir des services REST sécurisés, rapides et évolutifs.', level: 'Avancé', hours: 26, glyph: 'ND', pop: 85, kw: ['node', 'express', 'api', 'backend'], accent: '#10B981' },
    { slug: 'databases-sql-studio', title: 'Bases de données & SQL', tagline: 'Modélisation relationnelle, requêtes et optimisation d’index.', level: 'Intermédiaire', hours: 24, glyph: 'DB', pop: 88, kw: ['sql', 'postgresql', 'modélisation', 'index'], accent: '#A78BFA', bg: '#131320', surface: '#1E1E30' },
    { slug: 'algorithms-structures', title: 'Algorithmique & Logique', tagline: 'Complexité, structures de données et résolution de problèmes.', level: 'Avancé', hours: 22, glyph: 'AL', pop: 81, kw: ['algorithme', 'complexité', 'graphes'], accent: '#F97316', hero: 'centered-editorial' },
    { slug: 'git-cloud-devops', title: 'Git, Docker & Cloud', tagline: 'Déployer proprement avec intégration continue et conteneurs.', level: 'Avancé', hours: 20, glyph: 'DO', pop: 83, isNew: true, kw: ['git', 'docker', 'ci/cd', 'cloud'], accent: '#2DD4BF' },
  ],
  cybersecurity: [
    { slug: 'cyber-hygiene-essentials', title: 'Hygiène Numérique', tagline: 'Protéger ses comptes, appareils et données sensibles.', level: 'Débutant', hours: 10, glyph: 'HY', pop: 90, rec: true, kw: ['mots de passe', 'phishing', '2fa', 'sécurité'], accent: '#22C55E', hero: 'split-visual' },
    { slug: 'network-defense-ops', title: 'Sécurité Réseau', tagline: 'Pare-feu, segmentation, VPN et analyse de trafic.', level: 'Intermédiaire', hours: 24, glyph: 'NW', pop: 84, kw: ['réseau', 'firewall', 'vpn', 'tcp'], accent: '#F59E0B' },
    { slug: 'web-owasp-pentest', title: 'Audit Web & OWASP', tagline: 'Identifier et corriger les failles majeures des applications web.', level: 'Avancé', hours: 28, glyph: 'OW', pop: 92, isNew: true, rec: true, kw: ['owasp', 'pentest', 'xss', 'injection'], accent: '#EF4444', bg: '#110C0C', surface: '#1D1414' },
    { slug: 'soc-threat-detection', title: 'Analyse SOC & Détection', tagline: 'Journaux SIEM, corrélation d’alertes et triage rapide.', level: 'Intermédiaire', hours: 22, glyph: 'SC', pop: 79, kw: ['soc', 'siem', 'logs', 'alertes'], accent: '#38BDF8', bg: '#0A1114', surface: '#121E24' },
    { slug: 'cryptography-fundamentals', title: 'Cryptographie Pratique', tagline: 'Chiffrement, hachage, signatures numériques et TLS.', level: 'Avancé', hours: 18, glyph: 'CR', pop: 76, kw: ['cryptographie', 'tls', 'chiffrement', 'clés'], accent: '#A78BFA', hero: 'centered-editorial' },
    { slug: 'cloud-iam-security', title: 'Sécurité Cloud & IAM', tagline: 'Moindre privilège, identités et durcissement des environnements.', level: 'Avancé', hours: 20, glyph: 'IA', pop: 81, isNew: true, kw: ['cloud', 'iam', 'rbac', 'zero trust'], accent: '#F59E0B' },
    { slug: 'incident-response-desk', title: 'Réponse aux Incidents', tagline: 'Contenir une attaque, investiguer et rétablir le service.', level: 'Avancé', hours: 16, glyph: 'IR', pop: 75, kw: ['incident', 'crise', 'forensics', 'pca'], accent: '#22C55E' },
  ],
  marketing: [
    { slug: 'seo-editorial-engine', title: 'SEO & Stratégie Éditoriale', tagline: 'Construire un trafic organique durable et qualifié.', level: 'Débutant', hours: 18, glyph: 'SE', pop: 92, rec: true, kw: ['seo', 'google', 'contenu', 'mots-clés'], accent: '#D9480F', hero: 'poster-bold' },
    { slug: 'copywriting-studio', title: 'Copywriting & Persuasion', tagline: 'Écrire des textes clairs, humains et orientés conversion.', level: 'Débutant', hours: 12, glyph: 'CW', pop: 94, rec: true, kw: ['copywriting', 'rédaction', 'conversion'], accent: '#1D4ED8', bg: '#FAFBFF', surface: '#EDF1FA', ink: '#14203B', hero: 'centered-editorial' },
    { slug: 'paid-ads-acquisition', title: 'Publicité Payante & ROI', tagline: 'Piloter des campagnes rentables sur recherche et social.', level: 'Intermédiaire', hours: 20, glyph: 'AD', pop: 87, kw: ['ads', 'meta', 'google ads', 'roas'], accent: '#B91C1C', bg: '#FFF9F8', surface: '#F7ECEA' },
    { slug: 'social-media-architecture', title: 'Réseaux Sociaux & Contenu', tagline: 'Rythme éditorial, formats courts et engagement organique.', level: 'Débutant', hours: 16, glyph: 'SM', pop: 89, kw: ['social', 'instagram', 'linkedin', 'tiktok'], accent: '#0F766E', bg: '#F7FCFB', surface: '#E8F4F2', ink: '#122926' },
    { slug: 'email-lifecycle-crm', title: 'Emailing & Rétention CRM', tagline: 'Séquences automatisées, segmentation et fidélisation.', level: 'Intermédiaire', hours: 14, glyph: 'EM', pop: 80, kw: ['email', 'newsletter', 'crm', 'rétention'], accent: '#C2410C' },
    { slug: 'brand-positioning-lab', title: 'Image de Marque & Voix', tagline: 'Définir une promesse singulière et une présence mémorable.', level: 'Intermédiaire', hours: 15, glyph: 'BR', pop: 83, kw: ['marque', 'branding', 'positionnement'], accent: '#7C2D12', hero: 'split-visual' },
    { slug: 'conversion-analytics-cro', title: 'Optimisation de Conversion', tagline: 'Tests A/B, analyse de parcours et pages à fort impact.', level: 'Avancé', hours: 16, glyph: 'CR', pop: 78, isNew: true, kw: ['cro', 'a/b test', 'landing page', 'analytics'], accent: '#D9480F' },
  ],
  entrepreneurship: [
    { slug: 'business-model-canvas', title: 'Modèle Économique & Offre', tagline: 'Valider un besoin réel et concevoir une offre rentable.', level: 'Débutant', hours: 14, glyph: 'BM', pop: 93, rec: true, kw: ['business model', 'offre', 'validation', 'mvp'], accent: '#C8A464' },
    { slug: 'startup-launch-playbook', title: 'Lancement de Startup', tagline: 'Passer de l’idée au premier chiffre d’affaires mesurable.', level: 'Intermédiaire', hours: 22, glyph: 'ST', pop: 89, kw: ['startup', 'mvp', 'clients', 'lancement'], accent: '#EAB308', bg: '#161412', surface: '#24201C' },
    { slug: 'b2b-sales-architecture', title: 'Vente B2B & Prospection', tagline: 'Qualification, découverte client et conclusion éthique.', level: 'Intermédiaire', hours: 18, glyph: 'B2', pop: 84, kw: ['vente', 'b2b', 'prospection', 'crm'], accent: '#D97706', hero: 'split-visual' },
    { slug: 'fundraising-pitch-deck', title: 'Levée de Fonds & Pitch', tagline: 'Structurer son récit financier et convaincre des investisseurs.', level: 'Avancé', hours: 16, glyph: 'PF', pop: 79, kw: ['pitch', 'investisseurs', 'valorisation'], accent: '#C8A464', bg: '#191716', surface: '#272320', hero: 'centered-editorial' },
    { slug: 'operations-scaling', title: 'Opérations & Structuration', tagline: 'Processus, délégation et pilotage de la croissance.', level: 'Avancé', hours: 20, glyph: 'OP', pop: 77, kw: ['opérations', 'scale', 'processus'], accent: '#9CA3AF' },
    { slug: 'negotiation-partnerships', title: 'Partenariats Stratégiques', tagline: 'Bâtir des alliances durables et protéger ses intérêts.', level: 'Intermédiaire', hours: 12, glyph: 'PA', pop: 72, kw: ['partenariat', 'contrats', 'négociation'], accent: '#B45309' },
    { slug: 'freelance-studio-business', title: 'Activité Indépendante', tagline: 'Tarification, portefeuille client et récurrence de revenus.', level: 'Débutant', hours: 14, glyph: 'FR', pop: 88, isNew: true, kw: ['freelance', 'tarifs', 'indépendant'], accent: '#C8A464' },
  ],
  ecommerce: [
    { slug: 'store-foundations', title: 'Création de Boutique', tagline: 'Architecture de catalogue, thème épuré et tunnel d’achat.', level: 'Débutant', hours: 16, glyph: 'ST', pop: 91, rec: true, kw: ['shopify', 'boutique', 'e-commerce'], accent: '#E85D3F' },
    { slug: 'product-page-merch', title: 'Fiches Produits & Offre', tagline: 'Mettre en valeur les bénéfices, preuves et variantes.', level: 'Débutant', hours: 12, glyph: 'FP', pop: 86, kw: ['produit', 'merchandising', 'conversion'], accent: '#0F766E', bg: '#F4FAFA', surface: '#E4F1F1' },
    { slug: 'sourcing-supply-chain', title: 'Sourcing & Logistique', tagline: 'Fournisseurs, stocks, délais et qualité d’expédition.', level: 'Intermédiaire', hours: 18, glyph: 'LG', pop: 79, kw: ['sourcing', 'fournisseurs', 'logistique', 'stock'], accent: '#1D4ED8', bg: '#F5F8FC', surface: '#E8EEF8', ink: '#122240' },
    { slug: 'pricing-margin-mastery', title: 'Tarification & Marges', tagline: 'Maîtriser COGS, livraison, retours et rentabilité réelle.', level: 'Intermédiaire', hours: 14, glyph: 'MG', pop: 85, rec: true, kw: ['marge', 'prix', 'rentabilité', 'cac'], accent: '#D97706' },
    { slug: 'ecommerce-retention-crm', title: 'Panier Moyen & Fidélisation', tagline: 'Bundles, relances panier et programmes clients.', level: 'Intermédiaire', hours: 12, glyph: 'RT', pop: 77, kw: ['ltv', 'aov', 'upsell', 'fidélité'], accent: '#E85D3F', hero: 'centered-editorial' },
    { slug: 'marketplace-expansion', title: 'Marketplaces & Multicanal', tagline: 'Distribuer sur Amazon, Etsy et canaux partenaires.', level: 'Avancé', hours: 16, glyph: 'MP', pop: 74, kw: ['amazon', 'marketplace', 'distribution'], accent: '#0D3B44' },
  ],
  finance: [
    { slug: 'accounting-essentials', title: 'Comptabilité Fondamentale', tagline: 'Lire et interpréter bilan, résultat et écritures clés.', level: 'Débutant', hours: 20, glyph: 'CO', pop: 87, rec: true, kw: ['comptabilité', 'bilan', 'résultat'], accent: '#2563EB' },
    { slug: 'financial-analysis-ratios', title: 'Analyse Financière', tagline: 'Évaluer la santé, la liquidité et la performance d’une entreprise.', level: 'Intermédiaire', hours: 22, glyph: 'AF', pop: 85, kw: ['ratios', 'ebitda', 'bfr', 'analyse'], accent: '#0F766E', bg: '#F3F9F8', surface: '#E3F0EE', ink: '#0E2926' },
    { slug: 'cashflow-treasury', title: 'Trésorerie & Prévisionnel', tagline: 'Anticiper les flux, financer la croissance et sécuriser le BFR.', level: 'Intermédiaire', hours: 16, glyph: 'TR', pop: 84, kw: ['trésorerie', 'cash-flow', 'budget'], accent: '#1D4ED8' },
    { slug: 'personal-wealth-finance', title: 'Finances Personnelles', tagline: 'Épargne structurée, diversification et intérêts composés.', level: 'Débutant', hours: 12, glyph: 'EP', pop: 93, rec: true, kw: ['épargne', 'budget', 'investir', 'intérêts'], accent: '#059669', hero: 'centered-editorial' },
    { slug: 'corporate-valuation', title: 'Valorisation d’Entreprise', tagline: 'Méthode DCF, multiples et lecture d’opérations M&A.', level: 'Avancé', hours: 24, glyph: 'VL', pop: 76, isNew: true, kw: ['dcf', 'valorisation', 'multiples'], accent: '#1E3A8A' },
    { slug: 'taxation-compliance-basics', title: 'Fiscalité & Conformité', tagline: 'Comprendre TVA, impôts, charges et obligations courantes.', level: 'Intermédiaire', hours: 14, glyph: 'FX', pop: 73, kw: ['fiscalité', 'tva', 'impôts'], accent: '#475569' },
    { slug: 'management-control-kpi', title: 'Contrôle de Gestion', tagline: 'Budgets, écarts, coûts complets et reporting exécutif.', level: 'Avancé', hours: 18, glyph: 'CG', pop: 78, kw: ['reporting', 'kpi', 'contrôle'], accent: '#2563EB' },
  ],
  trading: [
    { slug: 'market-structure-desk', title: 'Structure des Marchés', tagline: 'Comprendre ordres, liquidité, sessions et volatilité.', level: 'Débutant', hours: 16, glyph: 'MK', pop: 92, rec: true, kw: ['marchés', 'liquidité', 'ordres', 'volatilité'], accent: '#00C076' },
    { slug: 'technical-analysis-lab', title: 'Analyse Technique', tagline: 'Tendances, niveaux clés, volumes et lecture de chandeliers.', level: 'Intermédiaire', hours: 24, glyph: 'TA', pop: 95, rec: true, kw: ['chandeliers', 'support', 'résistance', 'tendance'], accent: '#38BDF8', bg: '#09101A', surface: '#121D2D' },
    { slug: 'risk-management-rules', title: 'Gestion du Risque', tagline: 'Sizing de position, drawdown maximal et ratio risque/rendement.', level: 'Intermédiaire', hours: 14, glyph: 'RM', pop: 91, kw: ['risque', 'stop-loss', 'drawdown', 'money management'], accent: '#F6465D', bg: '#130D10', surface: '#21151B' },
    { slug: 'swing-trading-methods', title: 'Swing Trading Structuré', tagline: 'Capturer des mouvements plurijournaliers avec discipline.', level: 'Intermédiaire', hours: 18, glyph: 'SW', pop: 83, kw: ['swing', 'multi-timeframe', 'plans'], accent: '#00C076' },
    { slug: 'macro-economics-markets', title: 'Macroéconomie & Taux', tagline: 'Inflation, banques centrales, devises et cycles économiques.', level: 'Avancé', hours: 20, glyph: 'MC', pop: 79, kw: ['macro', 'taux', 'inflation', 'forex'], accent: '#EAB308', bg: '#11120E', surface: '#1E2019', hero: 'split-visual' },
    { slug: 'trading-psychology-journal', title: 'Psychologie & Journal', tagline: 'Maîtriser les biais émotionnels et mesurer sa constance.', level: 'Débutant', hours: 10, glyph: 'JP', pop: 86, isNew: true, kw: ['psychologie', 'biais', 'journal', 'discipline'], accent: '#A78BFA' },
    { slug: 'options-derivatives-intro', title: 'Options & Dérivés', tagline: 'Couverture, grecques, volatilité implicite et payoffs.', level: 'Avancé', hours: 22, glyph: 'OP', pop: 74, kw: ['options', 'call', 'put', 'hedging'], accent: '#38BDF8' },
  ],
  design: [
    { slug: 'ui-ux-editorial-lab', title: 'UI/UX Design', tagline: 'Architecturer des interfaces claires, fluides et centrées usage.', level: 'Débutant', hours: 26, glyph: 'UX', pop: 96, rec: true, kw: ['ui', 'ux', 'figma', 'prototype', 'interface'], accent: '#2B4C7E' },
    { slug: 'typography-grids', title: 'Typographie & Grilles', tagline: 'Échelles modulaires, rythme de lecture et mise en page suisse.', level: 'Intermédiaire', hours: 16, glyph: 'TY', pop: 88, kw: ['typographie', 'grille', 'éditorial'], accent: '#141414', hero: 'poster-bold' },
    { slug: 'brand-identity-studio', title: 'Identité Visuelle', tagline: 'Logotypes, palettes durables et chartes graphiques complètes.', level: 'Intermédiaire', hours: 22, glyph: 'ID', pop: 90, rec: true, kw: ['logo', 'charte', 'couleur', 'branding'], accent: '#B84A39', bg: '#FBF7F4', surface: '#F2EAE4' },
    { slug: 'motion-design-systems', title: 'Motion Design & Transitions', tagline: 'Donner du sens au mouvement grâce au rythme et à l’easing.', level: 'Avancé', hours: 20, glyph: 'MO', pop: 85, isNew: true, kw: ['motion', 'animation', 'after effects', 'easing'], accent: '#4F46E5', bg: '#0F101A', surface: '#1B1D2E', ink: '#F3F4FF', dark: true, hero: 'lab-canvas' },
    { slug: 'video-editing-craft', title: 'Montage Vidéo & Rythme', tagline: 'Découpage, étalonnage, son et narration audiovisuelle.', level: 'Débutant', hours: 20, glyph: 'VD', pop: 87, kw: ['vidéo', 'montage', 'étalonnage', 'audio'], accent: '#0F766E', bg: '#121716', surface: '#1D2624', ink: '#ECF5F3', dark: true },
    { slug: 'photography-composition', title: 'Photographie & Lumière', tagline: 'Cadrage, exposition, lecture d’ombre et retouche sobre.', level: 'Débutant', hours: 14, glyph: 'PH', pop: 82, kw: ['photo', 'lumière', 'cadrage'], accent: '#78350F' },
    { slug: 'design-systems-tokens', title: 'Design Systems & Tokens', tagline: 'Industrialiser composants, variantes et accessibilité WCAG.', level: 'Avancé', hours: 18, glyph: 'DS', pop: 81, kw: ['design system', 'tokens', 'wcag'], accent: '#2B4C7E' },
  ],
  data: [
    { slug: 'excel-foundations-studio', title: 'Excel & Formules Avancées', tagline: 'Structurer des classeurs propres, dynamiques et vérifiables.', level: 'Débutant', hours: 18, glyph: 'XL', pop: 96, rec: true, kw: ['excel', 'formules', 'tableur', 'bureautique'], accent: '#15803D', bg: '#F4F9F5', surface: '#E5F2E8', ink: '#14291C' },
    { slug: 'power-bi-dashboards', title: 'Power BI & Tableaux de Bord', tagline: 'Transformer des données brutes en rapports interactifs clairs.', level: 'Intermédiaire', hours: 22, glyph: 'BI', pop: 90, rec: true, kw: ['power bi', 'dax', 'dashboard', 'kpi'], accent: '#B45309', bg: '#FAF7F0', surface: '#F1EADA', ink: '#292112' },
    { slug: 'data-analysis-python', title: 'Analyse Data avec Python', tagline: 'Nettoyage, agrégation et visualisations exploratoires.', level: 'Intermédiaire', hours: 28, glyph: 'PD', pop: 89, kw: ['python', 'pandas', 'data', 'analyse'], accent: '#3B49DF' },
    { slug: 'sql-analytics-queries', title: 'SQL Analytique', tagline: 'Jointures, fenêtrage et métriques métiers fiables.', level: 'Intermédiaire', hours: 20, glyph: 'SQ', pop: 87, kw: ['sql', 'requêtes', 'analytics'], accent: '#0891B2' },
    { slug: 'word-editorial-docs', title: 'Word & Documents Pro', tagline: 'Styles, sommaires automatiques et rapports irréprochables.', level: 'Débutant', hours: 8, glyph: 'WD', pop: 79, kw: ['word', 'documents', 'bureautique'], accent: '#1D4ED8' },
    { slug: 'powerpoint-presentations', title: 'PowerPoint & Narration', tagline: 'Structurer des supports lisibles, convaincants et sobres.', level: 'Débutant', hours: 10, glyph: 'PP', pop: 84, kw: ['powerpoint', 'slides', 'présentation'], accent: '#C2410C' },
    { slug: 'data-storytelling-lab', title: 'Visualisation & Data Story', tagline: 'Choisir les bons graphiques et faire parler les chiffres.', level: 'Intermédiaire', hours: 14, glyph: 'DV', pop: 82, isNew: true, kw: ['graphiques', 'visualisation', 'synthèse'], accent: '#3B49DF', hero: 'centered-editorial' },
  ],
  softskills: [
    { slug: 'public-speaking-voice', title: 'Prise de Parole', tagline: 'Structurer son discours, poser sa voix et capter l’attention.', level: 'Débutant', hours: 12, glyph: 'OR', pop: 91, rec: true, kw: ['parole', 'discours', 'rhétorique', 'oral'], accent: '#8B4A34' },
    { slug: 'active-listening-empathy', title: 'Écoute Active & Dialogue', tagline: 'Mieux comprendre, reformuler et apaiser les échanges.', level: 'Débutant', hours: 10, glyph: 'EC', pop: 82, kw: ['écoute', 'empathie', 'communication'], accent: '#5D6E5E', bg: '#F2F5F1', surface: '#E4EBE2', ink: '#1E2A20' },
    { slug: 'negotiation-foundations', title: 'Négociation Raisonnée', tagline: 'Préparer ses marges et construire des accords équilibrés.', level: 'Intermédiaire', hours: 14, glyph: 'NG', pop: 86, rec: true, kw: ['négociation', 'conflit', 'accord'], accent: '#9A3412' },
    { slug: 'critical-thinking-logic', title: 'Esprit Critique & Décision', tagline: 'Identifier les biais cognitifs et structurer son jugement.', level: 'Intermédiaire', hours: 12, glyph: 'CR', pop: 85, isNew: true, kw: ['biais', 'logique', 'décision'], accent: '#1E3A5F', bg: '#F4F6F9', surface: '#E6ECF3', ink: '#16253A' },
    { slug: 'time-focus-management', title: 'Focus & Organisation', tagline: 'Prioriser l’essentiel sans dispersion ni surcharge mentale.', level: 'Débutant', hours: 8, glyph: 'FO', pop: 88, kw: ['temps', 'focus', 'productivité'], accent: '#8B4A34' },
    { slug: 'leadership-team-coaching', title: 'Leadership & Feedback', tagline: 'Accompagner une équipe avec clarté, exigence et confiance.', level: 'Avancé', hours: 16, glyph: 'LD', pop: 80, kw: ['leadership', 'management', 'feedback'], accent: '#6B4226' },
  ],
  languages: [
    { slug: 'english-fluency-studio', title: 'Anglais Professionnel', tagline: 'Réunions, présentations, écrits et conversation fluide.', level: 'Intermédiaire', hours: 36, glyph: 'EN', pop: 97, rec: true, kw: ['anglais', 'english', 'business', 'oral'], accent: '#1D4ED8' },
    { slug: 'french-editorial-style', title: 'Français & Expression', tagline: 'Nuances grammaticales, style soigné et argumentation.', level: 'Intermédiaire', hours: 28, glyph: 'FR', pop: 86, kw: ['français', 'orthographe', 'style'], accent: '#1E3A8A', bg: '#F9F7F3', surface: '#ECE7DC' },
    { slug: 'spanish-conversation', title: 'Espagnol Pratique', tagline: 'Immersion culturelle, écoute active et dialogue quotidien.', level: 'Débutant', hours: 30, glyph: 'ES', pop: 89, kw: ['espagnol', 'español', 'conversation'], accent: '#B91C1C', bg: '#FCF6F2', surface: '#F3E7DE', ink: '#3B1810' },
    { slug: 'arabic-modern-standard', title: 'Arabe Moderne & Dialogue', tagline: 'Lecture, calligraphie essentielle et compréhension vivante.', level: 'Débutant', hours: 34, glyph: 'AR', pop: 84, isNew: true, kw: ['arabe', 'lecture', 'dialogue'], accent: '#0F766E', bg: '#F4F9F7', surface: '#E4EFEA', ink: '#0F2E28' },
    { slug: 'german-structured-path', title: 'Allemand Structuré', tagline: 'Logique de phrase, vocabulaire technique et échange courant.', level: 'Intermédiaire', hours: 32, glyph: 'DE', pop: 76, kw: ['allemand', 'deutsch', 'grammaire'], accent: '#334155', bg: '#F7F7F5', surface: '#EAEAE4', ink: '#18181B' },
    { slug: 'mandarin-foundations', title: 'Chinois Mandarin', tagline: 'Tons, pinyin, caractères courants et expressions clés.', level: 'Débutant', hours: 38, glyph: 'ZH', pop: 80, kw: ['chinois', 'mandarin', 'pinyin'], accent: '#991B1B', bg: '#FAF5F0', surface: '#F0E6DC', ink: '#2F1512' },
    { slug: 'japanese-practical-lab', title: 'Japonais Pratique', tagline: 'Kana, politesse, lecture progressive et culture du quotidien.', level: 'Débutant', hours: 36, glyph: 'JA', pop: 83, isNew: true, kw: ['japonais', 'hiragana', 'culture'], accent: '#1D4ED8' },
  ],
  technical: [
    { slug: 'electrical-systems-basics', title: 'Électricité & Schémas', tagline: 'Circuits, protections, mesures et sécurité basse tension.', level: 'Débutant', hours: 26, glyph: 'EL', pop: 86, rec: true, kw: ['électricité', 'schéma', 'tension', 'normes'], accent: '#EAB308' },
    { slug: 'solar-photovoltaic-lab', title: 'Énergie Solaire & PV', tagline: 'Dimensionnement, onduleurs, stockage et rendement.', level: 'Intermédiaire', hours: 24, glyph: 'PV', pop: 89, isNew: true, rec: true, kw: ['solaire', 'photovoltaïque', 'énergie', 'batterie'], accent: '#F59E0B', bg: '#162026', surface: '#223038' },
    { slug: 'smart-home-domotics', title: 'Domotique & IoT', tagline: 'Capteurs, automatismes domestiques et contrôle énergétique.', level: 'Intermédiaire', hours: 18, glyph: 'IO', pop: 81, kw: ['domotique', 'iot', 'capteurs', 'automatisme'], accent: '#38BDF8', bg: '#141D26', surface: '#1E2C3A' },
    { slug: 'preventive-maintenance', title: 'Maintenance Industrielle', tagline: 'Diagnostic de pannes, fiabilité et plans d’intervention.', level: 'Intermédiaire', hours: 22, glyph: 'MT', pop: 74, kw: ['maintenance', 'diagnostic', 'fiabilité'], accent: '#EAB308' },
    { slug: 'cad-technical-drawing', title: 'Dessin Technique & CAO', tagline: 'Plans cotés, coupes, tolérances et modélisation 3D.', level: 'Avancé', hours: 24, glyph: 'CA', pop: 77, kw: ['cao', 'plan', '3d', 'mécanique'], accent: '#94A3B8', hero: 'lab-canvas' },
    { slug: 'hvac-thermal-comfort', title: 'Thermique & Climatisation', tagline: 'Bilan thermique, ventilation, pompes à chaleur et efficacité.', level: 'Intermédiaire', hours: 20, glyph: 'TH', pop: 72, kw: ['thermique', 'clim', 'ventilation'], accent: '#22D3EE' },
  ],
  health: [
    { slug: 'nutrition-foundations', title: 'Nutrition & Équilibre', tagline: 'Macronutriments, lecture d’étiquettes et rythme alimentaire.', level: 'Débutant', hours: 14, glyph: 'NU', pop: 90, rec: true, kw: ['nutrition', 'alimentation', 'santé'], accent: '#0F766E' },
    { slug: 'first-aid-protocols', title: 'Premiers Secours', tagline: 'Protéger, alerter et appliquer les gestes d’urgence essentiels.', level: 'Débutant', hours: 10, glyph: 'PS', pop: 88, rec: true, kw: ['secours', 'urgence', 'prévention'], accent: '#DC2626', bg: '#FDF7F7', surface: '#F5E7E7', ink: '#2F1515' },
    { slug: 'workplace-ergonomics', title: 'Ergonomie & Posture', tagline: 'Aménager son poste, prévenir la fatigue et protéger le dos.', level: 'Débutant', hours: 8, glyph: 'ER', pop: 79, kw: ['ergonomie', 'posture', 'bureau'], accent: '#0284C7', bg: '#F3F8FC', surface: '#E4EFF8', ink: '#122638' },
    { slug: 'sleep-recovery-science', title: 'Sommeil & Récupération', tagline: 'Rythmes circadiens, hygiène de repos et clarté cognitive.', level: 'Débutant', hours: 9, glyph: 'SO', pop: 85, isNew: true, kw: ['sommeil', 'récupération', 'énergie'], accent: '#4F46E5', bg: '#F5F5FC', surface: '#E8E8F6', ink: '#1C1B3A' },
    { slug: 'patient-service-care', title: 'Accueil & Relation d’Aide', tagline: 'Écoute attentive, confidentialité et qualité d’accompagnement.', level: 'Intermédiaire', hours: 12, glyph: 'AC', pop: 74, kw: ['accueil', 'services', 'relation'], accent: '#0F766E' },
    { slug: 'hygiene-health-safety', title: 'Hygiène & Sécurité Sanitaire', tagline: 'Bonnes pratiques, traçabilité et prévention des risques.', level: 'Intermédiaire', hours: 12, glyph: 'HS', pop: 73, kw: ['hygiène', 'protocoles', 'qualité'], accent: '#0D9488' },
  ],
  project: [
    { slug: 'agile-scrum-playbook', title: 'Agile & Scrum', tagline: 'Sprints, backlog priorisé, revues et amélioration continue.', level: 'Débutant', hours: 16, glyph: 'AG', pop: 93, rec: true, kw: ['agile', 'scrum', 'sprint', 'kanban'], accent: '#C26D1F' },
    { slug: 'project-scoping-planning', title: 'Cadrage & Planification', tagline: 'Objectifs clairs, jalons, dépendances et chemin critique.', level: 'Débutant', hours: 14, glyph: 'PL', pop: 87, kw: ['planning', 'jalons', 'gantt', 'cadrage'], accent: '#1F3A3D' },
    { slug: 'risk-quality-management', title: 'Risques & Qualité', tagline: 'Cartographier les aléas, définir les plans B et contrôler.', level: 'Intermédiaire', hours: 14, glyph: 'RQ', pop: 80, kw: ['risques', 'qualité', 'audit'], accent: '#B45309' },
    { slug: 'product-management-core', title: 'Product Management', tagline: 'Découverte utilisateur, roadmap orientée impact et métriques.', level: 'Intermédiaire', hours: 20, glyph: 'PM', pop: 91, isNew: true, rec: true, kw: ['produit', 'roadmap', 'discovery', 'kpi'], accent: '#0F766E', bg: '#F4F8F7', surface: '#E4EFEA', ink: '#122A26' },
    { slug: 'notion-productivity-os', title: 'Organisation & Systèmes', tagline: 'Construire un espace d’équipe documenté et sans friction.', level: 'Débutant', hours: 10, glyph: 'OS', pop: 85, kw: ['notion', 'documentation', 'productivité'], accent: '#334155', hero: 'centered-editorial' },
    { slug: 'stakeholder-alignment', title: 'Parties Prenantes & Comms', tagline: 'Aligner sponsors, équipes et décideurs avec transparence.', level: 'Avancé', hours: 12, glyph: 'SP', pop: 76, kw: ['communication', 'gouvernance', 'sponsors'], accent: '#C26D1F' },
  ],
};

function buildSeeds(): MiniSiteSeed[] {
  const result: MiniSiteSeed[] = [];
  for (const academy of BASE_ACADEMIES) {
    const list = RAW_CATALOG[academy.id] ?? [];
    list.forEach((item, idx) => {
      const themeDelta: Partial<ThemeTokens> = {};
      if (item.bg) themeDelta.bg = item.bg;
      if (item.surface) themeDelta.surface = item.surface;
      if (item.ink) themeDelta.ink = item.ink;
      if (item.accent) themeDelta.accent = item.accent;
      if (typeof item.dark === 'boolean') themeDelta.dark = item.dark;
      if (item.hero) themeDelta.heroLayout = item.hero;
      if (item.motion) themeDelta.motionStyle = item.motion;
      if (item.pattern) themeDelta.pattern = item.pattern;
      if (item.radius) themeDelta.radius = item.radius;

      // Subtle structural uniqueness across sibling mini-sites inside each family
      if (!themeDelta.pattern) {
        const patterns: PatternStyle[] = ['grid', 'lines', 'dots', 'radial', 'none'];
        themeDelta.pattern = patterns[(idx + academy.id.length) % patterns.length];
      }

      result.push({
        id: item.slug,
        slug: item.slug,
        academyId: academy.id,
        title: item.title,
        tagline: item.tagline,
        description: `${item.tagline} Une formation complète au sein de l’académie ${academy.name}, combinant concepts essentiels, exercices pratiques, atelier interactif et projet appliqué.`,
        level: item.level,
        durationHours: item.hours,
        popularity: item.pop,
        isNew: Boolean(item.isNew),
        isRecommended: Boolean(item.rec),
        logoGlyph: item.glyph,
        keywords: [...item.kw, academy.name.toLowerCase(), academy.shortName.toLowerCase()],
        themeDelta,
      });
    });
  }
  return result;
}

export const BASE_MINI_SITE_SEEDS: MiniSiteSeed[] = buildSeeds();
