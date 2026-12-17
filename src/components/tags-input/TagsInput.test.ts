import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { TagsInput } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

function mountTags(props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) {
  wrapper = mount(TagsInput, { props, attrs, attachTo: document.body })
  return wrapper
}
const input = () => document.querySelector<HTMLInputElement>('[data-slot="tags-input-input"]')!
const items = () => [...document.querySelectorAll<HTMLElement>('[data-slot="tags-input-item"]')]

async function type(text: string, key = 'Enter') {
  const el = input()
  el.value = text
  el.dispatchEvent(new Event('input', { bubbles: true }))
  el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  await nextTick()
}

describe('TagsInput', () => {
  it('renders the tags, the localized placeholder and named remove buttons', () => {
    const w = mountTags({ defaultValue: ['Vue', 'Nuxt'] }, { 'aria-label': 'Skills' })
    expect(w.attributes('data-slot')).toBe('tags-input')
    expect(items().map(i => i.textContent?.trim())).toEqual(['Vue', 'Nuxt'])
    expect(input().placeholder).toBe('Add a tag')
    expect(input().getAttribute('aria-label')).toBe('Skills')
    expect(w.attributes('aria-label')).toBeUndefined()
    const names = [...document.querySelectorAll('[data-slot="tags-input-item-delete"]')].map(b => b.getAttribute('aria-label'))
    expect(names).toEqual(['Remove Vue', 'Remove Nuxt'])
  })

  it('uses the Turkish texts and lets props win', () => {
    wrapper = mount({
      components: { ConfigProvider, TagsInput },
      template: '<ConfigProvider locale="tr"><TagsInput :default-value="[\'Bisiklet\']" clearable aria-label="Etiketler" /><TagsInput placeholder="Own" aria-label="x" /></ConfigProvider>',
    }, { attachTo: document.body })
    const inputs = document.querySelectorAll<HTMLInputElement>('[data-slot="tags-input-input"]')
    expect(inputs[0]!.placeholder).toBe('Etiket ekle')
    expect(inputs[1]!.placeholder).toBe('Own')
    expect(document.querySelector('[data-slot="tags-input-item-delete"]')!.getAttribute('aria-label')).toBe('Bisiklet öğesini kaldır')
    expect(document.querySelector('[data-slot="tags-input-clear"]')!.getAttribute('aria-label')).toBe('Temizle')
  })

  it('adds a tag on Enter and ignores duplicates', async () => {
    const w = mountTags({ defaultValue: ['a'] }, { 'aria-label': 'Tags' })
    await type('b')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([['a', 'b']])
    await type('a')
    expect(w.emitted('reject')?.at(-1)).toEqual(['a'])
    expect(items()).toHaveLength(2)
  })

  it('stops at max', async () => {
    const w = mountTags({ defaultValue: ['a', 'b'], max: 2 }, { 'aria-label': 'Tags' })
    await type('c')
    expect(items()).toHaveLength(2)
    expect(w.emitted('reject')?.at(-1)).toEqual(['c'])
  })

  it('removes a tag with its button', async () => {
    const w = mountTags({ defaultValue: ['a', 'b'] }, { 'aria-label': 'Tags' })
    document.querySelector<HTMLElement>('[data-slot="tags-input-item-delete"]')!.click()
    await nextTick()
    expect(w.emitted('removeTag')?.at(-1)).toEqual(['a'])
    expect(items().map(i => i.textContent?.trim())).toEqual(['b'])
  })

  it('clears every tag with the clear button only when clearable', async () => {
    const w = mountTags({ defaultValue: ['a', 'b'], clearable: true }, { 'aria-label': 'Tags' })
    document.querySelector<HTMLElement>('[data-slot="tags-input-clear"]')!.click()
    await nextTick()
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([[]])
    expect(document.querySelector('[data-slot="tags-input-clear"]')).toBeNull()
    w.unmount()
    mountTags({ defaultValue: ['a'] })
    expect(document.querySelector('[data-slot="tags-input-clear"]')).toBeNull()
  })

  it('disables the input and dims the field', () => {
    const w = mountTags({ disabled: true, defaultValue: ['a'] }, { 'aria-label': 'Tags' })
    expect(input().disabled).toBe(true)
    expect(w.attributes('data-disabled')).toBe('')
  })

  it('is opaque by default and glass swaps the surface without leaking the prop', () => {
    const plain = mountTags()
    expect(plain.classes()).toContain('bg-field-bg')
    expect(plain.attributes('data-glass')).toBeUndefined()
    plain.unmount()
    const glass = mountTags({ glass: true })
    expect(glass.attributes('data-glass')).toBe('')
    expect(glass.attributes('glass')).toBeUndefined()
    expect(glass.classes()).toContain('bg-(color:--elf-glass-bg)')
    expect(glass.classes()).not.toContain('bg-field-bg')
  })

  it('routes aria-invalid to the input', () => {
    const w = mountTags({}, { 'aria-invalid': 'true' })
    expect(input().getAttribute('aria-invalid')).toBe('true')
    expect(w.attributes('aria-invalid')).toBeUndefined()
  })
})
