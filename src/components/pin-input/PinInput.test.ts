import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { PinInput, PinInputGroup, PinInputSeparator, PinInputSlot } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

function mountPin(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  wrapper = mount(PinInput, { props, attrs, attachTo: document.body })
  return wrapper
}
const slots = () => [...document.querySelectorAll<HTMLInputElement>('[data-slot="pin-input-slot"]')]

async function enter(index: number, value: string) {
  const el = slots()[index]!
  el.focus()
  el.value = value
  el.dispatchEvent(new Event('input', { bubbles: true }))
  await nextTick()
}

describe('PinInput', () => {
  it('renders length slots in a named group', () => {
    const w = mountPin({ length: 4, type: 'number' }, { 'aria-label': 'Code' })
    expect(w.attributes('data-slot')).toBe('pin-input')
    expect(w.attributes('role')).toBe('group')
    expect(w.attributes('aria-label')).toBe('Code')
    expect(slots()).toHaveLength(4)
    expect(slots()[0]!.getAttribute('inputmode')).toBe('numeric')
  })

  it('defaults to six text slots', () => {
    mountPin()
    expect(slots()).toHaveLength(6)
    expect(slots()[0]!.getAttribute('inputmode')).toBe('text')
  })

  it('emits update and complete when the last slot is filled', async () => {
    const w = mountPin({ length: 3, type: 'number' }, { 'aria-label': 'Code' })
    await enter(0, '1')
    await enter(1, '2')
    expect(w.emitted('complete')).toBeUndefined()
    await enter(2, '3')
    expect(w.emitted('complete')?.at(-1)).toEqual([[1, 2, 3]])
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([[1, 2, 3]])
  })

  it('masks with password inputs and sets the one-time-code autocomplete', () => {
    mountPin({ mask: true, otp: true, length: 2 })
    expect(slots()[0]!.getAttribute('type')).toBe('password')
    expect(slots()[0]!.getAttribute('autocomplete')).toBe('one-time-code')
  })

  it('disables every slot', () => {
    mountPin({ disabled: true, length: 2 })
    expect(slots().every(s => s.disabled)).toBe(true)
  })

  it('propagates aria-invalid and glass to the slots, not to the group', () => {
    const w = mountPin({ glass: true, length: 2 }, { 'aria-invalid': 'true' })
    expect(w.attributes('aria-invalid')).toBeUndefined()
    for (const slot of slots()) {
      expect(slot.getAttribute('aria-invalid')).toBe('true')
      expect(slot.getAttribute('data-glass')).toBe('')
      expect(slot.className).toContain('bg-(color:--elf-glass-bg)')
      expect(slot.className).not.toContain('bg-field-bg')
    }
  })

  it('slots are opaque by default', () => {
    mountPin({ length: 1 })
    expect(slots()[0]!.getAttribute('data-glass')).toBeNull()
    expect(slots()[0]!.className).toContain('bg-field-bg')
  })

  it('composes groups and a hidden separator', () => {
    wrapper = mount({
      components: { PinInput, PinInputGroup, PinInputSeparator, PinInputSlot },
      template: '<PinInput aria-label="Code"><PinInputGroup><PinInputSlot :index="0" /></PinInputGroup><PinInputSeparator /><PinInputGroup><PinInputSlot :index="1" /></PinInputGroup></PinInput>',
    }, { attachTo: document.body })
    expect(slots()).toHaveLength(2)
    expect(document.querySelector('[data-slot="pin-input-separator"]')!.getAttribute('aria-hidden')).toBe('true')
  })
})
