import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/svelte';

vi.mock('$app/state', () => ({
  page: { params: {}, url: new URL('http://localhost/') }
}));

import Gap from '../../components/Gap.svelte';

describe('Gap', () => {
  it('fills gaps with clicked options and enables undo/reset', async () => {
    const { container } = render(Gap, {
      props: {
        codeBlock: 'const $x$ = $y$;',
        codeLang: 'js',
        shuffle: false
      }
    });

    const optionButtons = [...container.querySelectorAll('.float-left button')];
    expect(optionButtons.map((button) => button.textContent.trim())).toEqual(['x', 'y']);

    await fireEvent.click(optionButtons[0]);
    expect(container.querySelectorAll('span.input')[0].textContent.trim()).toBe('x');
    expect(optionButtons[0].disabled).toBe(true);

    const backButton = [...container.querySelectorAll('button')].find(
      (button) => button.textContent.trim() === 'Back'
    );
    await fireEvent.click(backButton);
    expect(container.querySelectorAll('span.input')[0].textContent.trim()).toBe('');
    expect(optionButtons[0].disabled).toBe(false);
  });

  it('preserves leading indentation in rendered code lines', () => {
    const { container } = render(Gap, {
      props: {
        codeBlock: 'function saludo() {\n  return $valor$;\n}',
        codeLang: 'js',
        shuffle: false
      }
    });

    const lines = [...container.querySelectorAll('.mockup-code pre')];
    expect(lines[1].textContent).toContain('  return ');
  });
});
