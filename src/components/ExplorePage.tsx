import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, LogOut, Search, User } from 'lucide-react';
import { EcosystemProvider, useEcosystem } from '../ecosystem/store';
import { filterMiniSites } from '../ecosystem/pedagogy';
import { getRadiusValue } from '../ecosystem/styles';
import type { CourseLevel, ExploreRoute, MiniSiteConfig } from '../ecosystem/types';
import { AcademyLogo } from './AcademyBrand';
import { AcademyView } from './explore/AcademyView';
import { AdminStudioView } from './explore/AdminStudioView';
import { LearnerSpaceView } from './explore/LearnerSpaceView';
import { MiniSiteView } from './explore/MiniSiteView';

interface ExplorePageProps {
  onBack: () => void;
}

function parseExploreHash(): ExploreRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('explore/academy/')) {
    return { view: 'academy', academyId: hash.slice('explore/academy/'.length) };
  }
  if (hash.startsWith('explore/site/')) {
    return { view: 'site', slug: hash.slice('explore/site/'.length) };
  }
  if (hash === 'explore/academies') return { view: 'academies' };
  if (hash === 'explore/catalog') return { view: 'catalog' };
  if (hash === 'explore/learner') return { view: 'learner' };
  if (hash === 'explore/admin') return { view: 'admin' };
  return { view: 'portal' };
}

function setExploreHash(route: ExploreRoute): void {
  let next = '#explore';
  if (route.view === 'academies') next = '#explore/academies';
  else if (route.view === 'catalog') next = '#explore/catalog';
  else if (route.view === 'learner') next = '#explore/learner';
  else if (route.view === 'admin') next = '#explore/admin';
  else if (route.view === 'academy') next = `#explore/academy/${route.academyId}`;
  else if (route.view === 'site') next = `#explore/site/${route.slug}`;
  if (window.location.hash !== next) {
    window.location.hash = next;
  }
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

const MiniSiteCard: React.FC<{
  site: MiniSiteConfig;
  academyName: string;
  progressPercent?: number;
  onOpen: () => void;
}> = ({ site, academyName, progressPercent = 0, onOpen }) => {
  const radius = getRadiusValue(site.theme.radius);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full cursor-pointer flex-col justify-between border p-5 text-start transition-transform duration-200 hover:-translate-y-1"
      style={{
        backgroundColor: site.theme.bg,
        color: site.theme.ink,
        borderColor: `${site.theme.ink}22`,
        borderRadius: radius,
      }}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center font-mono text-[11px] font-bold"
            style={{
              backgroundColor: site.theme.accent,
              color: site.theme.dark ? '#0B0F14' : '#FFFFFF',
              borderRadius: radius,
            }}
          >
            {site.logoGlyph}
          </span>
          <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
        </div>
        <p className="mt-4 text-[11px] font-medium opacity-68">{academyName}</p>
        <h3
          className="mt-1 text-[18px] font-bold leading-[1.2] tracking-[-0.02em]"
          style={{ fontFamily: site.theme.displayFont }}
        >
          {site.title}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.5] opacity-78">{site.tagline}</p>
      </div>

      <div className="mt-5">
        <div
          className="flex items-center justify-between border-t pt-3 text-[12px] opacity-75"
          style={{ borderColor: `${site.theme.ink}18` }}
        >
          <span>
            {site.level} · {site.durationHours}h
          </span>
          <span className="font-mono tabular-nums">
            {progressPercent > 0 ? `${progressPercent}%` : site.isNew ? 'Nouveau' : 'Explorer'}
          </span>
        </div>
      </div>
    </button>
  );
};

const ExploreShell: React.FC<ExplorePageProps> = ({ onBack }) => {
  const {
    user,
    academies,
    miniSites,
    academyMap,
    miniSiteBySlug,
    progressBySite,
    syncError,
    clearSyncError,
    signInGoogle,
    signOutUser,
  } = useEcosystem();

  const [route, setRoute] = useState<ExploreRoute>(() => parseExploreHash());
  const [query, setQuery] = useState('');
  const [selectedAcademy, setSelectedAcademy] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | 'all'>('all');
  const [tab, setTab] = useState<'all' | 'recommended' | 'popular' | 'new'>('all');

  useEffect(() => {
    const onHash = () => setRoute(parseExploreHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (next: ExploreRoute) => {
    setRoute(next);
    setExploreHash(next);
  };

  const activeAcademies = useMemo(
    () => academies.filter((a) => !a.archived),
    [academies]
  );

  const filteredSites = useMemo(
    () =>
      filterMiniSites(miniSites, {
        query,
        academyId: selectedAcademy,
        level: selectedLevel,
        tab,
      }),
    [miniSites, query, selectedAcademy, selectedLevel, tab]
  );

  const publishedTotal = useMemo(
    () => miniSites.filter((s) => s.status === 'published').length,
    [miniSites]
  );

  const siteCountsByAcademy = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of miniSites) {
      if (s.status !== 'published') continue;
      counts[s.academyId] = (counts[s.academyId] ?? 0) + 1;
    }
    return counts;
  }, [miniSites]);

  // Level 2 — Dedicated Academy World
  if (route.view === 'academy') {
    const acad = academyMap.get(route.academyId);
    if (acad) {
      const sites = miniSites.filter(
        (s) => s.academyId === acad.id && s.status === 'published'
      );
      return (
        <AcademyView
          key={acad.id}
          academy={acad}
          sites={sites}
          progressBySite={progressBySite}
          onBack={() => navigate({ view: 'academies' })}
          onOpenSite={(slug) => navigate({ view: 'site', slug })}
        />
      );
    }
  }

  // Level 3 & 4 — Autonomous Mini-Site + Pedagogical Engine
  if (route.view === 'site') {
    const site = miniSiteBySlug.get(route.slug);
    if (site) {
      const acad = academyMap.get(site.academyId) ?? academies[0];
      return (
        <MiniSiteView
          key={site.id}
          site={site}
          academy={acad}
          initialPage={route.page}
          onBackToAcademy={() => navigate({ view: 'academy', academyId: acad.id })}
          onBackToPortal={() => navigate({ view: 'portal' })}
        />
      );
    }
  }

  const navItems: { view: ExploreRoute['view']; label: string }[] = [
    { view: 'portal', label: 'Portail' },
    { view: 'academies', label: 'Académies' },
    { view: 'catalog', label: 'Formations' },
    { view: 'learner', label: 'Mon espace' },
    { view: 'admin', label: 'Admin' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F7F1E5] text-[#28332B]">
      {/* Level 1 — Clean 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 w-full border-b border-[#28332B]/14 bg-[#F7F1E5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 md:h-[74px] md:px-10 lg:px-14">
          <button
            type="button"
            onClick={onBack}
            aria-label="ACADEMY ELEVATE"
            className="shrink-0 cursor-pointer whitespace-nowrap py-1 transition-opacity hover:opacity-75"
            dir="ltr"
          >
            <AcademyLogo className="hidden text-[15px] sm:inline-flex md:text-[16px]" />
            <AcademyLogo compact className="inline-flex text-[18px] sm:hidden" />
          </button>

          <nav aria-label="Explorer" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => {
              const active = route.view === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigate({ view: item.view } as ExploreRoute)}
                  className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1 text-[14px] transition-opacity ${
                    active ? 'font-semibold opacity-100' : 'opacity-72 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 start-0 h-[1.5px] w-full bg-[#28332B]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {user ? (
              <button
                type="button"
                onClick={() => void signOutUser()}
                title="Se déconnecter"
                className="inline-flex h-[38px] cursor-pointer items-center gap-2 border border-[#28332B]/28 px-3.5 text-[12px] font-semibold whitespace-nowrap transition-colors hover:bg-[#28332B] hover:text-[#F7F1E5]"
              >
                <User className="h-3.5 w-3.5" />
                <span className="hidden max-w-[110px] truncate sm:inline">
                  {user.displayName?.split(' ')[0] || 'Compte'}
                </span>
                <LogOut className="h-3.5 w-3.5 opacity-70" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInGoogle()}
                className="inline-flex h-[38px] cursor-pointer items-center gap-2 bg-[#28332B] px-4 text-[12px] font-semibold whitespace-nowrap text-[#F7F1E5] transition-opacity hover:opacity-90"
              >
                <span>Connexion</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile sub-nav strip */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-[#28332B]/10 px-4 py-2 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => navigate({ view: item.view } as ExploreRoute)}
              className={`cursor-pointer whitespace-nowrap px-3 py-1.5 text-[12px] font-semibold ${
                route.view === item.view
                  ? 'bg-[#28332B] text-[#F7F1E5]'
                  : 'text-[#28332B]/75'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {syncError && (
        <div className="mx-auto mt-4 flex max-w-[1440px] items-center justify-between gap-4 border border-[#8B4A34]/40 bg-[#FBF1EE] px-5 py-3 text-[13px] text-[#5C2414] md:mx-10 lg:mx-14">
          <span>{syncError}</span>
          <button type="button" onClick={clearSyncError} className="cursor-pointer font-semibold">
            Fermer
          </button>
        </div>
      )}

      <main className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-14">
        {/* ===== PORTAL HOME ===== */}
        {route.view === 'portal' && (
          <div className="space-y-16">
            {/* Editorial Portal Hero + Global Search */}
            <section className="grid grid-cols-1 gap-10 border-b border-[#28332B]/16 pb-14 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#53634C]">
                  Academy Elevate
                </p>
                <h1
                  className="font-display mt-4 text-[clamp(2.3rem,5.2vw,4.4rem)] font-extrabold leading-[1.06] tracking-[-0.035em]"
                  style={{ textWrap: 'balance' }}
                >
                  15 académies. Un seul espace.
                </h1>
                <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.65] text-[#28332B]/82">
                  Chaque académie possède son propre univers et chaque formation réunit cours clairs, exercices pratiques, atelier interactif et certificat.
                </p>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <label className="relative block">
                  <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#53634C]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rechercher une compétence, IA, Python, Trading..."
                    className="h-[52px] w-full border border-[#28332B]/26 bg-white ps-11 pe-4 text-[14px] text-[#28332B] placeholder:text-[#53634C]/70"
                  />
                </label>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[#53634C] tabular-nums">
                  <span>{activeAcademies.length} académies</span>
                  <span>·</span>
                  <span>{publishedTotal} formations</span>
                  <span>·</span>
                  <span>Progression synchronisée</span>
                </div>
              </div>
            </section>

            {/* Instant Search Results when user types */}
            {query.trim() && (
              <section className="space-y-5">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-[22px] font-bold">
                    Résultats ({filteredSites.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="cursor-pointer text-[13px] font-semibold text-[#53634C]"
                  >
                    Effacer
                  </button>
                </div>
                {filteredSites.length === 0 ? (
                  <p className="border border-[#28332B]/16 bg-white/60 p-6 text-[14px] text-[#53634C]">
                    Aucune formation ne correspond à « {query} ».
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredSites.slice(0, 12).map((site) => (
                      <MiniSiteCard
                        key={site.id}
                        site={site}
                        academyName={academyMap.get(site.academyId)?.name ?? ''}
                        progressPercent={progressBySite[site.id]?.percent ?? 0}
                        onOpen={() => navigate({ view: 'site', slug: site.slug })}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 15 Distinct Academy Visual Worlds */}
            <section className="space-y-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold tracking-[-0.025em]">
                    Les 15 univers d’académies
                  </h2>
                  <p className="mt-1 text-[14px] text-[#53634C]">
                    Chaque famille adopte sa propre palette, typographie et direction artistique.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'academies' })}
                  className="cursor-pointer text-[13px] font-semibold underline underline-offset-4"
                >
                  Tout afficher
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {activeAcademies.map((acad) => {
                  const r = getRadiusValue(acad.theme.radius);
                  return (
                    <button
                      key={acad.id}
                      type="button"
                      onClick={() => navigate({ view: 'academy', academyId: acad.id })}
                      className="group flex min-h-[190px] cursor-pointer flex-col justify-between border p-6 text-start transition-transform duration-200 hover:-translate-y-1"
                      style={{
                        backgroundColor: acad.theme.bg,
                        color: acad.theme.ink,
                        borderColor: `${acad.theme.ink}22`,
                        borderRadius: r,
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[11px] font-medium opacity-72">
                          {acad.universeLabel}
                        </span>
                        <span
                          className="h-3 w-3 shrink-0"
                          style={{ backgroundColor: acad.theme.accent, borderRadius: r }}
                        />
                      </div>

                      <div className="my-4">
                        <h3
                          className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em]"
                          style={{ fontFamily: acad.theme.displayFont }}
                        >
                          {acad.name}
                        </h3>
                        <p className="mt-2 text-[13px] leading-[1.5] opacity-78">
                          {acad.tagline}
                        </p>
                      </div>

                      <div
                        className="flex items-center justify-between border-t pt-3 text-[12px] opacity-78"
                        style={{ borderColor: `${acad.theme.ink}1C` }}
                      >
                        <span className="font-mono tabular-nums">
                          {siteCountsByAcademy[acad.id] ?? 0} formations
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold">
                          Entrer <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Discovery Tabs: Recommandés / Populaires / Nouveautés */}
            <section className="space-y-6 border-t border-[#28332B]/14 pt-12">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-bold">
                  Sélection de formations
                </h2>
                <div className="flex flex-wrap gap-1 bg-[#E1D8BC]/60 p-1">
                  {(
                    [
                      ['recommended', 'Recommandés'],
                      ['popular', 'Populaires'],
                      ['new', 'Nouveautés'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTab(key)}
                      className={`cursor-pointer px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        tab === key
                          ? 'bg-[#28332B] text-[#F7F1E5]'
                          : 'text-[#28332B]/80 hover:text-[#28332B]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filterMiniSites(miniSites, { tab: tab === 'all' ? 'recommended' : tab })
                  .slice(0, 8)
                  .map((site) => (
                    <MiniSiteCard
                      key={site.id}
                      site={site}
                      academyName={academyMap.get(site.academyId)?.name ?? ''}
                      progressPercent={progressBySite[site.id]?.percent ?? 0}
                      onOpen={() => navigate({ view: 'site', slug: site.slug })}
                    />
                  ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setTab('all');
                    navigate({ view: 'catalog' });
                  }}
                  className="inline-flex h-[44px] cursor-pointer items-center gap-2 border border-[#28332B] px-6 text-[13px] font-semibold transition-colors hover:bg-[#28332B] hover:text-[#F7F1E5]"
                >
                  <span>Parcourir les {publishedTotal} formations</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ===== ACADEMIES DIRECTORY ===== */}
        {route.view === 'academies' && (
          <div className="space-y-8">
            <div className="border-b border-[#28332B]/16 pb-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]">
                Nos domaines
              </p>
              <h1 className="font-display mt-2 text-[clamp(2rem,4vw,3.2rem)] font-extrabold">
                Toutes les académies ({activeAcademies.length})
              </h1>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeAcademies.map((acad) => {
                const r = getRadiusValue(acad.theme.radius);
                return (
                  <button
                    key={acad.id}
                    type="button"
                    onClick={() => navigate({ view: 'academy', academyId: acad.id })}
                    className="flex cursor-pointer flex-col justify-between border p-7 text-start transition-transform hover:-translate-y-1"
                    style={{
                      backgroundColor: acad.theme.bg,
                      color: acad.theme.ink,
                      borderColor: `${acad.theme.ink}22`,
                      borderRadius: r,
                    }}
                  >
                    <div>
                      <p className="text-[12px] opacity-72">{acad.universeLabel}</p>
                      <h2 className="mt-3 text-[24px] font-bold leading-[1.15]" style={{ fontFamily: acad.theme.displayFont }}>
                        {acad.name}
                      </h2>
                      <p className="mt-3 text-[14px] leading-[1.55] opacity-82">{acad.description}</p>
                      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[12px] opacity-75">
                        {acad.skills.slice(0, 3).map((sk) => (
                          <span key={sk}>{sk}</span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t pt-4 text-[13px] font-semibold" style={{ borderColor: `${acad.theme.ink}1F` }}>
                      <span className="font-mono tabular-nums">{siteCountsByAcademy[acad.id] ?? 0} formations</span>
                      <span style={{ color: acad.theme.accent }}>Découvrir l’univers</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ===== FULL 100 MINI-SITES CATALOG ===== */}
        {route.view === 'catalog' && (
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#28332B]/16 pb-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]">
                  Catalogue complet
                </p>
                <h1 className="font-display mt-2 text-[clamp(2rem,4vw,3.1rem)] font-extrabold">
                  {filteredSites.length} formations disponibles
                </h1>
              </div>

              <div className="flex flex-wrap gap-2">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filtrer par mot-clé..."
                  className="h-[40px] border border-[#28332B]/25 bg-white px-3 text-[13px]"
                />
                <select
                  value={selectedAcademy}
                  onChange={(e) => setSelectedAcademy(e.target.value)}
                  className="h-[40px] border border-[#28332B]/25 bg-white px-3 text-[13px]"
                >
                  <option value="all">Toutes les académies</option>
                  {activeAcademies.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value as CourseLevel | 'all')}
                  className="h-[40px] border border-[#28332B]/25 bg-white px-3 text-[13px]"
                >
                  <option value="all">Tous niveaux</option>
                  <option value="Débutant">Débutant</option>
                  <option value="Intermédiaire">Intermédiaire</option>
                  <option value="Avancé">Avancé</option>
                </select>
              </div>
            </div>

            {filteredSites.length === 0 ? (
              <p className="border border-[#28332B]/16 bg-white/60 p-8 text-[14px] text-[#53634C]">
                Aucune formation ne correspond à vos filtres actuels.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredSites.map((site) => (
                  <MiniSiteCard
                    key={site.id}
                    site={site}
                    academyName={academyMap.get(site.academyId)?.name ?? ''}
                    progressPercent={progressBySite[site.id]?.percent ?? 0}
                    onOpen={() => navigate({ view: 'site', slug: site.slug })}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== LEARNER SPACE ===== */}
        {route.view === 'learner' && (
          <LearnerSpaceView onOpenSite={(slug) => navigate({ view: 'site', slug })} />
        )}

        {/* ===== ADMIN STUDIO ===== */}
        {route.view === 'admin' && <AdminStudioView />}
      </main>
    </div>
  );
};

export const ExplorePage: React.FC<ExplorePageProps> = ({ onBack }) => (
  <EcosystemProvider>
    <ExploreShell onBack={onBack} />
  </EcosystemProvider>
);
