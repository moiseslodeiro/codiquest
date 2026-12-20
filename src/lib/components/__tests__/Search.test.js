import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/svelte';
import { tick } from 'svelte';

const { goto, loadSearchIndex } = vi.hoisted(() => ({
  goto: vi.fn(),
  loadSearchIndex: vi.fn(async () => [
    {
      module: { name: 'Documentación', path: 'docs' },
      page: 'instalacion',
      title: 'Instalación local',
      labels: []
    },
    {
      module: { name: 'Preguntas', path: 'questions' },
      page: 'intro',
      title: 'Crear cuestionarios',
      labels: []
    }
  ])
}));

vi.mock('$app/navigation', () => ({ goto }));
vi.mock('$lib/services/modules.js', () => ({ loadSearchIndex }));

import Search from '../Search.svelte';

describe('Search', () => {
  beforeEach(() => {
    goto.mockClear();
    loadSearchIndex.mockClear();
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    });
  });

  it('loads the module index lazily when the desktop input is focused', async () => {
    const { container } = render(Search);
    const input = container.querySelector('input[aria-label="Buscar"]');
    expect(loadSearchIndex).not.toHaveBeenCalled();

    await fireEvent.focus(input);

    expect(loadSearchIndex).toHaveBeenCalledTimes(1);
  });

  it('navigates to the result selected with the arrow keys', async () => {
    const { container } = render(Search);
    await tick();
    const input = container.querySelector('input[aria-label="Buscar"]');
    input.focus();
    await fireEvent.focus(input);
    await fireEvent.input(input, { target: { value: 'a' } });
    await vi.waitFor(() => expect(container.textContent).toContain('Instalación local'));

    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    const links = container.querySelectorAll('ul a');
    expect(links.length).toBe(4);
    expect(links[1].classList.contains('bg-base-300')).toBe(true);

    await fireEvent.keyDown(input, { key: 'Enter' });
    expect(goto).toHaveBeenCalledWith('/questions/intro');
  });
});
