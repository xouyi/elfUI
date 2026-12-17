import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Tally, tallyVariants } from '.'

const mounted: ReturnType<typeof mount>[] = []
function setup(props: Record<string, unknown> = {}) {
  const w = mount(Tally, { props: { label: 'Pallets counted', ...props }, attachTo: document.body })
  mounted.push(w)
  return w
}
const input = (w: ReturnType<typeof mount>) => w.get('[role="spinbutton"]')
const value = (w: ReturnType<typeof mount>) => (input(w).element as HTMLInputElement).value
async function key(w: ReturnType<typeof mount>, k: string) {
  await input(w).trigger('keydown', { key: k })
  await nextTick()
}

const pause = () => new Promise(resolve => setTimeout(resolve, 170))

afterEach(() => {
  mounted.splice(0).forEach(w => w.unmount())
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('Tally', () => {
  it('renders a spinbutton named by the visible label', () => {
    const w = setup({ defaultValue: 5, modelValue: 5, max: 20 })
    const spin = input(w)
    expect(spin.attributes('aria-valuenow')).toBe('5')
    expect(spin.attributes('aria-valuemin')).toBe('0')
    expect(spin.attributes('aria-valuemax')).toBe('20')
    expect(spin.attributes('aria-labelledby')).toBe(w.get('[data-slot="tally-label"]').attributes('id'))
    expect(w.attributes('data-slot')).toBe('tally')
  })

  it('has labelled plus and minus buttons that are not in the tab order', () => {
    const w = setup()
    const [minus, plus] = [w.get('[data-slot="tally-decrement"]'), w.get('[data-slot="tally-increment"]')]
    expect(minus.attributes('aria-label')).toBe('Decrease')
    expect(plus.attributes('aria-label')).toBe('Increase')
    expect(plus.attributes('tabindex')).toBe('-1')
  })

  it('changes the value with arrows, Page keys, Home and End and emits v-model', async () => {
    const w = setup({ modelValue: 5, min: 0, max: 50, 'onUpdate:modelValue': (v: number) => w.setProps({ modelValue: v }) })
    await key(w, 'ArrowUp')
    expect(value(w)).toBe('6')
    await key(w, 'PageUp')
    expect(value(w)).toBe('16')
    await key(w, 'ArrowDown')
    await key(w, 'PageDown')
    expect(value(w)).toBe('5')
    await key(w, 'End')
    expect(value(w)).toBe('50')
    await key(w, 'Home')
    expect(value(w)).toBe('0')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([0])
  })

  it('respects min, max and step', async () => {
    const w = setup({ defaultValue: 0, min: 0, max: 4, step: 2 })
    await key(w, 'ArrowUp')
    expect(value(w)).toBe('2')
    await key(w, 'ArrowUp')
    expect(value(w)).toBe('4')
    await key(w, 'ArrowUp')
    expect(value(w)).toBe('4')
    expect(w.get('[data-slot="tally-increment"]').attributes('disabled')).toBeDefined()
  })

  it('starts at 0 without a value and resets a cleared field to min', async () => {
    const w = setup({ min: 2 })
    expect(value(w)).toBe('0')
    const el = input(w)
    ;(el.element as HTMLInputElement).value = ''
    await el.trigger('change')
    await el.trigger('blur')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([2])
  })

  it('announces changes in a polite status region', async () => {
    const w = setup({ defaultValue: 1234 })
    const status = w.get('[role="status"]')
    expect(status.attributes('aria-live')).toBe('polite')
    await key(w, 'ArrowUp')
    expect(status.text()).toBe('1,235')
  })

  it('shows no undo button by default and undoes changes when history is set', async () => {
    expect(setup().find('[data-slot="tally-undo"]').exists()).toBe(false)
    const w = setup({ history: 2, defaultValue: 10 })
    const undo = w.get('[data-slot="tally-undo"]')
    expect(undo.element.tagName).toBe('BUTTON')
    expect(undo.attributes('aria-label')).toBe('Undo')
    expect(undo.attributes('disabled')).toBeDefined()
    await key(w, 'ArrowUp')
    await pause()
    await key(w, 'ArrowUp')
    await pause()
    await key(w, 'ArrowUp')
    expect(value(w)).toBe('13')
    await undo.trigger('click')
    expect(value(w)).toBe('12')
    await undo.trigger('click')
    expect(value(w)).toBe('11')
    // depth 2: the oldest change (10 to 11) was dropped
    expect(undo.attributes('disabled')).toBeDefined()
    expect(w.get('[role="status"]').text()).toBe('11')
  })

  it('treats rapid changes as one undo step', async () => {
    const w = setup({ history: 5, defaultValue: 0 })
    await key(w, 'ArrowUp')
    await key(w, 'ArrowUp')
    await key(w, 'ArrowUp')
    expect(value(w)).toBe('3')
    await w.get('[data-slot="tally-undo"]').trigger('click')
    expect(value(w)).toBe('0')
  })

  it('vibrates only with haptics on', async () => {
    const vibrate = vi.fn()
    Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true })
    await key(setup(), 'ArrowUp')
    expect(vibrate).not.toHaveBeenCalled()
    await key(setup({ haptics: true }), 'ArrowUp')
    expect(vibrate).toHaveBeenCalledWith(10)
    Reflect.deleteProperty(navigator, 'vibrate')
    await key(setup({ haptics: true }), 'ArrowUp')
  })

  it.each([
    ['sm', '[--tally-size:2.75rem]'],
    ['default', '[--tally-size:3.5rem]'],
    ['lg', '[--tally-size:4rem]'],
  ] as const)('applies the %s size', (size, cls) => {
    const w = setup({ size })
    expect(w.attributes('data-size')).toBe(size)
    expect(w.classes()).toContain(cls)
    expect(tallyVariants({ size })).toContain(cls)
  })

  it('disables the field and undo, and merges a custom class last', () => {
    const w = setup({ disabled: true, history: 3, class: 'w-full' })
    expect(input(w).attributes('disabled')).toBeDefined()
    expect(w.get('[data-slot="tally-undo"]').attributes('disabled')).toBeDefined()
    expect(w.classes()).toContain('w-full')
  })

  it('follows the locale', () => {
    const w = mount(defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(Tally, { label: 'Koli', history: 1 })) }))
    expect(w.get('[data-slot="tally-undo"]').attributes('aria-label')).toBe('Geri al')
    expect(w.get('[data-slot="tally-decrement"]').attributes('aria-label')).toBe('Azalt')
  })
})
