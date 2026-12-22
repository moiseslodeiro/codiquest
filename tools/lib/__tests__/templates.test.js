import { describe, expect, it } from 'vitest';
import {
  buildLevelsArray,
  detectUsedStyles,
  renderEmptyQuestionsFile,
  renderFillCodeFile,
  renderIndexFile,
  renderLevelsFile,
  renderMainModuleFile,
  renderPageFile,
  renderPrerenderPage
} from '../templates.js';

describe('detectUsedStyles', () => {
  it('detects top-level and nested lists, hr, code and paragraphs', () => {
    const used = detectUsedStyles(
      '<p>x</p><ul><li>a<ul><li>b</li></ul></li></ul><ol><li>c</li></ol><hr><code>d</code>'
    );

    expect(used).toEqual({
      ul: true,
      ol: true,
      ulLi: true,
      olLi: true,
      ulUl: true,
      ulUlUl: false,
      ulUlUlUl: false,
      hr: true,
      code: true,
      p: true
    });
  });

  it('ignores Svelte component tags with capital letters', () => {
    const used = detectUsedStyles('<Code codeLang="js">const x = 1;</Code>');

    expect(used.code).toBe(false);
  });
});

describe('renderPageFile', () => {
  it('imports only Page and omits styles when the content needs nothing else', () => {
    const output = renderPageFile({ safeHtml: '<p>Hola</p>', resources: [] });

    expect(output).toContain("import Page from '#lib/templates/Page.svelte';");
    expect(output).not.toContain('import Alert from');
    expect(output).not.toContain('import Code from');
    expect(output).not.toContain('import Browser from');
    expect(output).not.toContain('import { base } from');
    expect(output).toContain('<Page>');
    expect(output).toContain('<p>Hola</p>');
    expect(output).not.toContain('<style>');
  });

  it('imports used components and emits only matching style selectors', () => {
    const output = renderPageFile({
      safeHtml: '<ul><li>a</li></ul><Code codeLang="js">x</Code>',
      resources: []
    });

    expect(output).toContain("import Code from '#lib/components/Code.svelte';");
    expect(output).not.toContain('import Browser from');
    expect(output).toContain('ul {');
    expect(output).not.toContain('ol {');
    expect(output).not.toContain('hr {');
  });

  it('emits nested list selectors only when lists are nested', () => {
    const output = renderPageFile({
      safeHtml: '<ul><li>a<ul><li>b</li></ul></li></ul>',
      resources: []
    });

    expect(output).toContain('ul ul {');
    expect(output).not.toContain('ul ul ul {');
  });

  it('imports base when the content uses the base placeholder', () => {
    const output = renderPageFile({
      safeHtml: '<a href="{base}/docs">Docs</a>',
      resources: []
    });

    expect(output).toContain("import { base } from '#lib/services/paths.js';");
  });

  it('imports resolve when the content uses resolve links', () => {
    const output = renderPageFile({
      safeHtml: "<a href={resolve('/docs')}>Docs</a>",
      resources: []
    });

    expect(output).toContain("import { resolve } from '$app/paths';");
  });

  it('declares resources and passes them to Page when present', () => {
    const output = renderPageFile({
      safeHtml: '<p>Hola</p>',
      resources: [{ title: 'Uno', url: 'https://example.com/uno' }]
    });

    expect(output).toContain('const resources = [');
    expect(output).toContain('"title": "Uno"');
    expect(output).toContain('<Page {resources}>');
  });
});

describe('renderIndexFile', () => {
  it('renders the intro section without base import when there are no internal links', () => {
    const output = renderIndexFile({ introBody: '<p>Hola</p>' });

    expect(output).toContain('<section>');
    expect(output).toContain('<p>Hola</p>');
    expect(output).not.toContain("import { base } from '#lib/services/paths.js';");
    expect(output).toContain('p {');
  });

  it('adds the base import when the intro uses {base}', () => {
    const output = renderIndexFile({ introBody: '<p><a href="{base}/docs">Docs</a></p>' });

    expect(output).toContain("import { base } from '#lib/services/paths.js';");
    expect(output).toContain('<a href="{base}/docs">Docs</a>');
  });

  it('adds the resolve import when the intro uses resolve links', () => {
    const output = renderIndexFile({
      introBody: "<p><a href={resolve('/docs')}>Docs</a></p>"
    });

    expect(output).toContain("import { resolve } from '$app/paths';");
  });

  it('omits styles when the intro has no styled elements', () => {
    const output = renderIndexFile({ introBody: '<h2>Solo título</h2>' });

    expect(output).not.toContain('<style>');
  });
});

describe('renderFillCodeFile', () => {
  it('renders before and after content around FillCode and only imports Message when used', () => {
    const output = renderFillCodeFile({
      title: 'Rellenar',
      codeLang: 'js',
      codeBlock: 'const x = $valor$;',
      before: '<p>Completa:</p>',
      after: '<p>Después.</p>'
    });

    expect(output).toContain("import FillCode from '#lib/templates/FillCode.svelte';");
    expect(output).not.toContain('import Message from');
    expect(output).toContain('<p>Completa:</p>');
    expect(output).toContain('<p>Después.</p>');
    expect(output).toContain('<FillCode {codeLang} {codeBlock} {shuffle} />');
    expect(output).toContain('p {');
  });

  it('imports Message when the surrounding content uses it', () => {
    const output = renderFillCodeFile({
      title: 'Rellenar',
      codeLang: 'js',
      codeBlock: 'const x = $valor$;',
      before: '<Message type="NOTE">Hola</Message>',
      after: ''
    });

    expect(output).toContain("import Message from '#lib/components/Message.svelte';");
  });

  it('imports Code when the surrounding content contains a rendered code block', () => {
    const output = renderFillCodeFile({
      title: 'Rellenar',
      codeLang: 'js',
      codeBlock: 'const x = $valor$;',
      before: '<Code codeLang="bash">terraform init</Code>',
      after: ''
    });

    expect(output).toContain("import Code from '#lib/components/Code.svelte';");
    expect(output).not.toContain('const title');
  });
});

describe('buildLevelsArray', () => {
  it('builds the index entry and titled/labeled entries from sections', () => {
    const sections = [
      { title: 'Intro', slug: 'intro' },
      { title: 'Sección :: uno, dos', slug: 'seccion' },
      { title: 'Otra', slug: 'otra' }
    ];

    expect(buildLevelsArray(sections)).toEqual([
      { page: 'index' },
      { page: 'seccion', title: 'Sección', labels: ['uno', 'dos'] },
      { page: 'otra', title: 'Otra', labels: [] }
    ]);
  });
});

describe('generated file renderers', () => {
  it('renders levels.auto.js with the generated header and JSON levels', () => {
    expect(renderLevelsFile([{ page: 'index' }])).toBe(
      '// This file has been automatically generated by Codiquest parser. Do not edit it by hand or your changes will be lost\n\nexport const levels = [\n  {\n    "page": "index"\n  }\n];\n'
    );
  });

  it('renders an empty questions.auto.js file', () => {
    expect(renderEmptyQuestionsFile()).toBe(
      '// This file has been automatically generated by Codiquest parser. Do not edit it by hand or your changes will be lost\n\nexport const questions = [];\n'
    );
  });

  it('renders the prerender +page.js file', () => {
    expect(renderPrerenderPage()).toBe(
      '// This file has been automatically generated by Codiquest parser. Do not edit it by hand or your changes will be lost\nexport const prerender = true;'
    );
  });

  it('renders the main module file with title, public flag and imports', () => {
    const output = renderMainModuleFile({ moduleName: 'mi_modulo', isPublic: true });

    expect(output).toContain("title: 'Mi_modulo',");
    expect(output).toContain('public: true,');
    expect(output).toContain("import { levels } from './mi_modulo/levels.auto.js';");
    expect(output).toContain("import { questions } from './mi_modulo/questions.auto.js';");
  });
});
