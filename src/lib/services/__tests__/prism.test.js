import { describe, expect, it } from 'vitest';
import { decodeHtmlEntities, highlightCode, removeSharedIndentation } from '../prism.js';

describe('removeSharedIndentation', () => {
  it('removes the common leading spaces while keeping relative indentation', () => {
    expect(removeSharedIndentation(['  const a = 1;', '    const b = 2;'])).toEqual([
      'const a = 1;',
      '  const b = 2;'
    ]);
  });

  it('ignores blank lines when computing the common indentation', () => {
    expect(removeSharedIndentation(['', '  a', ''])).toEqual(['', 'a', '']);
  });

  it('returns lines unchanged when all are empty', () => {
    expect(removeSharedIndentation(['', ''])).toEqual(['', '']);
  });
});

describe('decodeHtmlEntities', () => {
  it('decodes numeric and named entities', () => {
    expect(decodeHtmlEntities('&#123;a&#125; &lt;b&gt;')).toBe('{a} <b>');
  });
});

describe('highlightCode', () => {
  const prism = {
    languages: { js: {} },
    highlight: (code) => `<b>${code}</b>`
  };

  it('renders numbered lines when showLines is true', () => {
    const result = highlightCode('  a;\n    b;', { codeLang: 'js', showLines: true, prism });

    expect(result).toBe(
      '<span class="line" data-line-number="1"><span class="line-number">1</span><span class="line-content"><b>a;</b></span></span><span class="line" data-line-number="2"><span class="line-number">2</span><span class="line-content"><b>  b;</b></span></span>'
    );
  });

  it('renders a single highlighted block when showLines is false', () => {
    expect(highlightCode('  a;\n  b;', { codeLang: 'js', showLines: false, prism })).toBe(
      '<b>a;\nb;</b>'
    );
  });

  it('falls back to the nullish language for unknown code languages', () => {
    let receivedLanguage;
    const fakePrism = {
      languages: { js: {} },
      highlight: (code, language) => {
        receivedLanguage = language;
        return code;
      }
    };

    highlightCode('a;', { codeLang: 'unknown', showLines: false, prism: fakePrism });

    expect(receivedLanguage).toEqual({ comment: /^$/ });
  });
});
