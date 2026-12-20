import { describe, expect, it } from 'vitest';
import { sanitize } from '../sanitize.js';

describe('sanitize', () => {
  it('removes script tags and their content', () => {
    expect(sanitize('<script>alert(1)</script><p>ok</p>')).toBe('<p>ok</p>');
  });

  it('strips unquoted event handlers from allowed tags', () => {
    expect(sanitize('<img src=x onerror=alert(1)>')).toBe('<img src="x">');
  });

  it('strips quoted event handlers from allowed tags', () => {
    expect(sanitize('<img src="x" onerror="alert(1)">')).toBe('<img src="x">');
  });

  it('strips event handlers case-insensitively', () => {
    expect(sanitize('<IMG SRC=x ONERROR=alert(1)>')).toBe('<img src="x">');
  });

  it('blocks javascript URLs in links', () => {
    expect(sanitize('<a href="javascript:alert(1)">x</a>')).toBe('<a>x</a>');
  });

  it('blocks javascript URLs with mixed case and control characters', () => {
    expect(sanitize('<a href="JaVaScRiPt:alert(1)">x</a>')).toBe('<a>x</a>');
    expect(sanitize('<a href="java\nscript:alert(1)">x</a>')).toBe('<a>x</a>');
  });

  it('blocks data URLs and protocol-relative URLs', () => {
    expect(sanitize('<a href="data:text/html,<script>alert(1)</script>">x</a>')).toBe('<a>x</a>');
    expect(sanitize('<a href="//evil.test">x</a>')).toBe('<a>x</a>');
  });

  it('removes iframe elements', () => {
    expect(sanitize('<iframe src="https://evil.test"></iframe>')).toBe('');
  });

  it('removes svg elements with event handlers', () => {
    expect(sanitize('<svg onload=alert(1)>')).toBe('');
  });

  it('preserves safe markdown markup, link classes and attributes', () => {
    const html =
      '<p>Hola <strong>mundo</strong> <a href="https://example.com" class="link link-primary external" target="_blank" rel="noopener noreferrer">enlace</a></p>';
    expect(sanitize(html)).toBe(html);
  });

  it('preserves prism token spans and their classes', () => {
    const html = '<span class="token keyword">const</span>';
    expect(sanitize(html)).toBe(html);
  });

  it('preserves prism line numbers', () => {
    const html = '<span class="line" data-line-number="1"><span>const</span></span>';
    expect(sanitize(html)).toBe(html);
  });

  it('preserves the {base} placeholder in internal links', () => {
    const html = '<a href="{base}/docs" class="link link-primary internal">enlace</a>';
    expect(sanitize(html)).toBe(html);
  });

  it('removes style, template and form elements with their content', () => {
    expect(
      sanitize('<style>body{display:none}</style><template><p>x</p></template><p>ok</p>')
    ).toBe('<p>ok</p>');
    expect(sanitize('<form action="/x"><input name="a"></form>')).toBe('');
  });

  it('strips disallowed attributes like style and id handlers', () => {
    expect(sanitize('<p style="color:red" onclick="alert(1)">ok</p>')).toBe('<p>ok</p>');
  });
});
