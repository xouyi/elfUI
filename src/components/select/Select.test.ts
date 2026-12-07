import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Field, FieldControl } from '../field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, selectTriggerVariants } from '.'

function select(rootProps: Record<string, unknown> = {}, triggerProps: Record<string, unknown> = {}) {
  return mount(Select, {
    props: rootProps,
    slots: {
      default: () => [
        h(SelectTrigger, { 'aria-label': 'Role', ...triggerProps }, () => h(SelectValue, { placeholder: 'Pick one' })),
        h(SelectContent, () => [h(SelectItem, { value: 'a' }, () => 'Alpha'), h(SelectItem, { value: 'b' }, () => 'Beta')]),
      ],
    },
    attachTo: document.body,
  })
}

describe('Select', () => {
  it('renders a combobox trigger with data-slot, a placeholder and a chevron', () => {
    const w = select()
    const trigger = w.get('[data-slot="select-trigger"]')
    expect(trigger.element.tagName).toBe('BUTTON')
    expect(trigger.attributes('role')).toBe('combobox')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(trigger.attributes('data-placeholder')).toBeDefined()
    expect(trigger.get('[data-slot="select-value"]').text()).toBe('Pick one')
    expect(trigger.find('svg').exists()).toBe(true)
    w.unmount()
  })

  it('shows the label of the selected item for a default value and a controlled value', async () => {
    const w = select({ defaultValue: 'b' })
    await new Promise(resolve => setTimeout(resolve, 50))
    expect(w.get('[data-slot="select-value"]').text()).toBe('Beta')
    w.unmount()
    const controlled = select({ modelValue: 'a' })
    await new Promise(resolve => setTimeout(resolve, 50))
    expect(controlled.get('[data-slot="select-value"]').text()).toBe('Alpha')
    expect(controlled.find('[data-placeholder]').exists()).toBe(false)
    controlled.unmount()
  })

  it('has default and sm sizes and sets aria-invalid from invalid', () => {
    expect(select().get('button').attributes('data-size')).toBe('default')
    expect(select({}, { size: 'sm' }).get('button').attributes('data-size')).toBe('sm')
    expect(selectTriggerVariants({ size: 'sm' })).toContain('h-8')
    expect(select({}, { invalid: true }).get('button').attributes('aria-invalid')).toBe('true')
    expect(select().get('button').attributes('aria-invalid')).toBeUndefined()
  })

  it('is disabled through the root and merges custom trigger classes', () => {
    const w = select({ disabled: true }, { class: 'w-40' })
    const trigger = w.get('button')
    expect(trigger.attributes('disabled')).toBeDefined()
    expect(trigger.classes()).toContain('w-40')
    w.unmount()
  })

  it('opens a listbox of options on pointer down and shows the options in a portal', async () => {
    const w = select()
    await w.get('button').trigger('pointerdown', { button: 0, ctrlKey: false, pointerType: 'mouse' })
    await new Promise(resolve => setTimeout(resolve, 50))
    expect(w.get('button').attributes('aria-expanded')).toBe('true')
    const options = [...document.body.querySelectorAll('[role="option"]')]
    expect(options.map(o => o.textContent?.trim())).toEqual(['Alpha', 'Beta'])
    expect(document.body.querySelector('[data-slot="select-content"]')).not.toBeNull()
    w.unmount()
  })

  it('is wired by Field: id, aria-describedby, aria-invalid and aria-required on the trigger', () => {
    const w = mount(Field, {
      props: { id: 'f', label: 'Role', description: 'Help', error: 'Required', required: true },
      slots: {
        default: () => h(Select, null, () => [
          h(FieldControl, () => h(SelectTrigger, null, () => h(SelectValue, { placeholder: 'Pick' }))),
          h(SelectContent, () => h(SelectItem, { value: 'a' }, () => 'Alpha')),
        ]),
      },
    })
    const trigger = w.get('button[role="combobox"]')
    expect(trigger.attributes('id')).toBe('f')
    expect(trigger.attributes('aria-describedby')).toBe('f-description f-error')
    expect(trigger.attributes('aria-invalid')).toBe('true')
    expect(trigger.attributes('aria-required')).toBe('true')
    expect(w.get('label').attributes('for')).toBe('f')
    w.unmount()
  })

  it('is opaque by default and glass on the content when asked', async () => {
    const w = mount(Select, {
      props: { open: true },
      slots: {
        default: () => [
          h(SelectTrigger, { 'aria-label': 'Role' }, () => h(SelectValue, { placeholder: 'Pick one' })),
          h(SelectContent, { glass: true }, () => h(SelectItem, { value: 'a' }, () => 'Alpha')),
        ],
      },
      attachTo: document.body,
    })
    await new Promise(resolve => setTimeout(resolve, 30))
    const el = document.body.querySelector<HTMLElement>('[data-slot="select-content"]')!
    expect(el.getAttribute('data-glass')).toBe('')
    for (const cls of ['bg-(color:--elf-glass-bg)', 'shadow-(--elf-glass-highlight)', 'backdrop-blur-(--elf-glass-blur)', 'text-foreground'])
      expect(el.classList.contains(cls), cls).toBe(true)
    expect(el.classList.contains('bg-popover')).toBe(false)
    expect(el.classList.contains('shadow-md')).toBe(false)
    expect(el.hasAttribute('glass')).toBe(false)
    w.unmount()
    const plain = select({ open: true })
    await new Promise(resolve => setTimeout(resolve, 30))
    const opaque = document.body.querySelector<HTMLElement>('[data-slot="select-content"]')!
    expect(opaque.hasAttribute('data-glass')).toBe(false)
    expect(opaque.classList.contains('bg-popover')).toBe(true)
    plain.unmount()
  })

  it('draws a glass trigger when asked and an opaque one otherwise', () => {
    const glass = select({}, { glass: true })
    const el = glass.get('[data-slot="select-trigger"]')
    expect(el.attributes('data-glass')).toBe('')
    for (const cls of ['bg-(color:--elf-glass-bg)', 'shadow-(--elf-glass-highlight)', 'backdrop-blur-(--elf-glass-blur)'])
      expect(el.classes(), cls).toContain(cls)
    expect(el.attributes('glass')).toBeUndefined()
    glass.unmount()
    const plain = select()
    expect(plain.get('[data-slot="select-trigger"]').attributes('data-glass')).toBeUndefined()
    plain.unmount()
  })

  it('falls back to the localized placeholder when SelectValue has none', () => {
    const w = mount(Select, {
      slots: { default: () => [h(SelectTrigger, { 'aria-label': 'Role' }, () => h(SelectValue)), h(SelectContent, () => h(SelectItem, { value: 'a' }, () => 'Alpha'))] },
      attachTo: document.body,
    })
    expect(w.get('[data-slot="select-value"]').text()).toBe('Select an option')
    w.unmount()
    const tr = mount(ConfigProvider, {
      props: { locale: 'tr' },
      slots: { default: () => h(Select, null, () => [h(SelectTrigger, { 'aria-label': 'Rol' }, () => h(SelectValue)), h(SelectContent, () => h(SelectItem, { value: 'a' }, () => 'Alpha'))]) },
      attachTo: document.body,
    })
    expect(tr.get('[data-slot="select-value"]').text()).toBe('Bir seçenek seçin')
    tr.unmount()
  })

  it('supports the underline and soft variants and the lg size on the trigger', () => {
    const w = select({}, { variant: 'underline', size: 'lg' })
    const trigger = w.get('[data-slot="select-trigger"]')
    expect(trigger.attributes('data-variant')).toBe('underline')
    expect(trigger.attributes('data-size')).toBe('lg')
    expect(trigger.classes()).toEqual(expect.arrayContaining(['h-10', 'border-x-0', 'border-t-0', 'bg-transparent', 'px-0']))
    expect(trigger.attributes('variant')).toBeUndefined()
    w.unmount()
    expect(selectTriggerVariants({ variant: 'soft' })).toContain('bg-muted')
  })
})
