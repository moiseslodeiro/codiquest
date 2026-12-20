import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function read(relativePath) {
  return readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8');
}

describe('UI regression styles', () => {
  it('prevents page-level horizontal scrolling', () => {
    const css = read('../../../app.css');

    expect(css).toContain('overflow-x: clip');
  });

  it('keeps code line numbers sticky and scrolling on the mockup container', () => {
    for (const file of ['../Code.svelte', '../File.svelte']) {
      const source = read(file);

      expect(source).toContain('position: sticky');
      expect(source).toContain(':global(.line-number)');
      expect(source).not.toMatch(/pre\s*\{[^}]*overflow-x:\s*auto/s);
    }
  });
});
