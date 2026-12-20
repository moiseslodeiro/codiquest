import { describe, expect, it } from 'vitest';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectDocsLinkViolations, collectModulePageViolations } from '../lib/content-check.js';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

describe('content checks', () => {
  it('has no broken links or images in README and docs', () => {
    expect(collectDocsLinkViolations(repoRoot)).toEqual([]);
  });

  it('has a page file for every local page listed in module metadata', () => {
    expect(collectModulePageViolations(repoRoot)).toEqual([]);
  });
});
