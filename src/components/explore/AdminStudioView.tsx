import React, { useEffect, useState } from 'react';
import { History, Plus, RotateCcw, Save } from 'lucide-react';
import { useEcosystem } from '../../ecosystem/store';
import { slugifyId } from '../../ecosystem/pedagogy';
import { getRadiusValue } from '../../ecosystem/styles';
import type {
  CourseLevel,
  HeroLayout,
  MiniSiteRevision,
  MiniSiteStatus,
  MotionStyle,
  PatternStyle,
  RadiusStyle,
} from '../../ecosystem/types';

const FONT_OPTIONS = [
  { label: 'Sora', value: "'Sora', sans-serif" },
  { label: 'Fraunces (Serif)', value: "'Fraunces', serif" },
  { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', sans-serif" },
  { label: 'Barlow Condensed', value: "'Barlow Condensed', sans-serif" },
  { label: 'JetBrains Mono', value: "'JetBrains Mono', monospace" },
  { label: 'DM Sans', value: "'DM Sans', sans-serif" },
];

/**
 * Administration Studio — Create/edit/archive academies & mini-sites,
 * customize visual palettes, fonts, hero layouts, motion styles, patterns,
 * preview live, publish/unpublish, inspect audit logs, and restore revisions.
 */
export const AdminStudioView: React.FC = () => {
  const {
    user,
    isAdmin,
    academies,
    miniSites,
    auditLogs,
    signInGoogle,
    saveAcademyOverride,
    saveMiniSiteOverride,
    fetchSiteRevisions,
    restoreRevision,
    loadAuditLogs,
  } = useEcosystem();

  const [tab, setTab] = useState<'sites' | 'academies' | 'logs'>('sites');
  const [selectedSiteId, setSelectedSiteId] = useState<string>(miniSites[0]?.id ?? '');
  const [revisions, setRevisions] = useState<MiniSiteRevision[]>([]);
  const [statusMsg, setStatusMsg] = useState('');

  // Editable mini-site form
  const [sId, setSId] = useState('');
  const [sSlug, setSSlug] = useState('');
  const [sAcademyId, setSAcademyId] = useState('ai');
  const [sTitle, setSTitle] = useState('');
  const [sTagline, setSTagline] = useState('');
  const [sDesc, setSDesc] = useState('');
  const [sLevel, setSLevel] = useState<CourseLevel>('Débutant');
  const [sHours, setSHours] = useState(14);
  const [sStatus, setSStatus] = useState<MiniSiteStatus>('published');
  const [sBg, setSBg] = useState('#0B1224');
  const [sSurface, setSSurface] = useState('#131F3A');
  const [sInk, setSInk] = useState('#EEF4FF');
  const [sAccent, setSAccent] = useState('#38BDF8');
  const [sSecondary, setSSecondary] = useState('#818CF8');
  const [sDisplayFont, setSDisplayFont] = useState("'Sora', sans-serif");
  const [sBodyFont, setSBodyFont] = useState("'DM Sans', sans-serif");
  const [sHero, setSHero] = useState<HeroLayout>('split-visual');
  const [sMotion, setSMotion] = useState<MotionStyle>('calm-rise');
  const [sPattern, setSPattern] = useState<PatternStyle>('grid');
  const [sRadius, setSRadius] = useState<RadiusStyle>('editorial');
  const [sDark, setSDark] = useState(true);
  const [sVersion, setSVersion] = useState(1);

  // Editable academy form
  const [selectedAcadId, setSelectedAcadId] = useState<string>(academies[0]?.id ?? '');
  const [aName, setAName] = useState('');
  const [aShort, setAShort] = useState('');
  const [aTagline, setATagline] = useState('');
  const [aBg, setABg] = useState('#0B1224');
  const [aSurface, setASurface] = useState('#131F3A');
  const [aInk, setAInk] = useState('#EEF4FF');
  const [aAccent, setAAccent] = useState('#38BDF8');
  const [aSecondary, setASecondary] = useState('#818CF8');
  const [aArchived, setAArchived] = useState(false);

  useEffect(() => {
    const site = miniSites.find((s) => s.id === selectedSiteId);
    if (!site) return;
    setSId(site.id);
    setSSlug(site.slug);
    setSAcademyId(site.academyId);
    setSTitle(site.title);
    setSTagline(site.tagline);
    setSDesc(site.description);
    setSLevel(site.level);
    setSHours(site.durationHours);
    setSStatus(site.status);
    setSBg(site.theme.bg);
    setSSurface(site.theme.surface);
    setSInk(site.theme.ink);
    setSAccent(site.theme.accent);
    setSSecondary(site.theme.secondary);
    setSDisplayFont(site.theme.displayFont);
    setSBodyFont(site.theme.bodyFont);
    setSHero(site.theme.heroLayout);
    setSMotion(site.theme.motionStyle);
    setSPattern(site.theme.pattern);
    setSRadius(site.theme.radius);
    setSDark(site.theme.dark);
    setSVersion(site.version);
    if (isAdmin) {
      void fetchSiteRevisions(site.id).then(setRevisions);
    }
  }, [fetchSiteRevisions, isAdmin, miniSites, selectedSiteId]);

  useEffect(() => {
    const acad = academies.find((a) => a.id === selectedAcadId);
    if (!acad) return;
    setAName(acad.name);
    setAShort(acad.shortName);
    setATagline(acad.tagline);
    setABg(acad.theme.bg);
    setASurface(acad.theme.surface);
    setAInk(acad.theme.ink);
    setAAccent(acad.theme.accent);
    setASecondary(acad.theme.secondary);
    setAArchived(Boolean(acad.archived));
  }, [academies, selectedAcadId]);

  useEffect(() => {
    if (isAdmin && tab === 'logs') {
      void loadAuditLogs();
    }
  }, [isAdmin, loadAuditLogs, tab]);

  if (!user || !isAdmin) {
    return (
      <div className="mx-auto max-w-[680px] border border-[#28332B]/18 bg-white/80 p-8 md:p-10">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]">
          Administration
        </p>
        <h1 className="font-display mt-3 text-[28px] font-bold">
          Accès réservé à l’administrateur
        </h1>
        <p className="mt-3 text-[15px] leading-[1.6] text-[#28332B]/80">
          Connectez-vous avec le compte administrateur vérifié pour créer, modifier, publier, archiver les académies et formations ou restaurer une version précédente.
        </p>
        <button
          type="button"
          onClick={() => void signInGoogle()}
          className="mt-6 h-[44px] cursor-pointer bg-[#28332B] px-6 text-[13px] font-semibold text-[#F7F1E5]"
        >
          Se connecter avec Google
        </button>
      </div>
    );
  }

  const publishedCount = miniSites.filter((s) => s.status === 'published').length;
  const draftCount = miniSites.filter((s) => s.status === 'draft').length;
  const archivedCount = miniSites.filter((s) => s.status === 'archived').length;

  const handleSaveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = slugifyId(sId || sTitle);
    if (!id || !sTitle.trim()) return;
    await saveMiniSiteOverride({
      id,
      slug: slugifyId(sSlug || id),
      academyId: sAcademyId,
      title: sTitle,
      tagline: sTagline,
      description: sDesc,
      level: sLevel,
      durationHours: sHours,
      status: sStatus,
      bg: sBg,
      surface: sSurface,
      ink: sInk,
      accent: sAccent,
      secondary: sSecondary,
      displayFont: sDisplayFont,
      bodyFont: sBodyFont,
      heroLayout: sHero,
      motionStyle: sMotion,
      pattern: sPattern,
      radius: sRadius,
      dark: sDark,
      version: sVersion + 1,
    });
    setSVersion((v) => v + 1);
    setSelectedSiteId(id);
    setStatusMsg('Formation enregistrée et versionnée.');
    void fetchSiteRevisions(id).then(setRevisions);
    window.setTimeout(() => setStatusMsg(''), 2400);
  };

  const handleNewSite = () => {
    const newId = `nouvelle-formation-${Date.now().toString(36).slice(-4)}`;
    setSelectedSiteId('');
    setSId(newId);
    setSSlug(newId);
    setSTitle('Nouvelle formation');
    setSTagline('Un nouveau parcours complet et interactif.');
    setSDesc('Décrivez le programme et les compétences visées.');
    setSStatus('draft');
    setSVersion(0);
    setRevisions([]);
  };

  const handleSaveAcademy = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = slugifyId(selectedAcadId || aName);
    if (!id || !aName.trim()) return;
    await saveAcademyOverride({
      id,
      name: aName,
      shortName: aShort,
      tagline: aTagline,
      bg: aBg,
      surface: aSurface,
      ink: aInk,
      accent: aAccent,
      secondary: aSecondary,
      archived: aArchived,
    });
    setStatusMsg('Académie sauvegardée.');
    window.setTimeout(() => setStatusMsg(''), 2400);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#28332B]/16 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]">
            Studio d’administration
          </p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold">
            Catalogue & personnalisation
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {([
            ['sites', `Formations (${miniSites.length})`],
            ['academies', `Académies (${academies.length})`],
            ['logs', 'Historique'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`cursor-pointer border px-4 py-2 text-[13px] font-semibold ${
                tab === key
                  ? 'border-[#28332B] bg-[#28332B] text-[#F7F1E5]'
                  : 'border-[#28332B]/22 bg-white text-[#28332B]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Real Ecosystem Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="border border-[#28332B]/16 bg-white/80 p-4"><p className="text-[12px] text-[#53634C]">Académies</p><p className="font-display mt-1 text-[24px] font-bold tabular-nums">{academies.length}</p></div>
        <div className="border border-[#28332B]/16 bg-white/80 p-4"><p className="text-[12px] text-[#53634C]">Publiés</p><p className="font-display mt-1 text-[24px] font-bold tabular-nums">{publishedCount}</p></div>
        <div className="border border-[#28332B]/16 bg-white/80 p-4"><p className="text-[12px] text-[#53634C]">Brouillons</p><p className="font-display mt-1 text-[24px] font-bold tabular-nums">{draftCount}</p></div>
        <div className="border border-[#28332B]/16 bg-white/80 p-4"><p className="text-[12px] text-[#53634C]">Archivés</p><p className="font-display mt-1 text-[24px] font-bold tabular-nums">{archivedCount}</p></div>
      </div>

      {statusMsg && (
        <div className="border border-[#53634C] bg-[#E1D8BC]/60 px-4 py-2.5 text-[13px] font-medium text-[#28332B]">
          {statusMsg}
        </div>
      )}

      {tab === 'sites' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Site Editor Form */}
          <form
            onSubmit={(e) => void handleSaveSite(e)}
            className="space-y-4 border border-[#28332B]/18 bg-white p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="flex-1 text-[12px] font-semibold text-[#53634C]">
                Sélectionner une formation
                <select
                  value={selectedSiteId}
                  onChange={(e) => setSelectedSiteId(e.target.value)}
                  className="mt-1 block w-full border border-[#28332B]/25 bg-white px-3 py-2 text-[14px] text-[#28332B]"
                >
                  {miniSites.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.status})
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                onClick={handleNewSite}
                className="mt-5 inline-flex h-[40px] cursor-pointer items-center gap-1.5 border border-[#28332B] px-3.5 text-[12px] font-semibold"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Nouveau</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-[12px] font-semibold text-[#53634C]">
                Titre
                <input value={sTitle} onChange={(e) => setSTitle(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]" />
              </label>
              <label className="text-[12px] font-semibold text-[#53634C]">
                Slug URL
                <input value={sSlug} onChange={(e) => setSSlug(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 font-mono text-[13px] text-[#28332B]" />
              </label>
              <label className="text-[12px] font-semibold text-[#53634C]">
                Académie
                <select value={sAcademyId} onChange={(e) => setSAcademyId(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]">
                  {academies.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </label>
              <label className="text-[12px] font-semibold text-[#53634C]">
                Statut de publication
                <select value={sStatus} onChange={(e) => setSStatus(e.target.value as MiniSiteStatus)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]">
                  <option value="published">Publié</option>
                  <option value="draft">Brouillon</option>
                  <option value="archived">Archivé</option>
                </select>
              </label>
              <label className="sm:col-span-2 text-[12px] font-semibold text-[#53634C]">
                Accroche
                <input value={sTagline} onChange={(e) => setSTagline(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]" />
              </label>
            </div>

            {/* Color Customizer */}
            <div className="grid grid-cols-2 gap-3 border-t border-[#28332B]/14 pt-4 sm:grid-cols-5">
              {[
                ['Fond', sBg, setSBg],
                ['Surface', sSurface, setSSurface],
                ['Texte', sInk, setSInk],
                ['Accent', sAccent, setSAccent],
                ['Second.', sSecondary, setSSecondary],
              ].map(([lbl, val, setter]) => (
                <label key={lbl as string} className="text-[11px] font-semibold text-[#53634C]">
                  {lbl as string}
                  <input
                    type="color"
                    value={val as string}
                    onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                    className="mt-1 block h-9 w-full cursor-pointer border border-[#28332B]/20"
                  />
                </label>
              ))}
            </div>

            {/* Typography, Layout & Motion */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <label className="text-[11px] font-semibold text-[#53634C]">
                Police titre
                <select value={sDisplayFont} onChange={(e) => setSDisplayFont(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-2 py-2 text-[12px] text-[#28332B]">
                  {FONT_OPTIONS.map((f) => <option key={f.label} value={f.value}>{f.label}</option>)}
                </select>
              </label>
              <label className="text-[11px] font-semibold text-[#53634C]">
                Hero
                <select value={sHero} onChange={(e) => setSHero(e.target.value as HeroLayout)} className="mt-1 w-full border border-[#28332B]/25 px-2 py-2 text-[12px] text-[#28332B]">
                  <option value="split-visual">Split</option>
                  <option value="centered-editorial">Centré</option>
                  <option value="terminal-frame">Terminal</option>
                  <option value="poster-bold">Affiche</option>
                  <option value="lab-canvas">Labo</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-[#53634C]">
                Motif
                <select value={sPattern} onChange={(e) => setSPattern(e.target.value as PatternStyle)} className="mt-1 w-full border border-[#28332B]/25 px-2 py-2 text-[12px] text-[#28332B]">
                  <option value="grid">Grille</option>
                  <option value="dots">Points</option>
                  <option value="lines">Lignes</option>
                  <option value="radial">Radial</option>
                  <option value="none">Aucun</option>
                </select>
              </label>
              <label className="text-[11px] font-semibold text-[#53634C]">
                Angles
                <select value={sRadius} onChange={(e) => setSRadius(e.target.value as RadiusStyle)} className="mt-1 w-full border border-[#28332B]/25 px-2 py-2 text-[12px] text-[#28332B]">
                  <option value="sharp">Net</option>
                  <option value="editorial">Éditorial</option>
                  <option value="soft">Doux</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="inline-flex items-center gap-2 text-[13px]">
                <input type="checkbox" checked={sDark} onChange={(e) => setSDark(e.target.checked)} />
                <span>Thème sombre</span>
              </label>
              <button
                type="submit"
                className="inline-flex h-[42px] cursor-pointer items-center gap-2 bg-[#28332B] px-6 text-[13px] font-semibold text-[#F7F1E5]"
              >
                <Save className="h-4 w-4" />
                <span>Publier / Enregistrer (v{sVersion + 1})</span>
              </button>
            </div>
          </form>

          {/* Live Preview & Revisions */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#28332B]/18 bg-white p-5">
              <p className="mb-3 text-[12px] font-semibold text-[#53634C]">Aperçu en direct</p>
              <div
                className="border p-6 transition-colors"
                style={{
                  backgroundColor: sBg,
                  color: sInk,
                  borderColor: `${sInk}25`,
                  borderRadius: getRadiusValue(sRadius),
                }}
              >
                <span
                  className="inline-block px-2.5 py-1 text-[11px] font-bold"
                  style={{
                    backgroundColor: sAccent,
                    color: sDark ? '#0B0F14' : '#FFFFFF',
                    borderRadius: getRadiusValue(sRadius),
                  }}
                >
                  {sStatus}
                </span>
                <h3
                  className="mt-4 text-[24px] font-bold leading-[1.15]"
                  style={{ fontFamily: sDisplayFont }}
                >
                  {sTitle || 'Titre'}
                </h3>
                <p className="mt-2 text-[14px] opacity-82">{sTagline}</p>
                <div
                  className="mt-5 border p-3 text-[12px]"
                  style={{ backgroundColor: sSurface, borderColor: `${sInk}1F`, borderRadius: getRadiusValue(sRadius) }}
                >
                  {sLevel} · {sHours}h · {sHero} · {sPattern}
                </div>
              </div>
            </div>

            <div className="border border-[#28332B]/18 bg-white p-5">
              <h3 className="flex items-center gap-2 text-[15px] font-bold">
                <History className="h-4 w-4 text-[#53634C]" />
                <span>Versions sauvegardées</span>
              </h3>
              <div className="mt-3 divide-y divide-[#28332B]/12">
                {revisions.length === 0 ? (
                  <p className="py-3 text-[13px] text-[#53634C]">
                    Aucune révision enregistrée pour cette formation.
                  </p>
                ) : (
                  revisions.map((rev) => (
                    <div key={rev.id} className="flex items-center justify-between gap-2 py-2.5 text-[13px]">
                      <div>
                        <span className="font-mono font-bold">v{rev.version}</span>
                        <span className="opacity-70"> · {rev.note || 'Sauvegarde'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => void restoreRevision(sId, rev)}
                        className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#53634C] hover:text-[#28332B]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Restaurer</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'academies' && (
        <form onSubmit={(e) => void handleSaveAcademy(e)} className="max-w-[760px] space-y-4 border border-[#28332B]/18 bg-white p-6">
          <label className="block text-[12px] font-semibold text-[#53634C]">
            Académie à modifier
            <select
              value={selectedAcadId}
              onChange={(e) => setSelectedAcadId(e.target.value)}
              className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]"
            >
              {academies.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-[12px] font-semibold text-[#53634C]">Nom<input value={aName} onChange={(e) => setAName(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]" /></label>
            <label className="text-[12px] font-semibold text-[#53634C]">Nom court<input value={aShort} onChange={(e) => setAShort(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]" /></label>
            <label className="sm:col-span-2 text-[12px] font-semibold text-[#53634C]">Signature<input value={aTagline} onChange={(e) => setATagline(e.target.value)} className="mt-1 w-full border border-[#28332B]/25 px-3 py-2 text-[14px] text-[#28332B]" /></label>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {[
              ['Fond', aBg, setABg],
              ['Surface', aSurface, setASurface],
              ['Texte', aInk, setAInk],
              ['Accent', aAccent, setAAccent],
              ['Second.', aSecondary, setASecondary],
            ].map(([lbl, val, setter]) => (
              <label key={lbl as string} className="text-[11px] font-semibold text-[#53634C]">
                {lbl as string}
                <input type="color" value={val as string} onChange={(e) => (setter as (v: string) => void)(e.target.value)} className="mt-1 h-9 w-full cursor-pointer border border-[#28332B]/20" />
              </label>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2 text-[13px]">
              <input type="checkbox" checked={aArchived} onChange={(e) => setAArchived(e.target.checked)} />
              <span>Archiver cette académie</span>
            </label>
            <button type="submit" className="h-[42px] cursor-pointer bg-[#28332B] px-6 text-[13px] font-semibold text-[#F7F1E5]">
              Enregistrer l’académie
            </button>
          </div>
        </form>
      )}

      {tab === 'logs' && (
        <div className="border border-[#28332B]/18 bg-white p-6">
          <h2 className="text-[18px] font-bold">Journal d’audit administrateur</h2>
          <div className="mt-4 divide-y divide-[#28332B]/12">
            {auditLogs.length === 0 ? (
              <p className="py-4 text-[13px] text-[#53634C]">Aucune entrée enregistrée pour le moment.</p>
            ) : (
              auditLogs.map((log) => (
                <div key={log.id} className="flex flex-wrap justify-between gap-2 py-3 text-[13px]">
                  <span className="font-medium">{log.summary}</span>
                  <span className="font-mono text-[12px] text-[#53634C]">{log.action} · {log.targetType}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
