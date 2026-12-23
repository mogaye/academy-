import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import {
  ACADEMY_FAMILY_META,
  AMBITION_PROFILE_IDS,
  MINI_SITE_CONCEPT_META,
  NAV_LINKS,
} from '../data/academyData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  usePrefersReducedMotion,
  useRevealOnScroll,
  useSmoothParallax,
} from '../hooks/useMotion';
import { nextCycleIndex } from '../utils/motion';
import { AcademyLogo } from './AcademyBrand';
import { ConceptCanvas } from './MiniSiteMockups';

/**
 * SECTION 07 — THE FREEDOM (Lichen Sand #B8B99A)
 * Spacious editorial split: monumental left copy + stepped progression artwork right.
 */
export const FreedomSection: React.FC = () => {
  const { t } = useLanguage();
  const { ref, visible } = useRevealOnScroll(0.14);
  const { sectionRef, targetRef } = useSmoothParallax(42, { mode: 'center', smoothing: 0.085 });

  return (
    <section
      id="freedom"
      ref={sectionRef}
      aria-label={t.s07.kicker}
      className="w-full overflow-hidden bg-[#B8B99A] px-5 py-28 text-[#28332B] md:px-10 md:py-40 lg:px-14"
    >
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-16 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:items-center"
      >
        <div>
          <p
            className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#28332B]/78`}
          >
            {t.s07.kicker}
          </p>
          <h2
            className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-5 text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold leading-[1.08] tracking-[-0.04em]`}
          >
            {t.s07.title[0]}
            <br />
            {t.s07.title[1]}
            <br />
            {t.s07.title[2]}
          </h2>
          <p
            className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} font-display mt-8 text-[17px] font-bold tracking-[0.02em]`}
          >
            {t.s07.sub}
          </p>
        </div>

        {/* Stepped progression visual (right column) */}
        <div ref={targetRef} className="space-y-4 will-change-transform">
          {t.s07.pillars.map((pillar, i) => (
            <div
              key={i}
              className={`reveal-block ${visible ? 'is-visible' : ''} reveal-delay-${i + 1} border border-[#28332B]/22 bg-[#F7F1E5] p-6 md:p-7`}
              style={{ marginInlineStart: `min(${i * 22}px, 12vw)` }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[20px] font-bold tracking-[-0.02em]">
                  {pillar.title}
                </h3>
                <span className="font-mono text-[12px] text-[#53634C]" dir="ltr">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.55] text-[#28332B]/84">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 08 — THE PEOPLE (Soft Parchment #F7F1E5)
 * Editorial typographic list with interactive profile preview.
 */
export const PeopleSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { ref, visible } = useRevealOnScroll(0.14);

  const selected = t.s08.profiles[selectedIdx] ?? t.s08.profiles[0];

  return (
    <section
      id="people"
      aria-label={t.s08.kicker}
      className="w-full bg-[#F7F1E5] px-5 py-28 text-[#28332B] md:px-10 md:py-40 lg:px-14"
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px]">
        <p
          className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]`}
        >
          {t.s08.kicker}
        </p>
        <h2
          className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-5 text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]`}
        >
          {t.s08.title}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-[#28332B]/18 pt-10 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)] lg:gap-16">
          {/* Interactive monumental profile list */}
          <div className="flex flex-col items-start gap-2">
            {t.s08.profiles.map((profile, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={AMBITION_PROFILE_IDS[idx]}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => setSelectedIdx(idx)}
                  className={`font-display cursor-pointer text-start text-[clamp(1.65rem,3.8vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.03em] transition-all duration-300 ${
                    isSelected
                      ? 'translate-x-2 text-[#28332B] opacity-100 rtl:-translate-x-2'
                      : 'text-[#28332B]/32 hover:text-[#28332B]/72'
                  }`}
                >
                  {isSelected && (
                    <span className="me-3 inline-block h-[0.22em] w-[0.6em] align-middle bg-[#879477]" />
                  )}
                  {profile.label}
                </button>
              );
            })}
          </div>

          {/* Active profile editorial detail */}
          <div className="flex flex-col justify-between border-t border-[#28332B]/18 pt-8 lg:border-s lg:border-t-0 lg:ps-12 lg:pt-2">
            <div key={AMBITION_PROFILE_IDS[selectedIdx]} className="anim-room-pop">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#53634C]">
                {selected.label}
              </p>
              <h3 className="font-display mt-4 text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.2] tracking-[-0.025em]">
                {selected.headline}
              </h3>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#28332B]/84">
                {selected.description}
              </p>
            </div>
            <div className="mt-10 border-t border-[#28332B]/16 pt-4 text-[13px]">
              <span className="text-[#53634C]">{t.s08.relevantLabel} </span>
              <span className="font-semibold text-[#28332B]">{selected.academies}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 09 — THE ACADEMIES (Warm Linen #E1D8BC)
 * Signature color-room cycling transition stage cycling through botanical tones.
 */
export const AcademiesSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const { ref, visible } = useRevealOnScroll(0.12);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((curr) => nextCycleIndex(curr, ACADEMY_FAMILY_META.length));
    }, 3600);
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion]);

  const activeMeta = ACADEMY_FAMILY_META[activeIndex];
  const activeCopy = t.s09.items[activeIndex];

  return (
    <section
      id="academies"
      aria-label={t.s09.kicker}
      className="w-full bg-[#E1D8BC] px-5 py-28 text-[#28332B] md:px-10 md:py-40 lg:px-14"
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
          <div>
            <p
              className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]`}
            >
              {t.s09.kicker}
            </p>
            <h2
              className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-5 text-[clamp(2.2rem,5.8vw,4.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]`}
            >
              {t.s09.title[0]}
              <br />
              {t.s09.title[1]}
            </h2>
          </div>
          <p className="max-w-[38ch] text-[15px] leading-[1.55] text-[#28332B]/84">{t.s09.sub}</p>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:gap-10"
        >
          {/* Left: Academy index rows */}
          <div className="divide-y divide-[#28332B]/22 border-y border-[#28332B]/22">
            {ACADEMY_FAMILY_META.map((meta, idx) => {
              const copy = t.s09.items[idx];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start transition-all duration-300 ${
                    isActive ? 'ps-3 opacity-100' : 'opacity-68 hover:ps-2 hover:opacity-100'
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] opacity-65" dir="ltr">
                      {meta.code}
                    </span>
                    <h3
                      dir="ltr"
                      className="font-display text-start text-[clamp(1.2rem,2.1vw,1.7rem)] font-extrabold tracking-[-0.025em]"
                    >
                      {copy.name}
                    </h3>
                    <p className="mt-0.5 text-[13px] opacity-82">{copy.focus}</p>
                  </div>
                  <span
                    className="h-3.5 w-3.5 shrink-0 border border-[#28332B] transition-colors"
                    style={{ backgroundColor: isActive ? meta.bg : 'transparent' }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Signature full-color transition room preview */}
          <div
            className="flex min-h-[420px] flex-col justify-between border border-[#28332B]/20 p-8 md:min-h-[500px] md:p-12 lg:sticky lg:top-[108px] lg:self-start"
            style={{
              backgroundColor: activeMeta.bg,
              color: activeMeta.ink,
              transition:
                'background-color 620ms cubic-bezier(0.22, 1, 0.36, 1), color 620ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="flex items-center justify-between border-b border-current/22 pb-4 text-[12px] font-medium uppercase tracking-[0.1em]">
              <span>
                {t.s09.academyLabel} {activeMeta.code}
              </span>
              <span dir="ltr">AE.</span>
            </div>

            <div key={activeMeta.id} className="anim-room-pop my-10">
              <p
                dir="ltr"
                className="font-display text-start text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[0.98] tracking-[-0.04em]"
              >
                {activeCopy.name}
              </p>
              <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.6] opacity-88">
                {activeCopy.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-current/22 pt-5 text-[12px] font-semibold uppercase tracking-[0.06em]">
              {activeCopy.topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 10 — THE DISCOVERY (Soft Parchment #F7F1E5)
 * Asymmetric editorial showcase of concrete mini-site concept previews.
 */
export const DiscoverySection: React.FC<{ onSelectConceptIndex: (idx: number) => void }> = ({
  onSelectConceptIndex,
}) => {
  const { t } = useLanguage();
  const { ref, visible } = useRevealOnScroll(0.1);

  return (
    <section
      id="discover"
      aria-label={t.s10.kicker}
      className="w-full bg-[#F7F1E5] px-5 py-28 text-[#28332B] md:px-10 md:py-40 lg:px-14"
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-[#28332B]/18 pb-12 md:flex-row md:items-end">
          <div>
            <p
              className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]`}
            >
              {t.s10.kicker}
            </p>
            <h2
              className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-5 text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold leading-[1.08] tracking-[-0.04em]`}
            >
              {t.s10.title[0]}
              <br />
              {t.s10.title[1]}
            </h2>
          </div>
          <p className="max-w-[38ch] text-[15px] leading-[1.6] text-[#28332B]/84">{t.s10.sub}</p>
        </div>

        {/* Asymmetric editorial stagger */}
        <div className="mt-14 space-y-12 md:mt-20 md:space-y-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            {MINI_SITE_CONCEPT_META.slice(0, 2).map((meta, idx) => {
              const concept = t.s10.concepts[idx];
              return (
                <div
                  key={meta.id}
                  className={`reveal-block ${visible ? 'is-visible' : ''} reveal-delay-${idx + 1} ${
                    idx === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-16'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectConceptIndex(idx)}
                    className="group block w-full cursor-pointer text-start"
                  >
                    <div className="overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                      <ConceptCanvas
                        meta={meta}
                        academy={concept.academy}
                        domain={concept.domain}
                        status={t.s10.conceptBadge}
                      />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#28332B]/18 pb-4">
                      <div>
                        <h3 className="font-display text-[21px] font-bold tracking-[-0.02em]">
                          {concept.title}
                        </h3>
                        <p className="mt-1 text-[14px] text-[#53634C]">{concept.summary}</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            {MINI_SITE_CONCEPT_META.slice(2, 4).map((meta, idx) => {
              const globalIdx = idx + 2;
              const concept = t.s10.concepts[globalIdx];
              return (
                <div
                  key={meta.id}
                  className={`reveal-block ${visible ? 'is-visible' : ''} reveal-delay-${idx + 1} ${
                    idx === 0 ? 'md:col-span-5 md:mt-10' : 'md:col-span-7'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectConceptIndex(globalIdx)}
                    className="group block w-full cursor-pointer text-start"
                  >
                    <div className="overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                      <ConceptCanvas
                        meta={meta}
                        academy={concept.academy}
                        domain={concept.domain}
                        status={t.s10.conceptBadge}
                      />
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#28332B]/18 pb-4">
                      <div>
                        <h3 className="font-display text-[21px] font-bold tracking-[-0.02em]">
                          {concept.title}
                        </h3>
                        <p className="mt-1 text-[14px] text-[#53634C]">{concept.summary}</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 11 — THE FUTURE (Deep Pine #28332B, dark room)
 * Cinematic dark editorial room with subtle geometric elevation rings.
 */
export const FutureSection: React.FC = () => {
  const { t } = useLanguage();
  const { ref, visible } = useRevealOnScroll(0.14);

  return (
    <section
      id="future"
      data-dark-room="true"
      aria-label={t.s11.kicker}
      className="relative flex min-h-[96vh] w-full items-center overflow-hidden bg-[#28332B] px-5 py-28 text-[#F7F1E5] md:px-10 md:py-40 lg:px-14"
    >
      {/* Subtle geometric horizon rings */}
      <div
        aria-hidden="true"
        className="anim-ring-pulse pointer-events-none absolute -end-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full border border-[#879477]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-12 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-[#E1D8BC]/18"
      />

      <div ref={ref} className="relative z-10 mx-auto w-full max-w-[1440px]">
        <p
          className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B8B99A]`}
        >
          {t.s11.kicker}
        </p>

        <h2
          className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-6 text-[clamp(2.5rem,7vw,6.2rem)] font-extrabold leading-[1.08] tracking-[-0.04em]`}
        >
          {t.s11.titleLine1}
          <br />
          {t.s11.titleLine2Prefix}{' '}
          <span className="text-[#E1D8BC]">{t.s11.titleLine2Accent}</span>
        </h2>

        <p
          className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} font-display mt-10 text-[clamp(1.2rem,2.2vw,1.75rem)] font-semibold text-[#B8B99A]`}
        >
          {t.s11.sub}
        </p>

        <p
          className={`reveal-block reveal-delay-3 ${visible ? 'is-visible' : ''} mt-6 max-w-[54ch] text-[17px] leading-[1.68] text-[#F7F1E5]/82`}
        >
          {t.s11.body}
        </p>
      </div>
    </section>
  );
};

/**
 * SECTION 12 — THE BEGINNING (Moss Olive #53634C) + Sober Footer (Deep Pine #28332B)
 */
export const BeginningSection: React.FC<{ onNavigate: (id: string) => void }> = ({
  onNavigate,
}) => {
  const { t } = useLanguage();
  const { ref, visible } = useRevealOnScroll(0.14);

  return (
    <>
      <section
        id="beginning"
        data-dark-room="true"
        aria-label={t.s12.kicker}
        className="w-full bg-[#53634C] px-5 py-28 text-[#F7F1E5] md:px-10 md:py-40 lg:px-14"
      >
        <div ref={ref} className="mx-auto w-full max-w-[1440px]">
          <p
            className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E1D8BC]`}
          >
            {t.s12.kicker}
          </p>

          <h2
            className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-6 text-[clamp(2.3rem,6.4vw,5.5rem)] font-extrabold leading-[1.08] tracking-[-0.04em]`}
          >
            {t.s12.title[0]}
            <br />
            {t.s12.title[1]}
          </h2>

          <div
            className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} mt-12 flex flex-col items-start justify-between gap-8 border-t border-[#F7F1E5]/24 pt-10 md:flex-row md:items-end`}
          >
            <div>
              <p className="text-[19px] font-medium text-[#F7F1E5]/92">{t.s12.sub}</p>
              <div className="mt-5" dir="ltr">
                <AcademyLogo className="text-[clamp(1.25rem,2.4vw,1.8rem)]" color="#F7F1E5" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('academies')}
              className="inline-flex h-[54px] cursor-pointer items-center gap-2.5 bg-[#F7F1E5] px-7 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#28332B] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>{t.s12.cta}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </section>

      <footer
        data-dark-room="true"
        className="w-full bg-[#28332B] px-5 py-16 text-[#F7F1E5] md:px-10 md:py-20 lg:px-14"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="grid grid-cols-1 gap-10 border-b border-[#F7F1E5]/16 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div dir="ltr">
                <AcademyLogo className="text-[20px]" color="#F7F1E5" />
              </div>
              <p className="mt-4 max-w-[38ch] text-[14px] leading-[1.6] text-[#F7F1E5]/74">
                {t.footer.about}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8B99A]">
                {t.footer.navTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id)}
                      className="cursor-pointer text-[#F7F1E5]/80 transition-colors hover:text-[#F7F1E5]"
                    >
                      {t.nav[link.key]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8B99A]">
                {t.footer.legalTitle}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#F7F1E5]/74">
                {t.footer.legalBody}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('identity')}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 border border-[#F7F1E5]/28 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F7F1E5] transition-colors hover:bg-[#F7F1E5] hover:text-[#28332B]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>{t.footer.backToTop}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-8 text-[12px] text-[#F7F1E5]/65 sm:flex-row">
            <span>{t.footer.rights}</span>
            <span>{t.footer.tagline}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
