import { describe, expect, it } from 'vitest';
import {
  extractResourcesSection,
  isFillCodeBlock,
  isTestBlock,
  maskHashesInFileBlocks,
  parseBrowserBlocks,
  parseImagesToModal,
  parseMessageBlocks,
  parseSections,
  removeResourcesSection,
  slugify
} from '../markdown.js';

describe('slugify', () => {
  it('lowercases, strips accents and joins words with hyphens', () => {
    expect(slugify('Sección simple')).toBe('seccion-simple');
  });

  it('drops punctuation and trims separators', () => {
    expect(slugify('  ¡Hola, mundo!!  ')).toBe('hola-mundo');
  });

  it('respects the max length', () => {
    expect(slugify('abcdefghij', 4)).toBe('abcd');
  });
});

describe('parseBrowserBlocks', () => {
  it('converts a Browser block into markers', () => {
    expect(parseBrowserBlocks('````Browser\ncontenido\n````')).toBe(
      ':::BROWSER:::\ncontenido\n:::_BROWSER:::'
    );
  });
});

describe('maskHashesInFileBlocks', () => {
  it('masks headings, dollars and images inside a File block', () => {
    const input = '```` File name="x"\n# Título\n$var\n![img]\n````';
    expect(maskHashesInFileBlocks(input)).toBe(
      '```` File name="x"\n:::FILE_HASH::: Título\n:::DOLLAR:::var\n:::FILE_IMG:::img]\n````'
    );
  });
});

describe('parseMessageBlocks', () => {
  it('converts a message marker into a Message component', () => {
    expect(parseMessageBlocks('[!NOTE] Hola')).toBe('<Message type="NOTE">Hola</Message>');
  });
});

describe('parseImagesToModal', () => {
  it('converts an image with query options into a ModalImage component', () => {
    expect(parseImagesToModal('![alt](/static/img/foo.png?s=w-1/2&align=center&modal=true)')).toBe(
      '<ModalImage src="img/foo.png" alignment="center" width="w-1/2" alt="alt" modal="true" />'
    );
  });
});

describe('isTestBlock', () => {
  it('returns true when a checkbox line is outside a code block', () => {
    expect(isTestBlock('Pregunta\n[x] Sí\n[ ] No')).toBe(true);
  });

  it('returns false when the checkbox line is inside a code block', () => {
    expect(isTestBlock('```\n[x] Sí\n```')).toBe(false);
  });
});

describe('isFillCodeBlock', () => {
  it('returns true when a code block contains a dollar placeholder', () => {
    expect(isFillCodeBlock('Completa:\n```js\nconst x = $valor$;\n```')).toBe(true);
  });

  it('returns false when a code block has no placeholder', () => {
    expect(isFillCodeBlock('```js\nconst x = 1;\n```')).toBe(false);
  });
});

describe('resources sections', () => {
  const markdown =
    'Texto\n\n## Recursos\n\n- [Uno](https://example.com/uno)\n- [Dos](https://example.com/dos)\n\n# Siguiente\n';

  it('extracts resource links from a Recursos section', () => {
    expect(extractResourcesSection(markdown)).toEqual([
      { title: 'Uno', url: 'https://example.com/uno' },
      { title: 'Dos', url: 'https://example.com/dos' }
    ]);
  });

  it('removes the Recursos section and keeps the next heading', () => {
    expect(removeResourcesSection(markdown)).toBe('Texto\n\n# Siguiente\n');
  });
});

describe('parseSections', () => {
  it('splits markdown by H1 headings and builds slugs from the title before ::', () => {
    const markdown = '# Intro\n\nHola.\n\n# Sección :: etiqueta\n\nContenido.\n';
    expect(parseSections(markdown)).toEqual([
      { title: 'Intro', slug: 'intro', content: '\nHola.\n\n' },
      { title: 'Sección :: etiqueta', slug: 'seccion', content: '\nContenido.\n\n' }
    ]);
  });
});
