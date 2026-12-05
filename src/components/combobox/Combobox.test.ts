import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Combobox, ComboboxAnchor, ComboboxCancel, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxTrigger } from '.'

let wrapper: ReturnType<typeof mount> | undefined

function combobox(rootProps: Record<string, unknown> = {}, anchorProps: Record<string, unknown> = {}, children?: () => unknown) {
  wrapper = mount(Combobox, {
    props: rootProps,
    slots: {
      default: () => [
        h(ComboboxAnchor, anchorProps, () => [h(ComboboxInput, { 'aria-label': 'Member' }), h(ComboboxCancel), h(ComboboxTrigger)]),
        h(ComboboxList, () => children?.() ?? [h(ComboboxEmpty), h(ComboboxItem, { value: 'Alpha' }, () => 'Alpha'), h(ComboboxItem, { value: 'Beta' }, () => 'Beta')]),
      ],
    },
    attachTo: document.body,
  })
  return wrapper
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

describe('Combobox', () => {
  it('renders an anchor with the field surface, an input with the locale placeholder and a toggle', () => {
    const w = combobox()
    const anchor = w.get('[data-slot="combobox-anchor"]')
    expect(anchor.classes()).toContain('border-field')
    expect(anchor.classes()).toContain('bg-field-bg')
    const input = w.get('[data-slot="combobox-input"]')
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-expanded')).toBe('false')
    expect(input.attributes('placeholder')).toBe('Search…')
    expect(w.get('[data-slot="combobox-trigger"]').attributes('aria-label')).toBe('Search')
    expect(w.get('[data-slot="combobox-cancel"]').attributes('aria-label')).toBe('Clear')
  })

  it('takes texts from the active locale and lets props win', () => {
    wrapper = mount(ConfigProvider, {
      props: { locale: 'tr' },
      slots: {
        default: () => h(Combobox, null, () => h(ComboboxAnchor, null, () => [h(ComboboxInput), h(ComboboxCancel), h(ComboboxTrigger, { label: 'Aç' })])),
      },
      attachTo: document.body,
    })
    expect(wrapper.get('[data-slot="combobox-input"]').attributes('placeholder')).toBe('Ara…')
    expect(wrapper.get('[data-slot="combobox-cancel"]').attributes('aria-label')).toBe('Temizle')
    expect(wrapper.get('[data-slot="combobox-trigger"]').attributes('aria-label')).toBe('Aç')
  })

  it('applies glass and invalid to the anchor and merges classes', () => {
    const w = combobox({}, { glass: true, invalid: true, class: 'w-40' })
    const anchor = w.get('[data-slot="combobox-anchor"]')
    expect(anchor.attributes('data-glass')).toBeDefined()
    expect(anchor.attributes('aria-invalid')).toBe('true')
    expect(anchor.classes()).toContain('w-40')
    expect(anchor.classes().join(' ')).toContain('--elf-glass-bg')
  })

  it('opens the list from the toggle and renders items, then the empty state', async () => {
    const w = combobox()
    await w.get('[data-slot="combobox-trigger"]').trigger('click')
    await nextTick()
    const items = [...document.querySelectorAll('[data-slot="combobox-item"]')]
    expect(items.map(i => i.textContent?.trim())).toEqual(['Alpha', 'Beta'])
    expect(document.querySelector('[role="listbox"]')).not.toBeNull()
    expect(document.querySelector('[data-slot="combobox-empty"]')).toBeNull()
    const input = w.get('input')
    await input.setValue('zzz')
    await nextTick()
    await nextTick()
    expect(document.querySelector('[data-slot="combobox-empty"]')?.textContent?.trim()).toBe('No results')
  })

  it('filters items while typing and selects a clicked item', async () => {
    const w = combobox()
    const input = w.get('input')
    await input.setValue('be')
    await nextTick()
    await nextTick()
    expect([...document.querySelectorAll('[data-slot="combobox-item"]')].map(i => i.textContent?.trim())).toEqual(['Beta'])
    ;(document.querySelector('[data-slot="combobox-item"]') as HTMLElement).click()
    await nextTick()
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['Beta'])
  })

  it('does not select disabled items', async () => {
    const w = combobox({}, {}, () => [h(ComboboxItem, { value: 'Alpha', disabled: true }, () => 'Alpha')])
    await w.get('[data-slot="combobox-trigger"]').trigger('click')
    await nextTick()
    const item = document.querySelector('[data-slot="combobox-item"]') as HTMLElement
    expect(item.hasAttribute('data-disabled')).toBe(true)
    item.click()
    await nextTick()
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })

  it('supports multiple selection', async () => {
    const w = combobox({ multiple: true, modelValue: ['Alpha'] })
    await w.get('[data-slot="combobox-trigger"]').trigger('click')
    await nextTick()
    expect(document.querySelector('[role="listbox"]')?.getAttribute('aria-multiselectable')).toBe('true')
    ;(document.querySelectorAll('[data-slot="combobox-item"]')[1] as HTMLElement).click()
    await nextTick()
    expect(w.emitted('update:modelValue')?.[0]).toEqual([['Alpha', 'Beta']])
  })

  it('is disabled through the root', () => {
    const w = combobox({ disabled: true })
    expect(w.get('input').attributes('disabled')).toBeDefined()
    expect(w.get('[data-slot="combobox-trigger"]').attributes('disabled')).toBeDefined()
  })
})
