import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { UnitInput, unitInputVariants } from '.'

const length = [
  { value: 'mm', label: 'Millimetres', factor: 1 },
  { value: 'in', label: 'Inches', factor: 1 / 25.4 },
]
const temperature = [
  { value: 'c', label: 'Celsius', factor: 1 },
  { value: 'f', label: 'Fahrenheit', factor: 1.8, offset: 32 },
]

function make(props: Record<string, unknown> = {}) {
  return mount(UnitInput, { props: { units: length, label: 'Width', modelValue: 254, ...props }, attachTo: document.body })
}
const input = (w: ReturnType<typeof make>) => w.get('input').element as HTMLInputElement

describe('UnitInput', () => {
  it('shows the base value in the first unit and names the field with its unit', () => {
    const w = make()
    expect(input(w).value).toBe('254')
    expect(input(w).getAttribute('aria-label')).toBe('Width, Millimetres')
    expect(input(w).getAttribute('aria-valuetext')).toBe('254 Millimetres')
    expect(w.get('[data-slot="select-trigger"]').attributes('aria-label')).toBe('Width, Unit')
    w.unmount()
  })

  it('converts for display only when the unit changes and does not emit', async () => {
    const w = make({ unit: 'in' })
    expect(input(w).value).toBe('10')
    expect(input(w).getAttribute('aria-label')).toBe('Width, Inches')
    expect(w.emitted('update:modelValue')).toBeUndefined()
    await w.setProps({ unit: 'mm' })
    expect(input(w).value).toBe('254')
    w.unmount()
  })

  it('keeps focus on the field when the unit changes', async () => {
    const w = make({ unit: 'mm' })
    input(w).focus()
    await w.setProps({ unit: 'in' })
    expect(document.activeElement).toBe(input(w))
    w.unmount()
  })

  it('emits the base value when the user types in another unit', async () => {
    const w = make({ unit: 'in' })
    await w.get('input').setValue('2')
    await w.get('input').trigger('change')
    await w.get('input').trigger('blur')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([50.8])
    w.unmount()
  })

  it('supports an offset scale such as Fahrenheit and negative values', () => {
    const w = make({ units: temperature, unit: 'f', modelValue: -40 })
    expect(input(w).value).toBe('-40')
    const zero = make({ units: temperature, unit: 'f', modelValue: 0 })
    expect(input(zero).value).toBe('32')
    w.unmount()
    zero.unmount()
  })

  it('rounds the shown value to precision without touching the base value', () => {
    const w = make({ units: length, unit: 'in', modelValue: 100, precision: 1 })
    expect(input(w).value).toBe('3.9')
    expect(w.emitted('update:modelValue')).toBeUndefined()
    w.unmount()
  })

  it('renders zero and an empty value', () => {
    const zero = make({ modelValue: 0 })
    expect(input(zero).value).toBe('0')
    const empty = make({ modelValue: undefined })
    expect(input(empty).value).toBe('')
    expect(input(empty).hasAttribute('aria-valuetext')).toBe(false)
    zero.unmount()
    empty.unmount()
  })

  it('formats the number for the active locale', () => {
    const w = mount(defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(UnitInput, { units: length, label: 'Genişlik', modelValue: 1234.5 })) }), { attachTo: document.body })
    expect(w.get('input').element.getAttribute('aria-valuetext')).toBe('1.234,5 Millimetres')
    w.unmount()
  })

  it('converts min and max from the base unit', () => {
    const w = make({ unit: 'in', min: 0, max: 254 })
    expect(w.get('input').attributes('aria-valuemin')).toBe('0')
    expect(Number(w.get('input').attributes('aria-valuemax'))).toBeCloseTo(10)
    w.unmount()
  })

  it('disables the field and the unit menu', () => {
    const w = make({ disabled: true })
    expect(w.get('input').attributes('disabled')).toBeDefined()
    expect(w.get('[data-slot="select-trigger"]').attributes('disabled')).toBeDefined()
    w.unmount()
  })

  it('merges a custom class and sizes the field', () => {
    const w = make({ class: 'max-w-xs', size: 'lg' })
    expect(w.classes()).toContain('max-w-xs')
    expect(unitInputVariants({ size: 'lg' })).toContain('h-10')
    expect(unitInputVariants()).toContain('pointer-coarse:h-11')
    w.unmount()
  })
})
