import { afterEach, describe, expect, it } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  levelsMetaContent,
  questionsMetaContent,
  readLevelsMeta,
  readQuestionsMeta,
  writeLevelsMeta,
  writeQuestionsMeta
} from '../manifest.js';

let folder;

afterEach(() => {
  if (folder) rmSync(folder, { recursive: true, force: true });
  folder = undefined;
});

describe('manifest metadata', () => {
  it('serializes levels metadata as stable JSON', () => {
    const levels = [{ page: 'index' }, { page: 'intro', title: 'Intro' }];
    expect(levelsMetaContent(levels)).toBe(
      '{\n  "levels": [\n    {\n      "page": "index"\n    },\n    {\n      "page": "intro",\n      "title": "Intro"\n    }\n  ]\n}\n'
    );
  });

  it('serializes questions metadata with the question count', () => {
    expect(questionsMetaContent(3)).toBe('{\n  "count": 3\n}\n');
  });

  it('writes and reads levels metadata for a module folder', async () => {
    folder = mkdtempSync(join(tmpdir(), 'codiquest-meta-'));
    const levels = [{ page: 'index' }];

    await writeLevelsMeta(folder, levels);

    expect(readLevelsMeta(folder)).toEqual(levels);
  });

  it('writes and reads questions metadata for a module folder', async () => {
    folder = mkdtempSync(join(tmpdir(), 'codiquest-meta-'));

    await writeQuestionsMeta(folder, 2);

    expect(readQuestionsMeta(folder)).toBe(2);
  });

  it('returns null when a metadata file is missing', () => {
    folder = mkdtempSync(join(tmpdir(), 'codiquest-meta-'));
    expect(readLevelsMeta(folder)).toBeNull();
    expect(readQuestionsMeta(folder)).toBeNull();
  });
});
