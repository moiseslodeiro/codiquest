import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const domainDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const domainFiles = readdirSync(domainDir).filter((file) => file.endsWith('.js'));

const forbiddenImports = [
  /from ['"]svelte/,
  /from ['"]\$app/,
  /from ['"]\$lib\/(components|templates|services|utils|partials)/
];

function findBoundaryViolations(files) {
  const violations = [];
  for (const file of files) {
    const source = readFileSync(join(domainDir, file), 'utf-8');
    for (const pattern of forbiddenImports) {
      if (pattern.test(source)) {
        violations.push(`${file} imports ${pattern}`);
      }
    }
  }
  return violations;
}

describe('domain layer boundaries', () => {
  it('has at least one domain module to check', () => {
    expect(domainFiles.length).toBeGreaterThan(0);
  });

  it('does not import framework or presentation code', () => {
    expect(findBoundaryViolations(domainFiles)).toEqual([]);
  });
});
