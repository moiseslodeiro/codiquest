import { beforeAll, describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/svelte';

beforeAll(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn()
  });
});

import Layout from '../+layout.svelte';

describe('Layout header', () => {
  it('keeps logo, centered search and right-aligned menu in one flex row', () => {
    const { container } = render(Layout, {
      props: { data: { url: new URL('http://localhost/') } }
    });
    const row = container.querySelector('nav.navbar > div');

    expect(row.classList.contains('flex')).toBe(true);
    expect(row.classList.contains('items-center')).toBe(true);

    const columns = [...row.children];
    expect(columns).toHaveLength(3);
    expect(columns.every((column) => column.classList.contains('flex-1'))).toBe(true);
    expect(columns[0].classList.contains('justify-start')).toBe(true);
    expect(columns[1].classList.contains('justify-center')).toBe(true);
    expect(columns[1].classList.contains('min-w-0')).toBe(true);
    expect(columns[2].classList.contains('justify-end')).toBe(true);
    expect(columns[0].querySelector('a.btn')).toBeTruthy();
    expect(columns[1].querySelector('input[aria-label="Buscar"]')).toBeTruthy();
    expect(columns[2].querySelector('nav[aria-label]')).toBeTruthy();
  });

  it('uses the horizontal footer layout', () => {
    const { container } = render(Layout, {
      props: { data: { url: new URL('http://localhost/') } }
    });

    expect(container.querySelector('footer').classList.contains('footer-horizontal')).toBe(true);
  });
});
