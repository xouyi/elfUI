import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { HoldButton } from '.'

const mounted: ReturnType<typeof mount>[] = []
function setup(props: Record<string, unknown> = {}, slots?: Record<string, string>) {
  const w = mount(HoldButton, { props: { label: 'Hold to delete', holdingLabel: 'Keep holding', ...props }, slots, attachTo: document.body })
  mounted.push(w)
  return w
}

beforeEach(() => {
  vi.useFakeTimers()
})
afterEach(() => {
  mounted.splice(0).forEach(w => w.unmount())
  vi.useRealTimers()
})

describe('HoldButton', () => {
  it('renders a button with the label, the ring and a described-by hint', () => {
    const w = setup({ variant: 'destructive' })
    const button = w.get('button')
    expect(button.attributes('type')).toBe('button')
    expect(button.attributes('data-slot')).toBe('hold-button')
    expect(button.attributes('data-variant')).toBe('destructive')
    expect(button.text()).toBe('Hold to delete')
    expect(w.find('[data-slot="hold-button-ring"]').attributes('aria-hidden')).toBe('true')
    const hint = document.getElementById(button.attributes('aria-describedby')!)!
    expect(hint.textContent).toBe('Press and hold to confirm, or press twice.')
    expect(button.element.contains(hint)).toBe(false)
  })

  it('confirms after the duration and resets', async () => {
    const w = setup({ duration: 800 })
    const button = w.get('button')
    await button.trigger('pointerdown', { button: 0 })
    expect(button.attributes('data-holding')).toBeDefined()
    expect(button.text()).toBe('Keep holding')
    vi.advanceTimersByTime(799)
    expect(w.emitted('confirm')).toBeUndefined()
    vi.advanceTimersByTime(1)
    await button.trigger('pointerup')
    await button.trigger('click')
    expect(w.emitted('confirm')).toHaveLength(1)
    expect(button.attributes('data-holding')).toBeUndefined()
    expect(button.attributes('data-armed')).toBeUndefined()
    expect(button.text()).toBe('Hold to delete')
  })

  it('does not confirm when released or left early, or on a secondary button', async () => {
    const w = setup()
    const button = w.get('button')
    await button.trigger('pointerdown', { button: 0 })
    vi.advanceTimersByTime(500)
    await button.trigger('pointerup')
    vi.advanceTimersByTime(2000)
    await button.trigger('pointerdown', { button: 0 })
    await button.trigger('pointerleave')
    vi.advanceTimersByTime(2000)
    await button.trigger('pointerdown', { button: 2 })
    vi.advanceTimersByTime(2000)
    expect(w.emitted('confirm')).toBeUndefined()
  })

  it('holds with Space and Enter, and ignores key repeat', async () => {
    for (const k of [' ', 'Enter']) {
      const w = setup({ duration: 300 })
      const button = w.get('button')
      await button.trigger('keydown', { key: k })
      await button.trigger('keydown', { key: k, repeat: true })
      vi.advanceTimersByTime(300)
      await button.trigger('keyup', { key: k })
      expect(w.emitted('confirm')).toHaveLength(1)
      expect(button.attributes('data-armed')).toBeUndefined()
    }
  })

  it('cancels a keyboard hold on early release and on blur', async () => {
    const w = setup({ duration: 300 })
    const button = w.get('button')
    await button.trigger('keydown', { key: ' ' })
    await button.trigger('blur')
    vi.advanceTimersByTime(1000)
    expect(w.emitted('confirm')).toBeUndefined()
  })

  it('arms on a quick press and confirms on a second press within 3 seconds', async () => {
    const w = setup()
    const button = w.get('button')
    await button.trigger('click')
    expect(button.attributes('data-armed')).toBeDefined()
    expect(button.text()).toBe('Press again to confirm')
    expect(w.get('[role="status"]').text()).toBe('Press again to confirm')
    vi.advanceTimersByTime(2900)
    await button.trigger('click')
    expect(w.emitted('confirm')).toHaveLength(1)
    expect(button.attributes('data-armed')).toBeUndefined()
  })

  it('arms from a quick key press and disarms after 3 seconds', async () => {
    const w = setup()
    const button = w.get('button')
    await button.trigger('keydown', { key: 'Enter' })
    await button.trigger('keyup', { key: 'Enter' })
    expect(button.attributes('data-armed')).toBeDefined()
    vi.advanceTimersByTime(3000)
    await Promise.resolve()
    expect(button.attributes('data-armed')).toBeUndefined()
    expect(w.emitted('confirm')).toBeUndefined()
  })

  it('uses a custom confirmLabel and the default slot', async () => {
    const w = setup({ confirmLabel: 'Press again to delete' }, { default: 'Remove item' })
    expect(w.get('button').text()).toBe('Remove item')
    await w.get('button').trigger('click')
    expect(w.get('button').text()).toBe('Press again to delete')
  })

  it('does nothing when disabled', async () => {
    const w = setup({ disabled: true })
    const button = w.get('button')
    expect(button.attributes('disabled')).toBeDefined()
    await button.trigger('pointerdown', { button: 0 })
    await button.trigger('keydown', { key: ' ' })
    await button.trigger('click')
    vi.advanceTimersByTime(2000)
    expect(w.emitted('confirm')).toBeUndefined()
    expect(button.attributes('data-armed')).toBeUndefined()
  })

  it('sets the ring duration while holding and merges a custom class and attributes', async () => {
    const w = setup({ duration: 1500, class: 'w-full' }) as ReturnType<typeof mount>
    w.get('button').element.setAttribute('data-x', '1')
    const arc = () => w.findAll('circle')[1]!
    expect(arc().attributes('stroke-dashoffset')).toBe('100')
    await w.get('button').trigger('pointerdown', { button: 0 })
    expect(arc().attributes('stroke-dashoffset')).toBe('0')
    expect(arc().attributes('style')).toContain('1500ms')
    expect(w.get('button').classes()).toContain('w-full')
  })

  it('follows the locale', async () => {
    const w = mount(defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(HoldButton, { label: 'Sil' })) }), { attachTo: document.body })
    mounted.push(w)
    await w.get('button').trigger('click')
    expect(w.get('button').text()).toBe('Onaylamak için tekrar basın')
  })
})
