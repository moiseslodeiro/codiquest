import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/svelte';
import ChooseOption from '../ChooseOption.svelte';
import CheckButton from '../CheckButton.svelte';
import Tab from '../Tab.svelte';
import Alert from '../Alert.svelte';

describe('ChooseOption', () => {
  it('emits the selected order and state for a radio option', async () => {
    const { container, component } = render(ChooseOption, {
      props: { text: 'Opción', order: 3, questionType: 'radio', id: 1 }
    });
    const handler = vi.fn();
    component.$on('message', handler);

    await fireEvent.click(container.querySelector('input'));

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][0].detail).toEqual({ order: 3, isFocused: true });
  });

  it('toggles checkbox options on and off', async () => {
    const { container, component } = render(ChooseOption, {
      props: { text: 'Opción', order: 1, questionType: 'checkbox', id: 2 }
    });
    const handler = vi.fn();
    component.$on('message', handler);
    const input = container.querySelector('input');

    await fireEvent.click(input);
    await fireEvent.click(input);

    expect(handler.mock.calls[0][0].detail.isFocused).toBe(true);
    expect(handler.mock.calls[1][0].detail.isFocused).toBe(false);
  });

  it('sanitizes the option text before rendering it', () => {
    const { container } = render(ChooseOption, {
      props: { text: '<strong>Hola</strong><script>alert(1)</script>' }
    });

    expect(container.innerHTML).toContain('<strong>Hola</strong>');
    expect(container.innerHTML).not.toContain('<script>');
  });
});

describe('CheckButton', () => {
  it('stays disabled until enableCheckButton is true and emits checkSolution when clicked', async () => {
    const { container, component, rerender } = render(CheckButton, {
      props: { enableCheckButton: false }
    });
    const handler = vi.fn();
    component.$on('checkSolution', handler);
    const button = container.querySelector('button');

    expect(button.disabled).toBe(true);

    await rerender({ enableCheckButton: true });
    await fireEvent.click(button);

    expect(handler).toHaveBeenCalledTimes(1);
  });
});

describe('Tab', () => {
  it('renders an accessible tab label and hides itself in test mode', async () => {
    const { container, rerender } = render(Tab, {
      props: { title: 'Contenido', checked: true }
    });

    expect(container.querySelector('[role="tab"]').getAttribute('aria-label')).toBe('Contenido');
    expect(container.querySelector('[role="tab"]').classList.contains('hidden')).toBe(false);

    await rerender({ title: 'Contenido', checked: true, inTestMode: true });
    expect(container.querySelector('[role="tab"]').classList.contains('hidden')).toBe(true);
  });
});

describe('Alert', () => {
  it('renders the message when visible', () => {
    const { container } = render(Alert, { props: { message: 'Aviso', type: 'warning' } });

    expect(container.querySelector('[role="alert"]').textContent).toContain('Aviso');
  });

  it('renders nothing when hidden and not failed', () => {
    const { container } = render(Alert, {
      props: { message: 'Aviso', visible: false, isFailed: false }
    });

    expect(container.querySelector('[role="alert"]')).toBeNull();
  });
});
