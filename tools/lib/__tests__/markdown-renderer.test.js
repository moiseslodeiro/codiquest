import { describe, expect, it } from 'vitest';
import { marked } from 'marked';
import {
  configureMarked,
  renderCodeBlock,
  renderLink,
  renderMessageHtml
} from '../markdown-renderer.js';

describe('renderCodeBlock', () => {
  it('renders a fenced code block as a Code component with escaped braces', () => {
    expect(renderCodeBlock('const x = { a: 1 };', 'js')).toBe(
      '<Code codeLang="js">\nconst x = &#123; a: 1 &#125;;\n</Code>'
    );
  });

  it('renders a component code block when the language starts with a capital letter and props', () => {
    expect(renderCodeBlock('contenido', 'Message type="NOTE"')).toBe(
      '<Message type="NOTE">\ncontenido\n</Message>'
    );
  });
});

describe('renderLink', () => {
  it('renders an internal link with resolve() and internal class', () => {
    expect(renderLink('/docs', undefined, 'Docs')).toBe(
      '<a href={resolve(\'/docs\')} class="link link-primary internal">Docs</a>'
    );
  });

  it('renders an external youtube link with target, rel and domain class', () => {
    expect(renderLink('https://youtube.com/watch?v=1', 'Vídeo', 'Ver')).toBe(
      '<a href="https://youtube.com/watch?v=1" class="link link-primary yt" title="Vídeo" target="_blank" rel="noopener noreferrer">Ver</a>'
    );
  });

  it('escapes HTML in link text and attributes', () => {
    expect(renderLink('https://example.com', undefined, '<b>x</b>')).toBe(
      '<a href="https://example.com" class="link link-primary external" target="_blank" rel="noopener noreferrer">&lt;b&gt;x&lt;/b&gt;</a>'
    );
  });
});

describe('renderMessageHtml', () => {
  it('escapes braces and angle brackets in message content', () => {
    expect(renderMessageHtml('NOTE', 'Hola <x> {y}')).toBe(
      '<Message type="NOTE">Hola &lt;x&gt; &#123;y&#125;</Message>'
    );
  });

  it('renders inline markdown inside blockquote messages', () => {
    configureMarked(marked);
    const html = marked.parse('> [!NOTE]\n> Hola _mundo_ y `codigo`');

    expect(html).toContain('<Message type="NOTE">');
    expect(html).toContain('<em>mundo</em>');
    expect(html).toContain('<code>codigo</code>');
  });
});
