import test from 'node:test';
import assert from 'node:assert/strict';
import {
  nextCycleIndex,
  clamp,
  lerp,
  computeCardTilt,
  computeScrollProgress,
  computePageProgress,
  computeHorizontalDrift,
} from './motion';
import {
  ACADEMY_FAMILY_META,
  AMBITION_PROFILE_IDS,
  DISCIPLINE_UNIVERSE_META,
  MINI_SITE_CONCEPT_META,
  PALETTE,
  SECTION_THEMES,
  SKILL_TRACK_META,
  WORLD_CHAPTER_THEMES,
} from '../data/academyData';
import { LANGUAGES } from '../i18n/types';
import { LOCALES_A } from '../i18n/localesA';
import { LOCALES_B } from '../i18n/localesB';
import { WORLD_CHAPTERS_A } from '../i18n/worldChaptersA';
import { WORLD_CHAPTERS_B } from '../i18n/worldChaptersB';

test('nextCycleIndex wraps cleanly', () => {
  assert.equal(nextCycleIndex(0, 4), 1);
  assert.equal(nextCycleIndex(3, 4), 0);
  assert.equal(nextCycleIndex(-1, 4), 0);
  assert.equal(nextCycleIndex(0, 0), 0);
});

test('clamp and lerp behave accurately', () => {
  assert.equal(clamp(12, 0, 10), 10);
  assert.equal(clamp(-2, 0, 10), 0);
  assert.equal(lerp(0, 100, 0.25), 25);
  assert.equal(lerp(10, 50, 2), 50);
});

test('computeCardTilt centers at zero and respects maxDeg', () => {
  assert.deepEqual(computeCardTilt(150, 100, 300, 200, 8), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeCardTilt(300, 0, 300, 200, 8), { rotateX: 8, rotateY: 8 });
});

test('computeScrollProgress and computePageProgress return 0..1', () => {
  assert.equal(computeScrollProgress(900, 600, 900), 0);
  assert.equal(computeScrollProgress(-600, 600, 900), 1);
  assert.equal(computePageProgress(0, 4000, 900), 0);
  assert.equal(computePageProgress(3100, 4000, 900), 1);
  assert.equal(computePageProgress(1550, 4000, 900), 0.5);
});

test('computeHorizontalDrift centers around 0', () => {
  assert.equal(computeHorizontalDrift(0.5, 80, 1), 0);
  assert.equal(computeHorizontalDrift(1, 80, 1), 40);
  assert.equal(computeHorizontalDrift(0, 80, -1), 40);
});

test('ACADEMY ELEVATE defines 12 sections and exact uploaded botanical palette', () => {
  assert.equal(SECTION_THEMES.length, 12);
  assert.equal(PALETTE.deepPine, '#28332B');
  assert.equal(PALETTE.mossOlive, '#53634C');
  assert.equal(PALETTE.sageHerb, '#879477');
  assert.equal(PALETTE.lichenSand, '#B8B99A');
  assert.equal(PALETTE.warmLinen, '#E1D8BC');
  assert.equal(PALETTE.softParchment, '#F7F1E5');
});

test('all core content metadata collections match expected sizes', () => {
  assert.equal(ACADEMY_FAMILY_META.length, 6);
  assert.equal(DISCIPLINE_UNIVERSE_META.length, 6);
  assert.equal(AMBITION_PROFILE_IDS.length, 6);
  assert.equal(SKILL_TRACK_META.length, 5);
  assert.equal(MINI_SITE_CONCEPT_META.length, 4);
});

test('all multilingual locale packs are complete and match data collections', () => {
  const allLocales = { ...LOCALES_A, ...LOCALES_B };
  assert.equal(LANGUAGES.length, 10);
  const arMeta = LANGUAGES.find((l) => l.code === 'ar');
  assert.equal(arMeta?.dir, 'rtl');

  for (const lang of LANGUAGES) {
    const pack = allLocales[lang.code];
    assert.ok(pack, `Missing locale pack for ${lang.code}`);
    assert.ok(pack.seoTitle.length > 0);
    assert.ok(pack.nav.explore.length > 0);
    assert.equal(pack.s02.words.length, 4);
    assert.equal(pack.s03.universes.length, 6);
    assert.equal(pack.s04.satellites.length, 4);
    assert.equal(pack.s05.features.length, 3);
    assert.equal(pack.s06.tracks.length, 5);
    assert.equal(pack.s07.pillars.length, 4);
    assert.equal(pack.s08.profiles.length, 6);
    assert.equal(pack.s09.items.length, 6);
    assert.equal(pack.s10.concepts.length, 4);
    assert.equal(pack.mockups.excelCells.length, 16);
    assert.equal(pack.mockups.aiSteps.length, 3);
    assert.equal(pack.mockups.bizRows.length, 3);
    // Ensure nav/footer copy never advertises the language count
    assert.ok(!/10/.test(pack.nav.languageAria));
    assert.ok(!/10/.test(pack.footer.about));
    // Ensure section kickers have no numeric prefix (e.g. "01 / ", "12 / ")
    const kickers = [
      pack.s01.kicker, pack.s02.kicker, pack.s03.kicker, pack.s04.kicker,
      pack.s05.kicker, pack.s06.kicker, pack.s07.kicker, pack.s08.kicker,
      pack.s09.kicker, pack.s10.kicker, pack.s11.kicker, pack.s12.kicker,
    ];
    for (const k of kickers) {
      assert.ok(!/^\d{2}\s*\//.test(k), `Unexpected numeric prefix in kicker: ${k}`);
    }
  }
});

test('L’UNIVERS manifesto defines 12 unnumbered chapters across all languages with varied transitions', () => {
  assert.equal(WORLD_CHAPTER_THEMES.length, 12);
  const allowedColors = new Set<string>(Object.values(PALETTE));
  const uniqueTransitions = new Set(WORLD_CHAPTER_THEMES.map((t) => t.transition));
  assert.equal(uniqueTransitions.size, 6);

  for (const theme of WORLD_CHAPTER_THEMES) {
    assert.ok(allowedColors.has(theme.bg), `Off-palette bg: ${theme.bg}`);
    assert.ok(allowedColors.has(theme.ink), `Off-palette ink: ${theme.ink}`);
    assert.ok(allowedColors.has(theme.accent), `Off-palette accent: ${theme.accent}`);
  }

  const allWorld = { ...WORLD_CHAPTERS_A, ...WORLD_CHAPTERS_B };
  for (const lang of LANGUAGES) {
    const entry = allWorld[lang.code];
    assert.ok(entry, `Missing world chapters for ${lang.code}`);
    assert.equal(entry.chapters.length, 12);
    for (const ch of entry.chapters) {
      assert.ok(ch.title.length > 0);
      assert.ok(ch.body.length > 0);
      assert.ok(!/^\d{1,2}\s*[—–\-/.]/.test(ch.title), `Unexpected numeric prefix in chapter title: ${ch.title}`);
    }
  }
});

