import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Autocomplete, suggestionGroup, suggestionLabel } from '.'

let wrapper: ReturnType<typeof mount> | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

function mountAutocomplete(props: Record<string, unknown> = {}) {
  wrapper = mount(Autocomplete, { props: { suggestions: ['Alpha', 'Beta'], 'aria-label': 'Name', ...props }, attachTo: document.body })
  return wrapper
}

describe('Autocomplete helpers', () => {
  it('reads label and group of suggestions', () => {
    expect(suggestionLabel('a')).toBe('a')
    expect(suggestionLabel({ label: 'L', value: 'v' })).toBe('L')
    expect(suggestionLabel({ name: 'N' })).toBe('N')
    expect(suggestionGroup({ label: 'a', group: 'G' })).toBe('G')
    expect(suggestionGroup('a')).toBeUndefined()
  })
})

describe('Autocomplete', () => {
  it('renders a combobox input in a field surface with autocomplete semantics', () => {
    const w = mountAutocomplete({ placeholder: 'Pick' })
    const input = w.get('[data-slot="autocomplete-input"]')
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-autocomplete')).toBe('list')
    expect(input.attributes('aria-expanded')).toBe('false')
    expect(input.attributes('aria-label')).toBe('Name')
    expect(input.attributes('placeholder')).toBe('Pick')
    expect(w.get('[data-slot="combobox-anchor"]').classes()).toContain('border-field')
  })

  it('keeps the typed text as the value and filters suggestions', async () => {
    const w = mountAutocomplete()
    const input = w.get('input')
    await input.setValue('Be')
    await nextTick()
    expect(w.emitted('update:modelValue')!.at(-1)).toEqual(['Be'])
    const items = [...document.body.querySelectorAll('[data-slot="autocomplete-item"]')]
    expect(items.map(i => i.textContent!.trim())).toEqual(['Beta'])
  })

  it('shows the empty state from the locale', async () => {
    const w = mountAutocomplete()
    await w.get('input').setValue('zzz')
    await nextTick()
    expect(document.body.querySelector('[data-slot="combobox-empty"]')?.textContent).toContain('No results')
  })

  it('shows a spinner and a loading row while loading without suggestions', async () => {
    const w = mountAutocomplete({ loading: true, suggestions: [], ignoreFilter: true })
    expect(w.get('[data-slot="spinner"]').text()).toBe('Loading')
    expect(w.get('input').attributes('aria-busy')).toBe('true')
    await w.get('input').setValue('a')
    await nextTick()
    expect(document.body.querySelector('[data-slot="autocomplete-loading"]')).not.toBeNull()
  })

  it('groups object suggestions and honours getLabel', async () => {
    const w = mountAutocomplete({
      suggestions: [{ title: 'Drill', kind: 'Power' }, { title: 'Hex key', kind: 'Hand' }],
      getLabel: (s: { title: string }) => s.title,
      getGroup: (s: { kind: string }) => s.kind,
    })
    await w.get('input').trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    await nextTick()
    expect([...document.body.querySelectorAll('[data-slot="combobox-label"]')].map(l => l.textContent)).toEqual(['Power', 'Hand'])
    expect([...document.body.querySelectorAll('[data-slot="autocomplete-item"]')].map(l => l.textContent!.trim())).toEqual(['Drill', 'Hex key'])
  })

  it('uses Turkish texts in a ConfigProvider', async () => {
    wrapper = mount(ConfigProvider, { props: { locale: 'tr' }, slots: { default: () => h(Autocomplete, { suggestions: ['Ankara'], 'aria-label': 'Şehir' }) }, attachTo: document.body })
    await wrapper.get('input').setValue('zzz')
    await nextTick()
    expect(document.body.querySelector('[data-slot="combobox-empty"]')?.textContent).toContain('Sonuç yok')
  })

  it('applies glass to the field and the list', async () => {
    const w = mountAutocomplete({ glass: true })
    await w.get('input').setValue('A')
    await nextTick()
    expect(w.get('[data-slot="combobox-anchor"]').attributes('data-glass')).toBeDefined()
    expect(document.body.querySelector('[data-slot="combobox-list"]')?.getAttribute('data-glass')).not.toBeNull()
  })
})
