import type { SearchEntry } from '../data/designSystem';

export function nextCycleIndex(current: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  const normalized = ((current % length) + length) % length;
  return (normalized + 1) % length;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * clamp(factor, 0, 1);
}

export function computeCardTilt(
  pointerX: number,
  pointerY: number,
  width: number,
  height: number,
  maxDeg = 10
): { rotateX: number; rotateY: number } {
  if (width <= 0 || height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const normX = clamp(pointerX / width - 0.5, -0.5, 0.5);
  const normY = clamp(pointerY / height - 0.5, -0.5, 0.5);
  return {
    rotateX: Number((-normY * maxDeg * 2).toFixed(2)),
    rotateY: Number((normX * maxDeg * 2).toFixed(2)),
  };
}

export function computeScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  const total = rectHeight + viewportHeight;
  if (total <= 0) {
    return 0;
  }
  return clamp((viewportHeight - rectTop) / total, 0, 1);
}

export function filterSearchEntries(entries: SearchEntry[], query: string): SearchEntry[] {
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) {
    return entries.slice(0, 8);
  }
  return entries.filter((entry) => {
    const haystack = [entry.title, entry.category, entry.detail, entry.value ?? '']
      .join(' ')
      .toLowerCase();
    return haystack.includes(cleaned);
  });
}
