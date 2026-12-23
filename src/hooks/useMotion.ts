import { useEffect, useRef, useState } from 'react';
import {
  computeHorizontalDrift,
  computePageProgress,
  computeScrollProgress,
  lerp,
} from '../utils/motion';

export function useRevealOnScroll(threshold = 0.14) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Silky damped requestAnimationFrame scroll parallax (vertical + optional scale).
 * Mutates element transform directly for 60fps zero-rerender fluidity.
 */
export function useSmoothParallax(
  distancePx: number,
  options?: { mode?: 'center' | 'top'; smoothing?: number; scaleRange?: number }
) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const target = targetRef.current;
    if (!target || reducedMotion) {
      if (target) target.style.transform = '';
      return;
    }

    const mode = options?.mode ?? 'center';
    const smoothing = options?.smoothing ?? 0.095;
    const scaleRange = options?.scaleRange ?? 0;

    let currentY = 0;
    let currentScale = 1;
    let targetY = 0;
    let targetScale = 1;
    let rafId = 0;
    let running = false;

    const computeTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (mode === 'top') {
        const scrolled = Math.max(0, -rect.top);
        const progress = Math.min(scrolled / Math.max(rect.height, 1), 1);
        targetY = progress * distancePx;
        targetScale = 1 - progress * scaleRange;
      } else {
        const progress = computeScrollProgress(rect.top, rect.height, window.innerHeight);
        targetY = (progress - 0.5) * -distancePx;
        targetScale = 1 + (0.5 - Math.abs(progress - 0.5)) * scaleRange;
      }
    };

    const tick = () => {
      currentY = lerp(currentY, targetY, smoothing);
      currentScale = lerp(currentScale, targetScale, smoothing);

      if (scaleRange > 0) {
        target.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`;
      } else {
        target.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(currentY - targetY) > 0.08 ||
        Math.abs(currentScale - targetScale) > 0.0004
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const schedule = () => {
      computeTarget();
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentY = targetY;
    currentScale = targetScale;
    target.style.transform =
      scaleRange > 0
        ? `translate3d(0, ${currentY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`
        : `translate3d(0, ${currentY.toFixed(2)}px, 0)`;

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [distancePx, options?.mode, options?.scaleRange, options?.smoothing, reducedMotion]);

  return { sectionRef, targetRef };
}

/**
 * Horizontal scroll-linked drift for kinetic typography rows and universe layers.
 */
export function useHorizontalScrollDrift(
  amplitudePx: number,
  direction: 1 | -1 = 1,
  smoothing = 0.09
) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = rowRef.current;
    if (!node || reducedMotion) {
      if (node) node.style.transform = '';
      return;
    }

    let currentX = 0;
    let targetX = 0;
    let rafId = 0;
    let running = false;

    const computeTarget = () => {
      const rect = node.getBoundingClientRect();
      const progress = computeScrollProgress(rect.top, rect.height, window.innerHeight);
      targetX = computeHorizontalDrift(progress, amplitudePx, direction);
    };

    const tick = () => {
      currentX = lerp(currentX, targetX, smoothing);
      node.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
      if (Math.abs(currentX - targetX) > 0.08) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const schedule = () => {
      computeTarget();
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentX = targetX;
    node.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [amplitudePx, direction, smoothing, reducedMotion]);

  return rowRef;
}

/**
 * Tracks normalized scroll progress (0..1) and active section id for the adaptive header.
 */
export function useScrollNavigation(sectionIds: string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'identity');
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const progress = computePageProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const probeY = 92;
      let matched = sectionIds[0] ?? 'identity';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          matched = id;
          break;
        }
      }
      setActiveId(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return { activeId, progressBarRef };
}
