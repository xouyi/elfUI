import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { NumberField } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

function mountField(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  wrapper = mount(NumberField, { props, attrs, attachTo: document.body })
  return wrapper
}
const input = () => document.querySelector<HTMLInputElement>('[data-slot="number-field-input"]')!

describe('NumberField', () => {
  it('renders a spinbutton with the two buttons named from the locale', () => {
    const w = mountField({ defaultValue: 2 }, { 'aria-label': 'Quantity' })
    expect(w.attributes('data-slot')).toBe('number-field')
    expect(input().getAttribute('role')).toBe('spinbutton')
    expect(input().getAttribute('aria-label')).toBe('Quantity')
    expect(w.attributes('aria-label')).toBeUndefined()
    expect(input().getAttribute('aria-valuenow')).toBe('2')
    expect(document.querySelector('[data-slot="number-field-increment"]')!.getAttribute('aria-label')).toBe('Increase')
    expect(document.querySelector('[data-slot="number-field-decrement"]')!.getAttribute('aria-label')).toBe('Decrease')
  })

  it('takes the button names from the Turkish locale and lets props win', () => {
    wrapper = mount({
      components: { ConfigProvider, NumberField },
      template: '<ConfigProvider locale="tr"><NumberField aria-label="Adet" increment-label="Daha fazla" /></ConfigProvider>',
    }, { attachTo: document.body })
    expect(document.querySelector('[data-slot="number-field-increment"]')!.getAttribute('aria-label')).toBe('Daha fazla')
    expect(document.querySelector('[data-slot="number-field-decrement"]')!.getAttribute('aria-label')).toBe('Azalt')
  })

  it('steps with the arrow keys and clamps at max and min', async () => {
    const w = mountField({ defaultValue: 9, min: 0, max: 10 }, { 'aria-label': 'Quantity' })
    const press = async (key: string) => {
      input().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
      await nextTick()
    }
    await press('ArrowUp')
    await press('ArrowUp')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([10])
    await press('Home')
    expect(input().getAttribute('aria-valuenow')).toBe('0')
    await press('ArrowDown')
    expect(input().getAttribute('aria-valuenow')).toBe('0')
  })

  it('formats with the active locale', async () => {
    wrapper = mount({
      components: { ConfigProvider, NumberField },
      template: '<ConfigProvider locale="tr"><NumberField :default-value="1234.5" :format-options="{ style: \'currency\', currency: \'TRY\' }" aria-label="Fiyat" /></ConfigProvider>',
    }, { attachTo: document.body })
    await wrapper.vm.$nextTick()
    expect(input().value).toContain('1.234,50')
  })

  it('formats with English by default', () => {
    mountField({ defaultValue: 1234.5, formatOptions: { style: 'currency', currency: 'USD' } }, { 'aria-label': 'Price' })
    expect(input().value).toBe('$1,234.50')
  })

  it('hides the buttons with showButtons false', () => {
    mountField({ showButtons: false }, { 'aria-label': 'Quantity' })
    expect(document.querySelector('[data-slot="number-field-increment"]')).toBeNull()
  })

  it('disables the input and the buttons', () => {
    const w = mountField({ disabled: true }, { 'aria-label': 'Quantity' })
    expect(input().disabled).toBe(true)
    expect(w.attributes('data-disabled')).toBe('')
    expect(document.querySelector('[data-slot="number-field-increment"]')!.hasAttribute('disabled')).toBe(true)
  })

  it('is opaque by default and glass swaps the surface without leaking the prop', () => {
    const plain = mountField()
    expect(plain.attributes('data-glass')).toBeUndefined()
    expect(plain.classes()).toContain('bg-field-bg')
    plain.unmount()
    const glass = mountField({ glass: true })
    expect(glass.attributes('data-glass')).toBe('')
    expect(glass.attributes('glass')).toBeUndefined()
    expect(glass.classes()).toContain('bg-(color:--elf-glass-bg)')
    expect(glass.classes()).not.toContain('bg-field-bg')
  })

  it('merges a custom class last and styles the invalid state from the input', () => {
    const w = mountField({ class: 'w-40' }, { 'aria-invalid': 'true' })
    expect(w.classes()).toContain('w-40')
    expect(input().getAttribute('aria-invalid')).toBe('true')
    expect(w.classes().join(' ')).toContain('has-[input[aria-invalid=true]]:border-destructive')
  })

  it('supports the underline and soft variants', () => {
    const w = mountField({ variant: 'soft' }, { 'aria-label': 'Quantity' })
    expect(w.attributes('data-variant')).toBe('soft')
    expect(w.classes()).toEqual(expect.arrayContaining(['border-transparent', 'bg-muted']))
    wrapper?.unmount()
    const u = mountField({ variant: 'underline', glass: true }, { 'aria-label': 'Quantity' })
    expect(u.attributes('data-glass')).toBeUndefined()
    expect(u.classes()).toEqual(expect.arrayContaining(['border-x-0', 'border-t-0', 'bg-transparent']))
  })
})
