import assert from 'node:assert/strict';
import test from 'node:test';
import { BASE_ACADEMIES } from './academies.ts';
import { BASE_MINI_SITE_SEEDS } from './catalog.ts';
import {
  buildMiniSiteCurriculum,
  computeProgressPercent,
  filterMiniSites,
  resolveAcademies,
  resolveMiniSites,
  slugifyId,
} from './pedagogy.ts';

test('defines 15 distinct academies with unique ids and varied palettes', () => {
  assert.equal(BASE_ACADEMIES.length, 15);
  const ids = new Set(BASE_ACADEMIES.map((a) => a.id));
  assert.equal(ids.size, 15);
  const bgs = new Set(BASE_ACADEMIES.map((a) => a.theme.bg));
  assert.ok(bgs.size >= 14, 'academies should have distinct background palettes');
});

test('defines exactly 100 unique mini-sites across all 15 academies', () => {
  assert.equal(BASE_MINI_SITE_SEEDS.length, 100);
  const slugs = new Set(BASE_MINI_SITE_SEEDS.map((s) => s.slug));
  assert.equal(slugs.size, 100);
  const academyIds = new Set(BASE_ACADEMIES.map((a) => a.id));
  for (const seed of BASE_MINI_SITE_SEEDS) {
    assert.ok(academyIds.has(seed.academyId), `unknown academyId ${seed.academyId}`);
  }
});

test('resolves overrides cleanly without mutating sibling mini-sites', () => {
  const academies = resolveAcademies([]);
  const sites = resolveMiniSites(academies, [
    {
      id: 'prompt-engineering-lab',
      slug: 'prompt-engineering-lab',
      academyId: 'ai',
      title: 'Prompt Lab v2',
      tagline: 'Custom tagline',
      level: 'Avancé',
      durationHours: 20,
      status: 'draft',
      bg: '#111111',
      surface: '#222222',
      ink: '#FFFFFF',
      accent: '#FF5500',
      secondary: '#00AAFF',
      version: 2,
    },
  ]);

  const modified = sites.find((s) => s.id === 'prompt-engineering-lab');
  const sibling = sites.find((s) => s.id === 'ai-agents-studio');
  assert.equal(modified?.title, 'Prompt Lab v2');
  assert.equal(modified?.status, 'draft');
  assert.equal(modified?.theme.accent, '#FF5500');
  assert.equal(sibling?.status, 'published');
  assert.notEqual(sibling?.theme.accent, '#FF5500');
});

test('filterMiniSites filters by search query, academy, level, and tab', () => {
  const academies = resolveAcademies([]);
  const sites = resolveMiniSites(academies, []);

  const py = filterMiniSites(sites, { query: 'python' });
  assert.ok(py.length >= 2);

  const tradingAdv = filterMiniSites(sites, { academyId: 'trading', level: 'Avancé' });
  assert.ok(tradingAdv.every((s) => s.academyId === 'trading' && s.level === 'Avancé'));

  const popular = filterMiniSites(sites, { tab: 'popular' });
  assert.ok(popular[0].popularity >= popular[popular.length - 1].popularity);

  const recs = filterMiniSites(sites, { tab: 'recommended' });
  assert.ok(recs.length > 0 && recs.every((s) => s.isRecommended));
});

test('computeProgressPercent clamps cleanly and weights quiz completion', () => {
  assert.equal(
    computeProgressPercent({
      completedLessons: 0,
      totalLessons: 5,
      completedExercises: 0,
      totalExercises: 2,
      completedProjectSteps: 0,
      totalProjectSteps: 4,
      quizPassed: false,
    }),
    0
  );
  assert.equal(
    computeProgressPercent({
      completedLessons: 5,
      totalLessons: 5,
      completedExercises: 2,
      totalExercises: 2,
      completedProjectSteps: 4,
      totalProjectSteps: 4,
      quizPassed: true,
    }),
    100
  );
});

test('buildMiniSiteCurriculum generates valid modules, quiz, project for every site', () => {
  const academies = resolveAcademies([]);
  const sites = resolveMiniSites(academies, []);
  const map = new Map(academies.map((a) => [a.id, a]));
  for (const site of sites) {
    const bundle = buildMiniSiteCurriculum(site, map.get(site.academyId)!);
    assert.ok(bundle.totalLessons >= 5);
    assert.ok(bundle.quiz.length >= 3);
    assert.ok(bundle.project.steps.length >= 4);
  }
});

test('slugifyId normalizes French accents and spaces', () => {
  assert.equal(slugifyId('Intelligence Artificielle & IA!'), 'intelligence-artificielle-ia');
});
