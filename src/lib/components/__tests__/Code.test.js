import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/svelte';
import Code from '../Code.svelte';
import CodeHarness from './CodeHarness.svelte';

describe('Code', () => {
  it('renders a line-number column and scrollable code content', async () => {
    const { container } = render(Code, {
      props: { codeLang: 'js', codeBlock: 'const a = 1;\nconst b = 2;', showLines: true }
    });

    await vi.waitFor(() => expect(container.querySelectorAll('.line')).toHaveLength(2));
    expect([...container.querySelectorAll('.line-number')].map((el) => el.textContent)).toEqual([
      '1',
      '2'
    ]);
    expect(container.querySelectorAll('.line-content')).toHaveLength(2);
    expect(container.querySelector('.mockup-code')).toBeTruthy();
  });

  it('strips Svelte snippet anchor comments from code supplied as children', async () => {
    const { container } = render(CodeHarness, { props: { code: 'const a = 1;' } });

    await vi.waitFor(() => expect(container.querySelector('.line')).toBeTruthy());
    const code = container.querySelector('.mockup-code code');
    expect(code.textContent).toContain('const a = 1;');
    expect(code.textContent).not.toContain('<!---->');
    expect(container.querySelector('.line-number').textContent).toBe('1');
  });
});
