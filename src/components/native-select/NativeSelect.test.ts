import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'
import { Field, FieldControl } from '../field'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '.'

const components = { Field, FieldControl, NativeSelect, NativeSelectOptGroup, NativeSelectOption }
const options = '<NativeSelectOption value="rye">Rye</NativeSelectOption><NativeSelectOption :value="2">Spelt</NativeSelectOption>'

describe('NativeSelect', () => {
  it('v-model selects the option, follows changes and keeps the value type', async () => {
    const value = ref<string | number>(2)
    const w = mount({ components, setup: () => ({ value }), template: `<NativeSelect v-model="value">${options}</NativeSelect>` }, { attachTo: document.body })
    const select = w.get('select')
    expect(select.element.selectedIndex).toBe(1)
    value.value = 'rye'
    await nextTick()
    expect(select.element.selectedIndex).toBe(0)
    select.element.selectedIndex = 1
    await select.trigger('change')
    expect(value.value).toBe(2)
    w.unmount()
  })

  it('leaves the browser default when uncontrolled and applies defaultValue', () => {
    const plain = mount({ components, template: `<NativeSelect>${options}</NativeSelect>` })
    expect(plain.get('select').element.selectedIndex).toBe(0)
    const preset = mount({ components, template: `<NativeSelect :default-value="2">${options}</NativeSelect>` }, { attachTo: document.body })
    expect(preset.get('select').element.selectedIndex).toBe(1)
    preset.unmount()
  })

  it('puts attributes on the select, class on the wrapper, and marks size, variant and invalid', () => {
    const w = mount(NativeSelect, { props: { size: 'sm', variant: 'soft', invalid: true, class: 'w-40' }, attrs: { name: 'flour', disabled: true } })
    const select = w.get('select')
    expect(select.attributes('name')).toBe('flour')
    expect(select.attributes('disabled')).toBeDefined()
    expect(select.attributes('aria-invalid')).toBe('true')
    expect(select.attributes('data-size')).toBe('sm')
    expect(select.attributes('data-variant')).toBe('soft')
    expect(select.classes()).toContain('bg-muted')
    expect(w.attributes('data-slot')).toBe('native-select-wrapper')
    expect(w.classes()).toContain('w-40')
    expect(w.classes()).not.toContain('w-full')
  })

  it('is wired by ElfField', () => {
    const w = mount({ components, template: `<Field id="flour" label="Flour" error="Pick one"><FieldControl><NativeSelect><NativeSelectOptGroup label="Grain">${options}</NativeSelectOptGroup></NativeSelect></FieldControl></Field>` })
    const select = w.get('select')
    expect(select.attributes('id')).toBe('flour')
    expect(select.attributes('aria-invalid')).toBe('true')
    expect(select.attributes('aria-describedby')).toContain('flour-error')
    expect(w.get('label').attributes('for')).toBe('flour')
    expect(w.get('optgroup').attributes('data-slot')).toBe('native-select-optgroup')
  })
})
