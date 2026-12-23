import React, { useEffect, useRef, useState } from 'react';
import {
  LOGO_COLOR_ROOMS,
  MULTILINGUAL_WORDS,
} from '../data/designSystem';
import {
  computeCardTilt,
  nextCycleIndex,
} from '../utils/motion';
import {
  usePrefersReducedMotion,
  useRevealOnScroll,
  useSmoothParallax,
} from '../hooks/useMotion';
import { WiseDebitCard, WiseLogo, WiseSansWord } from './WiseBrand';

/**
 * Band 1: Full-viewport Powder Sky (#99CDD8) hero with monumental stacked WISE / DESIGN type
 * and silky damped scroll parallax.
 */
export const HeroSection: React.FC = () => {
  const { sectionRef, targetRef } = useSmoothParallax(120, {
    mode: 'top',
    smoothing: 0.085,
    scaleRange: 0.04,
  });

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Wise Design Hero"
      className="relative flex min-h-[calc(100svh-72px)] w-full flex-col items-center justify-center overflow-hidden bg-[#99CDD8] px-4 pb-20 pt-12 md:min-h-[calc(100vh-80px)] md:px-10 md:pb-28"
    >
      <h1 className="sr-only">Wise Design</h1>
      <div
        ref={targetRef}
        className="flex w-full max-w-[1220px] flex-col items-center justify-center gap-[clamp(14px,2.2vw,30px)] will-change-transform"
      >
        <div className="anim-hero-line-1 flex justify-center">
          <WiseSansWord
            word="WISE"
            color="#3c463d"
            tracking={9}
            className="h-[clamp(66px,15.5vw,210px)] w-auto max-w-[92vw]"
          />
        </div>
        <div className="anim-hero-line-2 flex justify-center">
          <WiseSansWord
            word="DESIGN"
            color="#3c463d"
            tracking={9}
            className="h-[clamp(66px,15.5vw,210px)] w-auto max-w-[92vw]"
          />
        </div>
      </div>
    </section>
  );
};

/**
 * Band 2: White editorial pause — "Made for the [世界 / mundo / દુનિયા / world / monde]"
 * with unhurried, fluid vertical crossfade.
 */
export const MultilingualSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { ref, visible } = useRevealOnScroll(0.18);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => {
        setPrevIndex(current);
        return nextCycleIndex(current, MULTILINGUAL_WORDS.length);
      });
    }, 2100);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (prevIndex === null) return;
    const timeout = window.setTimeout(() => setPrevIndex(null), 640);
    return () => window.clearTimeout(timeout);
  }, [prevIndex]);

  const activeWord = MULTILINGUAL_WORDS[index];
  const exitingWord = prevIndex !== null ? MULTILINGUAL_WORDS[prevIndex] : null;

  const fontClassMap = {
    'font-inter': 'font-[family-name:var(--font-inter)]',
    'font-zen': 'font-[family-name:var(--font-zen-kaku-gothic-new)]',
    'font-gujarati': 'font-[family-name:var(--font-gujarati)]',
  } as const;

  return (
    <section
      id="multilingual"
      aria-label="Made for the world"
      className="flex min-h-[92vh] w-full items-center justify-center bg-white px-6 py-36 md:min-h-[108vh] md:py-52"
    >
      <div
        ref={ref}
        className={`reveal-block ${visible ? 'is-visible' : ''} inline-flex flex-wrap items-baseline justify-center gap-x-[0.26em] text-center text-[clamp(2rem,4.6vw,3.75rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-[#3c463d]`}
      >
        <span className="whitespace-nowrap">Made for the</span>
        <span
          className="relative inline-grid h-[1.28em] place-items-center overflow-hidden align-baseline"
          aria-live="polite"
        >
          {exitingWord && !reducedMotion && (
            <span
              key={`exit-${exitingWord.lang}-${prevIndex}`}
              className={`anim-word-exit col-start-1 row-start-1 whitespace-nowrap ${fontClassMap[exitingWord.fontClass]}`}
              lang={exitingWord.lang}
              aria-hidden="true"
            >
              {exitingWord.word}
            </span>
          )}
          <span
            key={`enter-${activeWord.lang}-${index}`}
            className={`${reducedMotion ? '' : 'anim-word-enter'} col-start-1 row-start-1 whitespace-nowrap ${fontClassMap[activeWord.fontClass]}`}
            lang={activeWord.lang}
          >
            {activeWord.word}
          </span>
        </span>
      </div>
    </section>
  );
};

/**
 * Band 3: Full-bleed video replacement — pure white page with floating notched Powder Sky Wise card,
 * damped scroll parallax, and silky 3D tilt following pointer movement.
 */
export const CardShowcaseSection: React.FC = () => {
  const { sectionRef, targetRef } = useSmoothParallax(92, {
    mode: 'center',
    smoothing: 0.08,
    scaleRange: 0.03,
  });
  const cardInnerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const node = cardInnerRef.current;
    if (!node) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const { rotateX, rotateY } = computeCardTilt(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
      10
    );
    node.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handlePointerLeave = () => {
    const node = cardInnerRef.current;
    if (!node) return;
    node.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section
      id="card-showcase"
      ref={sectionRef}
      aria-label="Wise card showcase"
      data-media-slot="video-white-page"
      className="relative flex min-h-[100vh] w-full items-center justify-center overflow-hidden border-y border-[#657166]/12 bg-white px-6 py-32 md:min-h-[118vh]"
    >
      <div
        ref={targetRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex w-full max-w-[460px] items-center justify-center py-12 will-change-transform md:max-w-[540px]"
        style={{ perspective: '1200px' }}
      >
        <div className={`w-full ${reducedMotion ? '' : 'anim-card-float'}`}>
          <div
            ref={cardInnerRef}
            className="w-full will-change-transform"
            style={{
              transform: 'rotateX(0deg) rotateY(0deg)',
              transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              transformStyle: 'preserve-3d',
            }}
          >
            <WiseDebitCard className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Band 4: Full-bleed color-changing Wise logo room with silky crossfades
 * (cycles Olive Slate/Cream Peach, Powder Sky/Slate Ink, Blush Clay/Slate Ink, Mist Mint/Olive Slate, Sage Stone/Slate Ink).
 */
export const LogoColorRoomSection: React.FC = () => {
  const [roomIndex, setRoomIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (paused || reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoomIndex((current) => nextCycleIndex(current, LOGO_COLOR_ROOMS.length));
    }, 2200);

    return () => window.clearInterval(interval);
  }, [paused, reducedMotion]);

  const activeRoom = LOGO_COLOR_ROOMS[roomIndex];

  const handleStepRoom = () => {
    setRoomIndex((current) => nextCycleIndex(current, LOGO_COLOR_ROOMS.length));
  };

  return (
    <section
      id="logo-rooms"
      aria-label="Wise brand color transitions"
      className="relative flex min-h-[96vh] w-full items-center justify-center overflow-hidden md:min-h-[112vh]"
      style={{
        backgroundColor: activeRoom.bg,
        transition: 'background-color 680ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <button
        type="button"
        onClick={handleStepRoom}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-label={`Wise color room: ${activeRoom.name}. Click to cycle colorway.`}
        className="group flex h-full min-h-[96vh] w-full cursor-pointer items-center justify-center px-6 py-32 focus-visible:outline-offset-[-6px] md:min-h-[112vh]"
      >
        <div
          key={activeRoom.id}
          className={`${reducedMotion ? '' : 'anim-logo-pop'} w-[82%] max-w-[920px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]`}
        >
          <WiseLogo
            color={activeRoom.fg}
            className="block h-auto w-full"
            title={`Wise logo on ${activeRoom.name}`}
          />
        </div>
      </button>
    </section>
  );
};

/**
 * Band 5: "REAL TO RIO" on Olive Slate (#657166) with Cream Peach (#FDE8D3) type,
 * smooth parallax frame, and a pure white rectangular photo frame on the right.
 */
export const RealToRioSection: React.FC = () => {
  const { ref, visible } = useRevealOnScroll(0.14);
  const { sectionRef, targetRef } = useSmoothParallax(46, {
    mode: 'center',
    smoothing: 0.085,
  });

  return (
    <section
      id="real-to-rio"
      ref={sectionRef}
      aria-label="Real To Rio"
      className="w-full overflow-hidden bg-[#657166] px-6 py-24 md:px-14 md:py-36 lg:px-20 lg:py-44"
    >
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch gap-12 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-14 lg:gap-20"
      >
        <div
          className={`reveal-block ${visible ? 'is-visible' : ''} flex flex-col justify-start pt-2`}
        >
          <h2 className="sr-only">Real To Rio</h2>
          <div className="flex flex-col items-start gap-[clamp(10px,1.4vw,18px)]">
            <WiseSansWord
              word="REAL"
              color="#FDE8D3"
              tracking={6}
              className="h-[clamp(58px,6.8vw,96px)] w-auto max-w-full"
            />
            <WiseSansWord
              word="TO"
              color="#FDE8D3"
              tracking={6}
              className="h-[clamp(58px,6.8vw,96px)] w-auto max-w-full"
            />
            <WiseSansWord
              word="RIO"
              color="#FDE8D3"
              tracking={6}
              className="h-[clamp(58px,6.8vw,96px)] w-auto max-w-full"
            />
          </div>
        </div>

        {/* Pure white rectangular frame replacing the photograph */}
        <div ref={targetRef} className="w-full will-change-transform">
          <div
            data-media-slot="photo-white-frame"
            aria-label="White photo frame"
            className={`reveal-block reveal-delay-1 ${visible ? 'is-visible' : ''} aspect-[4/3] w-full bg-white md:aspect-auto md:min-h-[620px] lg:min-h-[760px]`}
          />
        </div>
      </div>
    </section>
  );
};

/**
 * Band 6: "REAL FAST" on Blush Clay (#F3C3B2) with a pure white rectangular photo frame
 * on the left, smooth parallax, and stacked Slate Ink (#3c463d) display type on the right.
 */
export const RealFastSection: React.FC = () => {
  const { ref, visible } = useRevealOnScroll(0.14);
  const { sectionRef, targetRef } = useSmoothParallax(46, {
    mode: 'center',
    smoothing: 0.085,
  });

  return (
    <section
      id="real-fast"
      ref={sectionRef}
      aria-label="Real Fast"
      className="w-full overflow-hidden bg-[#F3C3B2] px-6 py-24 md:px-14 md:py-36 lg:px-20 lg:py-44"
    >
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch gap-12 md:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] md:gap-14 lg:gap-20"
      >
        {/* Pure white rectangular frame replacing the photograph */}
        <div ref={targetRef} className="w-full will-change-transform">
          <div
            data-media-slot="photo-white-frame"
            aria-label="White photo frame"
            className={`reveal-block ${visible ? 'is-visible' : ''} aspect-[4/3] w-full bg-white md:aspect-auto md:min-h-[620px] lg:min-h-[760px]`}
          />
        </div>

        <div
          className={`reveal-block reveal-delay-1 ${visible ? 'is-visible' : ''} flex flex-col justify-center md:pl-4 lg:pl-8`}
        >
          <h2 className="sr-only">Real Fast</h2>
          <div className="flex flex-col items-start gap-[clamp(10px,1.4vw,18px)]">
            <WiseSansWord
              word="REAL"
              color="#3c463d"
              tracking={6}
              className="h-[clamp(58px,6.8vw,96px)] w-auto max-w-full"
            />
            <WiseSansWord
              word="FAST"
              color="#3c463d"
              tracking={6}
              className="h-[clamp(58px,6.8vw,96px)] w-auto max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Band 7: White editorial statement — "Made for people doing money differently".
 */
export const DifferentlySection: React.FC = () => {
  const { ref, visible } = useRevealOnScroll(0.18);

  return (
    <section
      id="differently"
      aria-label="Made for people doing money differently"
      className="flex min-h-[86vh] w-full items-center justify-center bg-white px-6 py-36 md:min-h-[100vh] md:py-48"
    >
      <h2
        ref={ref}
        className={`reveal-block ${visible ? 'is-visible' : ''} max-w-[780px] text-balance text-center text-[clamp(2rem,4.5vw,3.625rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#3c463d]`}
      >
        Made for people doing
        <br />
        money differently
      </h2>
    </section>
  );
};

/**
 * Band 8: Extended full-bleed 50/50 split pure white frames (replacing the phone photo & subway poster).
 */
export const SplitShowcaseSection: React.FC = () => {
  const { ref, visible } = useRevealOnScroll(0.1);

  return (
    <section
      id="split-showcase"
      ref={ref}
      aria-label="Split showcase frames"
      className="grid w-full grid-cols-1 border-t border-[#657166]/15 bg-white md:grid-cols-2"
    >
      <div
        data-media-slot="photo-white-frame-left"
        aria-label="Left white photo frame"
        className={`reveal-block ${visible ? 'is-visible' : ''} min-h-[480px] w-full border-b border-[#657166]/15 bg-white md:min-h-[760px] md:border-b-0 md:border-r lg:min-h-[900px]`}
      />
      <div
        data-media-slot="video-white-page-right"
        aria-label="Right white page frame"
        className={`reveal-block reveal-delay-1 ${visible ? 'is-visible' : ''} min-h-[480px] w-full bg-white md:min-h-[760px] lg:min-h-[900px]`}
      />
    </section>
  );
};

/**
 * Band 9 (Extended room for upcoming elements):
 * Mist Mint (#DAEBE3) specimen room with Olive Slate (#657166) display type and a pure white frame.
 */
export const ForestSpecimenSection: React.FC = () => {
  const { ref, visible } = useRevealOnScroll(0.12);
  const { sectionRef, targetRef } = useSmoothParallax(42, {
    mode: 'center',
    smoothing: 0.085,
  });

  return (
    <section
      id="forest-room"
      ref={sectionRef}
      aria-label="Wise Sans showcase room"
      className="w-full overflow-hidden bg-[#DAEBE3] px-6 py-28 md:px-14 md:py-40 lg:px-20 lg:py-48"
    >
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch gap-12 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:gap-14 lg:gap-20"
      >
        <div
          className={`reveal-block ${visible ? 'is-visible' : ''} flex flex-col justify-center`}
        >
          <h2 className="sr-only">Wise Sans</h2>
          <div className="flex flex-col items-start gap-[clamp(12px,1.6vw,22px)]">
            <WiseSansWord
              word="WISE"
              color="#657166"
              tracking={7}
              className="h-[clamp(62px,7.8vw,112px)] w-auto max-w-full"
            />
            <WiseSansWord
              word="SANS"
              color="#657166"
              tracking={7}
              className="h-[clamp(62px,7.8vw,112px)] w-auto max-w-full"
            />
          </div>
        </div>

        <div ref={targetRef} className="w-full will-change-transform">
          <div
            data-media-slot="photo-white-frame-forest"
            aria-label="White photo frame"
            className={`reveal-block reveal-delay-1 ${visible ? 'is-visible' : ''} aspect-[4/3] w-full bg-white md:aspect-auto md:min-h-[600px] lg:min-h-[720px]`}
          />
        </div>
      </div>
    </section>
  );
};

/**
 * Band 10 (Extended room for upcoming elements):
 * Pure white full-bleed blank page ready for an upcoming video or editorial feature.
 */
export const OpenWhitePageSection: React.FC = () => {
  return (
    <section
      id="open-white-page"
      aria-label="White page canvas"
      data-media-slot="video-white-page-extended"
      className="min-h-[90vh] w-full border-b border-[#657166]/12 bg-white md:min-h-[110vh]"
    />
  );
};

/**
 * Band 11 (Extended room for upcoming elements):
 * Sage Stone (#CFD6C4) asymmetric mosaic room holding two pure white frames.
 */
export const PapayaMosaicSection: React.FC = () => {
  const { ref, visible } = useRevealOnScroll(0.12);

  return (
    <section
      id="papaya-mosaic"
      aria-label="Sage Stone showcase room"
      className="w-full bg-[#CFD6C4] px-6 py-28 md:px-14 md:py-40 lg:px-20 lg:py-48"
    >
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:gap-12 lg:gap-16"
      >
        <div
          data-media-slot="photo-white-frame-mosaic-left"
          aria-label="Wide white photo frame"
          className={`reveal-block ${visible ? 'is-visible' : ''} min-h-[380px] w-full bg-white md:min-h-[680px] lg:min-h-[780px]`}
        />
        <div
          data-media-slot="photo-white-frame-mosaic-right"
          aria-label="Tall white photo frame"
          className={`reveal-block reveal-delay-2 ${visible ? 'is-visible' : ''} min-h-[380px] w-full bg-white md:min-h-[680px] lg:min-h-[780px]`}
        />
      </div>
    </section>
  );
};

/**
 * Band 12 (Extended room for upcoming elements):
 * Olive Slate (#657166) full-width gallery room framing a generous pure white canvas.
 */
export const CrimsonCanvasSection: React.FC = () => {
  const { ref, visible } = useRevealOnScroll(0.12);

  return (
    <section
      id="crimson-room"
      aria-label="Olive Slate showcase room"
      className="w-full bg-[#657166] px-6 py-28 md:px-14 md:py-40 lg:px-20 lg:py-48"
    >
      <div ref={ref} className="mx-auto w-full max-w-[1440px]">
        <div
          data-media-slot="video-white-page-crimson"
          aria-label="Wide white canvas frame"
          className={`reveal-block ${visible ? 'is-visible' : ''} min-h-[420px] w-full bg-white md:min-h-[700px] lg:min-h-[820px]`}
        />
      </div>
    </section>
  );
};

/**
 * Closing Cream Peach (#FDE8D3) band.
 */
export const BottomSplitSection: React.FC = () => {
  return (
    <div className="w-full">
      <SplitShowcaseSection />
      <ForestSpecimenSection />
      <OpenWhitePageSection />
      <PapayaMosaicSection />
      <CrimsonCanvasSection />
      <footer
        aria-label="Cream Peach accent band"
        className="h-[140px] w-full bg-[#FDE8D3] md:h-[200px]"
      />
    </div>
  );
};
