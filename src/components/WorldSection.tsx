import React, { useEffect, useState } from 'react';
import { DISCIPLINE_UNIVERSE_META, WORLD_CHAPTER_THEMES } from '../data/academyData';
import { useLanguage } from '../i18n/LanguageContext';
import { WORLD_CHAPTERS_A } from '../i18n/worldChaptersA';
import { WORLD_CHAPTERS_B } from '../i18n/worldChaptersB';
import {
  useHorizontalScrollDrift,
  usePrefersReducedMotion,
  useRevealOnScroll,
} from '../hooks/useMotion';
import { nextCycleIndex } from '../utils/motion';
import { UniverseWindow } from './MiniSiteMockups';

const ALL_WORLD_CHAPTERS = {
  ...WORLD_CHAPTERS_A,
  ...WORLD_CHAPTERS_B,
};

const AUTO_ADVANCE_MS = 6200;

/**
 * L'UNIVERS — Purely automatic editorial manifesto stage cycling through 12
 * unnumbered chapters with 6 distinct rotating transition choreographies and
 * shifting botanical color rooms, without manual controls or progress indicators.
 */
export const WorldSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const { ref, visible } = useRevealOnScroll(0.12);
  const topRowRef = useHorizontalScrollDrift(84, -1, 0.085);
  const bottomRowRef = useHorizontalScrollDrift(84, 1, 0.085);

  const worldCopy = ALL_WORLD_CHAPTERS[lang];
  const chapters = worldCopy.chapters;
  const total = chapters.length;
  const currentIdx = activeIdx % total;
  const activeChapter = chapters[currentIdx];
  const activeTheme = WORLD_CHAPTER_THEMES[currentIdx];

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((curr) => nextCycleIndex(curr, total));
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion, total]);

  const transitionClass = reducedMotion ? '' : `chap-${activeTheme.transition}`;

  const combined = DISCIPLINE_UNIVERSE_META.map((uMeta, idx) => ({
    meta: uMeta,
    copy: t.s03.universes[idx],
  }));
  const firstRow = combined.slice(0, 3);
  const secondRow = combined.slice(3, 6);

  return (
    <section
      id="world"
      aria-label={t.s03.kicker}
      data-dark-room={activeTheme.dark ? 'true' : 'false'}
      className="w-full overflow-hidden py-24 md:py-36 transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        backgroundColor: activeTheme.bg,
        color: activeTheme.ink,
      }}
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Quiet header line */}
        <div
          className="border-b pb-5"
          style={{ borderColor: `${activeTheme.ink}22` }}
        >
          <p
            className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.14em] opacity-80`}
          >
            {t.s03.kicker}
          </p>
        </div>

        {/* Purely automatic animated manifesto stage */}
        <div className="relative flex min-h-[380px] flex-col justify-between py-12 md:min-h-[430px] md:py-16">
          {/* Decorative subtle accent bar tied to current theme */}
          <div
            aria-hidden="true"
            className="mb-8 h-[3px] w-16 transition-colors duration-700"
            style={{ backgroundColor: activeTheme.accent }}
          />

          <div
            key={`${lang}-${activeTheme.id}`}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12"
            aria-live="polite"
          >
            <h2
              className={`${transitionClass} font-display text-[clamp(2.15rem,5.8vw,4.9rem)] font-extrabold leading-[1.06] tracking-[-0.04em] lg:col-span-7`}
            >
              {activeChapter.title}
            </h2>

            <p
              className={`${transitionClass} chap-body-delay max-w-[46ch] text-[clamp(1.02rem,1.45vw,1.2rem)] leading-[1.68] opacity-88 lg:col-span-5 lg:justify-self-end`}
            >
              {activeChapter.body}
            </p>
          </div>

          {/* Quiet brand signature at foot of manifesto */}
          <div
            className="mt-14 flex flex-col items-start justify-between gap-2 border-t pt-5 sm:flex-row sm:items-baseline"
            style={{ borderColor: `${activeTheme.ink}1E` }}
          >
            <p className="font-display text-[15px] font-bold tracking-[-0.015em]">
              {worldCopy.signatureLine}
            </p>
            <p dir="ltr" className="text-[13px] italic opacity-78">
              {worldCopy.signatureSub}
            </p>
          </div>
        </div>
      </div>

      {/* Unnumbered horizontal drifting mini-site previews */}
      <div className="mt-10 space-y-6 md:mt-16 md:space-y-8">
        <div
          ref={topRowRef}
          className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-5 px-5 will-change-transform md:grid-cols-3 md:gap-6 md:px-10"
        >
          {firstRow.map(({ meta: uMeta, copy }) => (
            <div key={uMeta.id}>
              <UniverseWindow
                meta={uMeta}
                title={copy.title}
                subtitle={copy.subtitle}
                modules={copy.modules}
              />
            </div>
          ))}
        </div>

        <div
          ref={bottomRowRef}
          className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-5 px-5 will-change-transform md:grid-cols-3 md:gap-6 md:px-10"
        >
          {secondRow.map(({ meta: uMeta, copy }) => (
            <div key={uMeta.id}>
              <UniverseWindow
                meta={uMeta}
                title={copy.title}
                subtitle={copy.subtitle}
                modules={copy.modules}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
