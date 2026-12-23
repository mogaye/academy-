import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  EXPERIENCE_FEATURE_IDS,
  PALETTE,
  SKILL_TRACK_META,
  type ExperienceFeatureId,
} from '../data/academyData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  useHorizontalScrollDrift,
  usePrefersReducedMotion,
  useRevealOnScroll,
  useSmoothParallax,
} from '../hooks/useMotion';
import { computeCardTilt, nextCycleIndex } from '../utils/motion';
import { AcademyLogo } from './AcademyBrand';
export { WorldSection } from './WorldSection';

/**
 * SECTION 01 — THE IDENTITY (Lichen Sand #B8B99A)
 * Monumental full-width ACADEMY / ELEVATE. typography with staged clip-path entrance
 * and damped vertical scroll parallax.
 */
export const IdentitySection: React.FC<{ onScrollNext: () => void }> = ({ onScrollNext }) => {
  const { t } = useLanguage();
  const { sectionRef, targetRef } = useSmoothParallax(110, {
    mode: 'top',
    smoothing: 0.085,
    scaleRange: 0.045,
  });

  return (
    <section
      id="identity"
      ref={sectionRef}
      aria-label={t.s01.kicker}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#B8B99A] px-5 pb-10 pt-[96px] text-[#28332B] md:px-10 md:pb-14 md:pt-[118px] lg:px-14"
    >
      {/* Top quiet micro-index */}
      <div className="anim-hero-sig mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-[#28332B]/20 pb-4 text-[12px] font-medium uppercase tracking-[0.12em]">
        <span>{t.s01.kicker}</span>
        <span className="text-end">{t.s01.taglineTop}</span>
      </div>

      {/* Monumental centered brand display */}
      <div
        ref={targetRef}
        className="mx-auto my-auto flex w-full max-w-[1440px] flex-col items-start py-12 will-change-transform md:py-16"
      >
        <h1
          dir="ltr"
          className="font-display w-full text-start font-extrabold uppercase leading-[0.88] tracking-[-0.052em] text-[#28332B]"
        >
          <span className="anim-hero-line-1 block text-[clamp(3.2rem,14.8vw,13.6rem)]">
            ACADEMY
          </span>
          <span className="anim-hero-line-2 block text-[clamp(3.2rem,14.8vw,13.6rem)]">
            ELEVATE<span className="text-[#53634C]">.</span>
          </span>
        </h1>

        <div className="mt-8 grid w-full grid-cols-1 gap-6 border-t border-[#28332B]/24 pt-6 md:mt-12 md:grid-cols-2 md:items-end">
          <p
            dir="ltr"
            className="anim-hero-sig font-display text-start text-[clamp(1.05rem,1.8vw,1.45rem)] font-bold tracking-[0.04em] uppercase"
          >
            {t.s01.signature}
          </p>
          <p className="anim-hero-desc max-w-[44ch] text-[clamp(1rem,1.4vw,1.18rem)] leading-[1.5] text-[#28332B]/88 md:justify-self-end md:text-end">
            {t.s01.desc}
          </p>
        </div>
      </div>

      {/* Subtle scroll anchor */}
      <div className="anim-hero-desc mx-auto flex w-full max-w-[1440px] items-center justify-between pt-4">
        <span className="text-[12px] uppercase tracking-[0.1em] text-[#28332B]/78">
          {t.s01.portal}
        </span>
        <button
          type="button"
          onClick={onScrollNext}
          aria-label={t.s01.scroll}
          className="inline-flex cursor-pointer items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] transition-opacity hover:opacity-70"
        >
          <span>{t.s01.scroll}</span>
          <ArrowDown className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </section>
  );
};

/**
 * SECTION 02 — THE VISION (Soft Parchment #F7F1E5)
 * Preserves the signature vertical word-cycling crossfade.
 */
export const VisionSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { ref, visible } = useRevealOnScroll(0.18);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((curr) => {
        setPrevIndex(curr);
        return nextCycleIndex(curr, t.s02.words.length);
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [t.s02.words.length]);

  useEffect(() => {
    if (prevIndex === null) return;
    const timeout = window.setTimeout(() => setPrevIndex(null), 640);
    return () => window.clearTimeout(timeout);
  }, [prevIndex]);

  const activeWord = t.s02.words[index % t.s02.words.length];
  const exitingWord =
    prevIndex !== null ? t.s02.words[prevIndex % t.s02.words.length] : null;

  return (
    <section
      id="vision"
      aria-label={t.s02.kicker}
      className="flex min-h-[96vh] w-full flex-col justify-center bg-[#F7F1E5] px-5 py-28 text-[#28332B] md:px-10 md:py-40 lg:px-14"
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px]">
        <p
          className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]`}
        >
          {t.s02.kicker}
        </p>

        <h2
          className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-6 text-[clamp(2.3rem,7.2vw,6.4rem)] font-extrabold leading-[1.04] tracking-[-0.04em]`}
        >
          <span className="block">{t.s02.prefix}</span>
          <span
            className="relative inline-grid h-[1.18em] overflow-hidden align-top text-[#28332B]"
            aria-live="polite"
          >
            {exitingWord && !reducedMotion && (
              <span
                key={`exit-${lang}-${prevIndex}`}
                className="anim-word-exit col-start-1 row-start-1 whitespace-nowrap opacity-60"
                aria-hidden="true"
              >
                {exitingWord}
              </span>
            )}
            <span
              key={`enter-${lang}-${index}`}
              className={`${reducedMotion ? '' : 'anim-word-enter'} col-start-1 row-start-1 whitespace-nowrap border-b-[4px] border-[#879477] pb-1`}
            >
              {activeWord}
            </span>
          </span>
        </h2>

        <div
          className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} mt-14 grid grid-cols-1 gap-8 border-t border-[#28332B]/18 pt-10 md:mt-20 md:grid-cols-12`}
        >
          <p className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-bold leading-[1.2] tracking-[-0.025em] md:col-span-5">
            {t.s02.sub}
          </p>
          <div className="space-y-4 text-[17px] leading-[1.65] text-[#28332B]/84 md:col-span-6 md:col-start-7">
            <p>{t.s02.p1}</p>
            <p>{t.s02.p2}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 04 — THE CONCEPT (Soft Parchment #F7F1E5)
 * Architectural hub composition connecting the central AE. portal mark
 * to 4 independent mini-site worlds via SVG hairlines.
 */
export const ConceptSection: React.FC = () => {
  const { t } = useLanguage();
  const { ref, visible } = useRevealOnScroll(0.14);

  const satelliteWorlds = [
    {
      id: 'ai-node',
      title: 'ai.elevate',
      domain: t.s04.satellites[0],
      bg: PALETTE.lichenSand,
      ink: PALETTE.deepPine,
      pos: 'md:col-start-1 md:row-start-1',
    },
    {
      id: 'design-node',
      title: 'design.elevate',
      domain: t.s04.satellites[1],
      bg: PALETTE.warmLinen,
      ink: PALETTE.deepPine,
      pos: 'md:col-start-3 md:row-start-1',
    },
    {
      id: 'office-node',
      title: 'office.elevate',
      domain: t.s04.satellites[2],
      bg: PALETTE.mossOlive,
      ink: PALETTE.softParchment,
      pos: 'md:col-start-1 md:row-start-3',
    },
    {
      id: 'business-node',
      title: 'business.elevate',
      domain: t.s04.satellites[3],
      bg: PALETTE.deepPine,
      ink: PALETTE.softParchment,
      pos: 'md:col-start-3 md:row-start-3',
    },
  ];

  return (
    <section
      id="concept"
      aria-label={t.s04.kicker}
      className="w-full bg-[#F7F1E5] px-5 py-28 text-[#28332B] md:px-10 md:py-40 lg:px-14"
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-[#28332B]/18 pb-10 md:flex-row md:items-end">
          <div>
            <p
              className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]`}
            >
              {t.s04.kicker}
            </p>
            <h2
              className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-5 text-[clamp(2.2rem,5.8vw,4.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]`}
            >
              {t.s04.title[0]}
              <br />
              {t.s04.title[1]}
            </h2>
          </div>
          <p
            className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} max-w-[38ch] text-[16px] leading-[1.6] text-[#28332B]/84`}
          >
            {t.s04.desc}
          </p>
        </div>

        {/* Orbital Portal Diagram */}
        <div className="relative mt-16 md:mt-20">
          {/* Desktop hairline connector cross */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          >
            <line x1="200" y1="85" x2="500" y2="250" stroke={PALETTE.deepPine} strokeOpacity="0.22" strokeWidth="1.2" />
            <line x1="800" y1="85" x2="500" y2="250" stroke={PALETTE.deepPine} strokeOpacity="0.22" strokeWidth="1.2" />
            <line x1="200" y1="415" x2="500" y2="250" stroke={PALETTE.deepPine} strokeOpacity="0.22" strokeWidth="1.2" />
            <line x1="800" y1="415" x2="500" y2="250" stroke={PALETTE.deepPine} strokeOpacity="0.22" strokeWidth="1.2" />
            <circle cx="500" cy="250" r="140" fill="none" stroke={PALETTE.sageHerb} strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 6" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-[1fr_minmax(240px,300px)_1fr] md:grid-rows-[auto_1fr_auto] md:items-center md:gap-8">
            {satelliteWorlds.map((sat, i) => (
              <div
                key={sat.id}
                className={`reveal-block ${visible ? 'is-visible' : ''} reveal-delay-${(i % 4) + 1} ${sat.pos} flex flex-col justify-between border border-[#28332B]/20 p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1`}
                style={{
                  backgroundColor: sat.bg,
                  color: sat.ink,
                }}
              >
                <div className="flex items-center justify-between border-b border-current/20 pb-3 text-[11px] uppercase tracking-[0.08em]">
                  <span className="font-mono" dir="ltr">
                    {sat.title}
                  </span>
                  <span>{t.s04.miniSiteBadge}</span>
                </div>
                <p className="font-display mt-8 text-[20px] font-bold tracking-[-0.02em]">
                  {sat.domain}
                </p>
              </div>
            ))}

            {/* Central Portal Core */}
            <div className="anim-float-soft flex aspect-square flex-col items-center justify-center border-2 border-[#28332B] bg-[#F7F1E5] p-8 text-center md:col-start-2 md:row-start-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#53634C]">
                {t.s04.portalLabel}
              </span>
              <span dir="ltr">
                <AcademyLogo compact className="mt-3 text-[52px]" />
              </span>
              <span
                dir="ltr"
                className="mt-3 text-[12px] font-medium tracking-[0.04em] text-[#28332B]/78"
              >
                ACADEMY ELEVATE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * SECTION 05 — THE EXPERIENCE (Moss Olive #53634C, dark room)
 * Two-column editorial split with interactive 3D-tilting mini-site universe preview.
 */
export const ExperienceSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const { ref, visible } = useRevealOnScroll(0.14);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !tiltRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const { rotateX, rotateY } = computeCardTilt(
      e.clientX - rect.left,
      e.clientY - rect.top,
      rect.width,
      rect.height,
      7
    );
    tiltRef.current.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handlePointerLeave = () => {
    if (!tiltRef.current) return;
    tiltRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  const accentBars = [PALETTE.sageHerb, PALETTE.lichenSand, PALETTE.warmLinen];
  const activeFeature = t.s05.features[activeIdx] ?? t.s05.features[0];
  const activeAccent = accentBars[activeIdx] ?? PALETTE.sageHerb;
  const activeId: ExperienceFeatureId = EXPERIENCE_FEATURE_IDS[activeIdx] ?? 'identity';

  return (
    <section
      id="experience"
      data-dark-room="true"
      aria-label={t.s05.kicker}
      className="w-full bg-[#53634C] px-5 py-28 text-[#F7F1E5] md:px-10 md:py-40 lg:px-14"
    >
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:items-center lg:gap-16"
      >
        {/* Left: Copy + Interactive mode selector */}
        <div>
          <p
            className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#E1D8BC]`}
          >
            {t.s05.kicker}
          </p>
          <h2
            className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-5 text-[clamp(2.2rem,5.2vw,4.3rem)] font-extrabold leading-[1.08] tracking-[-0.04em]`}
          >
            {t.s05.title[0]}
            <br />
            {t.s05.title[1]}
          </h2>
          <p
            className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} mt-6 text-[18px] font-medium text-[#F7F1E5]/90`}
          >
            {t.s05.sub}
          </p>

          <div className="mt-10 divide-y divide-[#F7F1E5]/22 border-y border-[#F7F1E5]/22">
            {t.s05.features.map((feat, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={EXPERIENCE_FEATURE_IDS[idx]}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-start transition-opacity hover:opacity-100"
                >
                  <div>
                    <p
                      className={`font-display text-[17px] font-bold tracking-[-0.015em] ${
                        isSelected ? 'opacity-100' : 'opacity-68'
                      }`}
                    >
                      {feat.title}
                    </p>
                    {isSelected && (
                      <p className="anim-fade-in mt-2 max-w-[46ch] text-[15px] leading-[1.55] text-[#F7F1E5]/84">
                        {feat.detail}
                      </p>
                    )}
                  </div>
                  <span
                    className={`mt-1 h-2.5 w-2.5 shrink-0 transition-transform duration-300 ${
                      isSelected ? 'scale-100 bg-[#E1D8BC]' : 'scale-75 border border-[#F7F1E5]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive 3D tilting learning interface frame */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="w-full"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={tiltRef}
            className="border border-[#28332B]/25 bg-[#F7F1E5] p-6 text-[#28332B] will-change-transform md:p-9"
            style={{
              transform: 'rotateX(0deg) rotateY(0deg)',
              transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="flex items-center justify-between border-b border-[#28332B]/16 pb-4 text-[11px] font-semibold uppercase tracking-[0.08em]">
              <span>{activeFeature.universe}</span>
              <span className="font-display font-extrabold" dir="ltr">
                AE.
              </span>
            </div>

            <div key={activeId} className="anim-room-pop mt-6">
              <div className="mb-6 h-2 w-full" style={{ backgroundColor: activeAccent }} />
              <h3 className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
                {activeFeature.previewTitle}
              </h3>

              <div className="mt-8 space-y-3">
                {activeFeature.items.map((line, i) => (
                  <div
                    key={`${activeId}-${i}`}
                    className="flex items-center gap-4 border border-[#28332B]/16 bg-[#E1D8BC]/35 px-4 py-4 text-[14px]"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#53634C]" dir="ltr">
                      0{i + 1}
                    </span>
                    <span className="font-medium">{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface SkillTrackRowProps {
  direction: 1 | -1;
  index: number;
  label: string;
  detail: string;
  disciplines: string;
}

const SkillTrackRow: React.FC<SkillTrackRowProps> = ({
  direction,
  index,
  label,
  detail,
  disciplines,
}) => {
  const rowRef = useHorizontalScrollDrift(56, direction, 0.085);

  return (
    <div className="border-t border-[#28332B]/20 py-7 md:py-9">
      <div
        ref={rowRef}
        className="flex flex-col justify-between gap-3 will-change-transform md:flex-row md:items-baseline"
      >
        <div className="flex items-baseline gap-4 md:gap-6">
          <span className="font-mono text-[12px] text-[#53634C]" dir="ltr">
            0{index + 1}
          </span>
          <span className="font-display text-[clamp(1.75rem,4.5vw,3.9rem)] font-extrabold leading-none tracking-[-0.035em]">
            {label}
          </span>
        </div>
        <div className="ps-8 md:ps-0 md:text-end">
          <p className="text-[14px] font-semibold text-[#28332B]">{detail}</p>
          <p className="mt-0.5 text-[13px] text-[#28332B]/74">{disciplines}</p>
        </div>
      </div>
    </div>
  );
};

/**
 * SECTION 06 — THE SKILLS (Warm Linen #E1D8BC)
 * Dynamic kinetic horizontal-drift typography rows.
 */
export const SkillsSection: React.FC = () => {
  const { t } = useLanguage();
  const { ref, visible } = useRevealOnScroll(0.14);

  return (
    <section
      id="skills"
      aria-label={t.s06.kicker}
      className="w-full overflow-hidden bg-[#E1D8BC] px-5 py-28 text-[#28332B] md:px-10 md:py-40 lg:px-14"
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 pb-14 md:grid-cols-12 md:items-end md:pb-16">
          <div className="md:col-span-8">
            <p
              className={`reveal-block ${visible ? 'is-visible' : ''} text-[12px] font-semibold uppercase tracking-[0.12em] text-[#53634C]`}
            >
              {t.s06.kicker}
            </p>
            <h2
              className={`reveal-mask reveal-delay-1 ${visible ? 'is-visible' : ''} font-display mt-5 text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]`}
            >
              {t.s06.title}
            </h2>
          </div>
          <p
            className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} text-[16px] leading-[1.55] text-[#28332B]/82 md:col-span-4 md:justify-self-end md:text-end`}
          >
            {t.s06.sub}
          </p>
        </div>

        <div className="border-b border-[#28332B]/20">
          {SKILL_TRACK_META.map((meta, idx) => {
            const track = t.s06.tracks[idx];
            return (
              <SkillTrackRow
                key={meta.id}
                direction={meta.direction}
                index={idx}
                label={track.label}
                detail={track.detail}
                disciplines={track.disciplines}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
