import { describe, expect, it } from 'vitest';
import {
  findLevelIndex,
  findLevelIndexBySlug,
  resolveLevelIndex,
  resolveNextLevelHref,
  resolvePreviousLevelHref
} from '../navigation.js';

const levels = [
  { page: 'index' },
  { page: 'intro', title: 'Intro' },
  { page: 'basic/hello', title: 'Hello' },
  { module: 'other', page: 'start', title: 'External' },
  { question: 0, title: 'Question' }
];

describe('findLevelIndexBySlug', () => {
  it('returns the index of a level with an exact page slug', () => {
    expect(findLevelIndexBySlug(levels, 'basic/hello')).toBe(2);
  });

  it('returns -1 when no level matches the slug', () => {
    expect(findLevelIndexBySlug(levels, 'missing')).toBe(-1);
  });
});

describe('findLevelIndex', () => {
  it('joins page and subpage when looking up a subpage level', () => {
    expect(findLevelIndex(levels, 'basic', 'hello')).toBe(2);
  });

  it('looks up a top-level page when no subpage is given', () => {
    expect(findLevelIndex(levels, 'intro')).toBe(1);
  });
});

describe('resolveLevelIndex', () => {
  it('resolves a slug page id through the levels array', () => {
    expect(resolveLevelIndex(levels, 'intro')).toBe(1);
  });

  it('resolves a numeric page id as the level index', () => {
    expect(resolveLevelIndex(levels, '2')).toBe(2);
  });
});

describe('resolveNextLevelHref', () => {
  it('returns the next page slug from a top-level page', () => {
    expect(resolveNextLevelHref(levels, 'intro')).toBe('basic/hello');
  });

  it('returns a relative page path when the current level is a subpage', () => {
    const subpageLevels = [{ page: 'index' }, { page: 'basic/hello' }, { page: 'next' }];
    expect(resolveNextLevelHref(subpageLevels, 'basic', 'hello')).toBe('../next');
  });

  it('returns a relative module path when the next level points to another module', () => {
    const moduleLevels = [{ page: 'index' }, { module: 'other' }];
    expect(resolveNextLevelHref(moduleLevels, 'index')).toBe('../other');
  });

  it('returns the next numeric index when the next level has no page or module', () => {
    const questionLevels = [{ page: 'index' }, { question: 0 }];
    expect(resolveNextLevelHref(questionLevels, 'index')).toBe(1);
  });

  it('returns undefined when the current level is the last one', () => {
    expect(resolveNextLevelHref(levels, '4')).toBeUndefined();
  });

  it('treats a numeric level id as the current level index', () => {
    expect(resolveNextLevelHref(levels, '1')).toBe('basic/hello');
  });
});

describe('resolvePreviousLevelHref', () => {
  it('returns null for the first level and the index immediately after it', () => {
    expect(resolvePreviousLevelHref(levels, 1, 'mod')).toBeNull();
  });

  it('returns an absolute module page path when the previous level points to another module', () => {
    expect(resolvePreviousLevelHref(levels, 4, 'mod')).toBe('/other/start');
  });

  it('returns an absolute page path when the previous level has a page', () => {
    expect(resolvePreviousLevelHref(levels, 2, 'mod')).toBe('/mod/intro');
  });

  it('returns the previous numeric index when the previous level has no page', () => {
    const numericLevels = [{ page: 'index' }, { question: 0 }, { page: 'next' }];
    expect(resolvePreviousLevelHref(numericLevels, 2, 'mod')).toBe('/mod/1');
  });
});
