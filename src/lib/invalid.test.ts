import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { DatePicker, DateRangePicker } from '../components/date-picker'
import { Field, FieldControl } from '../components/field'
import { Input } from '../components/input'
import { NumberField } from '../components/number-field'
import { Switch } from '../components/switch'
import { TagsInput } from '../components/tags-input'

// Each control: the element that carries aria-invalid.
const controls = [
  ['Input', Input, 'input'],
  ['NumberField', NumberField, 'input'],
  ['TagsInput', TagsInput, 'input'],
  ['DatePicker', DatePicker, 'button[data-slot="date-picker-trigger"]'],
  ['DateRangePicker', DateRangePicker, 'button[data-slot="date-range-picker-trigger"]'],
  ['Switch', Switch, 'button[role="switch"]'],
] as const

describe('invalid', () => {
  it.each(controls)('%s sets aria-invalid with the invalid prop', (_name, component, selector) => {
    const w = mount(component as never, { props: { invalid: true } } as never)
    expect(w.get(selector).attributes('aria-invalid')).toBe('true')
  })

  it.each(controls)('%s has no aria-invalid by default', (_name, component, selector) => {
    const w = mount(component as never)
    expect(w.get(selector).attributes('aria-invalid')).toBeUndefined()
  })

  it.each(controls)('%s reads the invalid state of the surrounding ElfField', (_name, component, selector) => {
    const w = mount(Field, { props: { error: 'Required' }, slots: { default: () => h(component as never) } })
    expect(w.get(selector).attributes('aria-invalid')).toBe('true')
  })

  it('does not leak the prop as an attribute', () => {
    expect(mount(Input, { props: { invalid: true } }).attributes('invalid')).toBeUndefined()
    expect(mount(Switch, { props: { invalid: true } }).attributes('invalid')).toBeUndefined()
  })

  it('still works through ElfFieldControl', () => {
    const w = mount(Field, { props: { invalid: true }, slots: { default: () => h(FieldControl, null, () => h(Input)) } })
    expect(w.get('input').attributes('aria-invalid')).toBe('true')
  })
})
