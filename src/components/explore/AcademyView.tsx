import React from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { getMotionClass, getPatternStyle, getRadiusValue, themeVars } from '../../ecosystem/styles';
import type { AcademyConfig, LearnerProgress, MiniSiteConfig } from '../../ecosystem/types';

interface AcademyViewProps {
  academy: AcademyConfig;
  sites: MiniSiteConfig[];
  progressBySite: Record<string, LearnerProgress>;
  onBack: () => void;
  onOpenSite: (slug: string) => void;
}

/**
 * Level 2 — Dedicated Academy homepage rendered strictly inside that
 * academy's own visual identity (colors, typography, motif, motion).
 */
export const AcademyView: React.FC<AcademyViewProps> = ({
  academy,
  sites,
  progressBySite,
  onBack,
  onOpenSite,
}) => {
  const { theme } = academy;
  const radius = getRadiusValue(theme.radius);
  const motionClass = getMotionClass(theme.motionStyle);

  return (
    <div
      className="min-h-screen w-full transition-colors duration-300"
      style={{
        ...themeVars(theme),
        ...getPatternStyle(theme.pattern, theme.ink, theme.accent),
      }}
    >
      {/* Academy Header */}
      <header
        className="sticky top-0 z-40 w-full border-b backdrop-blur-md"
        style={{
          backgroundColor: `${theme.bg}E8`,
          borderColor: `${theme.ink}1C`,
        }}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10 lg:px-14">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium whitespace-nowrap shrink-0 opacity-85 transition-opacity hover:opacity-100"
          >
            <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
            <span>Portail Explorer</span>
          </button>

          <span
            className="hidden truncate text-[14px] font-semibold tracking-tight md:inline"
            style={{ fontFamily: theme.displayFont }}
          >
            {academy.name}
          </span>

          <a
            href="#academy-sites"
            className="inline-flex h-[36px] shrink-0 items-center px-4 text-[12px] font-semibold whitespace-nowrap transition-opacity hover:opacity-85"
            style={{
              backgroundColor: theme.accent,
              color: theme.dark ? '#0B0F14' : '#FFFFFF',
              borderRadius: radius,
            }}
          >
            Voir les formations
          </a>
        </div>
      </header>

      {/* Academy Hero */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className={`${motionClass} lg:col-span-8`}>
            <p className="text-[12px] font-semibold tracking-[0.08em] opacity-75">
              {academy.universeLabel}
            </p>
            <h1
              className="mt-4 text-[clamp(2.35rem,5.4vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.03em]"
              style={{ fontFamily: theme.displayFont, textWrap: 'balance' }}
            >
              {academy.name}
            </h1>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.65] opacity-85">
              {academy.description}
            </p>
          </div>

          <div
            className="border p-6 lg:col-span-4"
            style={{
              backgroundColor: theme.surface,
              borderColor: `${theme.ink}1C`,
              borderRadius: radius,
            }}
          >
            <p className="text-[12px] font-semibold opacity-70">Compétences clés</p>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-[14px] font-medium">
              {academy.skills.map((skill, i) => (
                <span key={skill}>
                  {skill}
                  {i < academy.skills.length - 1 && (
                    <span className="ms-3 opacity-35" aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>
            <div
              className="mt-5 border-t pt-4 font-mono text-[13px] tabular-nums opacity-80"
              style={{ borderColor: `${theme.ink}1A` }}
            >
              {sites.length} formations
            </div>
          </div>
        </div>
      </section>

      {/* Mini-sites Grid — each preview honors its own theme override */}
      <section
        id="academy-sites"
        className="mx-auto w-full max-w-[1440px] border-t px-5 py-16 md:px-10 lg:px-14"
        style={{ borderColor: `${theme.ink}18` }}
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2
            className="text-[clamp(1.6rem,3vw,2.35rem)] font-bold tracking-[-0.025em]"
            style={{ fontFamily: theme.displayFont }}
          >
            Formations de l’académie
          </h2>
          <p className="text-[13px] opacity-70">
            Choisissez un parcours pour découvrir le programme, les exercices et l’atelier pratique.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => {
            const prog = progressBySite[site.id]?.percent ?? 0;
            const sRadius = getRadiusValue(site.theme.radius);
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => onOpenSite(site.slug)}
                className="group flex h-full cursor-pointer flex-col justify-between border p-6 text-start transition-transform duration-200 hover:-translate-y-1"
                style={{
                  backgroundColor: site.theme.surface,
                  borderColor: `${site.theme.ink}22`,
                  color: site.theme.ink,
                  borderRadius: sRadius,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center font-mono text-[13px] font-bold"
                      style={{
                        backgroundColor: site.theme.accent,
                        color: site.theme.dark ? '#0B0F14' : '#FFFFFF',
                        borderRadius: sRadius,
                      }}
                    >
                      {site.logoGlyph}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
                  </div>

                  <h3
                    className="mt-5 text-[21px] font-bold leading-[1.2] tracking-[-0.02em]"
                    style={{ fontFamily: site.theme.displayFont }}
                  >
                    {site.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.55] opacity-82">
                    {site.tagline}
                  </p>
                </div>

                <div className="mt-6">
                  <div
                    className="flex items-center justify-between border-t pt-3.5 text-[12px] opacity-75"
                    style={{ borderColor: `${site.theme.ink}1A` }}
                  >
                    <span>
                      {site.level} · {site.durationHours}h
                    </span>
                    <span className="font-mono tabular-nums">
                      {prog > 0 ? `${prog}%` : site.isNew ? 'Nouveau' : 'Ouvrir'}
                    </span>
                  </div>
                  {prog > 0 && (
                    <div className="mt-2 h-[3px] w-full" style={{ backgroundColor: `${site.theme.ink}1A` }}>
                      <div className="h-full" style={{ width: `${prog}%`, backgroundColor: site.theme.accent }} />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tracks, Practical Project & Resources */}
      <section
        className="mx-auto w-full max-w-[1440px] border-t px-5 py-16 md:px-10 lg:px-14"
        style={{ borderColor: `${theme.ink}18` }}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div
            className="border p-6"
            style={{ backgroundColor: theme.surface, borderColor: `${theme.ink}1C`, borderRadius: radius }}
          >
            <h3 className="text-[16px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Parcours recommandés
            </h3>
            <div className="mt-4 space-y-4">
              {academy.tracks.map((tr) => (
                <div key={tr.title} className="border-t pt-3" style={{ borderColor: `${theme.ink}14` }}>
                  <p className="text-[14px] font-semibold">{tr.title}</p>
                  <p className="mt-1 text-[13px] opacity-78">{tr.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="border p-6"
            style={{ backgroundColor: theme.surface, borderColor: `${theme.ink}1C`, borderRadius: radius }}
          >
            <h3 className="text-[16px] font-bold" style={{ fontFamily: theme.displayFont }}>
              Projet pratique phare
            </h3>
            <p className="mt-4 text-[14px] leading-[1.6] opacity-85">
              {academy.featuredProject}
            </p>
          </div>

          <div
            className="border p-6"
            style={{ backgroundColor: theme.surface, borderColor: `${theme.ink}1C`, borderRadius: radius }}
          >
            <h3 className="flex items-center gap-2 text-[16px] font-bold" style={{ fontFamily: theme.displayFont }}>
              <BookOpen className="h-4 w-4" style={{ color: theme.accent }} />
              <span>Ressources pédagogiques</span>
            </h3>
            <div className="mt-4 space-y-3">
              {academy.resources.map((res) => (
                <div key={res.title} className="border-t pt-3" style={{ borderColor: `${theme.ink}14` }}>
                  <p className="text-[14px] font-semibold">{res.title} <span className="font-normal opacity-60">· {res.format}</span></p>
                  <p className="mt-1 text-[13px] opacity-78">{res.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
