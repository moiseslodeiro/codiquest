import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/svelte';
import ChooseOptionHarness from './ChooseOptionHarness.svelte';
import CheckButtonHarness from './CheckButtonHarness.svelte';
import Tab from '../Tab.svelte';
import Alert from '../Alert.svelte';

describe('ChooseOption', () => {
  it('emits the selected order and state for a radio option', async () => {
    const onMessage = vi.fn();
    const { container } = render(ChooseOptionHarness, {
      props: { text: 'Opción', order: 3, questionType: 'radio', id: 1, onMessage }
    });

    await fireEvent.click(container.querySelector('input'));

    expect(onMessage).toHaveBeenCalledTimes(1);
    expect(onMessage).toHaveBeenCalledWith({ order: 3, isFocused: true });
  });

  it('toggles checkbox options on and off', async () => {
    const onMessage = vi.fn();
    const { container } = render(ChooseOptionHarness, {
      props: { text: 'Opción', order: 1, questionType: 'checkbox', id: 2, onMessage }
    });
    const input = container.querySelector('input');

    await fireEvent.click(input);
    await fireEvent.click(input);

    expect(onMessage.mock.calls[0][0].isFocused).toBe(true);
    expect(onMessage.mock.calls[1][0].isFocused).toBe(false);
  });

  it('sanitizes the option text before rendering it', () => {
    const { container } = render(ChooseOptionHarness, {
      props: {
        text: '<strong>Hola</strong><script>alert(1)</script>',
        order: 0,
        questionType: 'radio',
        id: 0,
        onMessage: vi.fn()
      }
    });

    expect(container.innerHTML).toContain('<strong>Hola</strong>');
    expect(container.innerHTML).not.toContain('<script>');
  });
});

describe('CheckButton', () => {
  it('stays disabled until enableCheckButton is true and emits checkSolution when clicked', async () => {
    const onCheckSolution = vi.fn();
    const { container, rerender } = render(CheckButtonHarness, {
      props: { enableCheckButton: false, onCheckSolution }
    });
    const button = container.querySelector('button');

    expect(button.disabled).toBe(true);

    await rerender({ enableCheckButton: true, onCheckSolution });
    await fireEvent.click(button);

    expect(onCheckSolution).toHaveBeenCalledTimes(1);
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
