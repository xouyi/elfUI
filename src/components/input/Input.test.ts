import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Input } from '.'

describe('Input', () => {
  it('renders an input and forwards attributes', () => {
    const w = mount(Input, { attrs: { placeholder: 'Name', type: 'email', 'aria-invalid': 'true' } })
    expect(w.element.tagName).toBe('INPUT')
    expect(w.attributes('placeholder')).toBe('Name')
    expect(w.attributes('type')).toBe('email')
    expect(w.attributes('aria-invalid')).toBe('true')
    expect(w.attributes('data-slot')).toBe('input')
  })

  it('supports v-model', async () => {
    const w = mount(Input, { props: { modelValue: 'a' } })
    expect((w.element as HTMLInputElement).value).toBe('a')
    await w.setValue('abc')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual(['abc'])
  })

  it('uses the default value when uncontrolled', () => {
    const w = mount(Input, { props: { defaultValue: 'hi' } })
    expect((w.element as HTMLInputElement).value).toBe('hi')
  })

  it('merges custom classes', () => {
    expect(mount(Input, { props: { class: 'h-12' } }).classes()).toContain('h-12')
  })

  it('is opaque by default', () => {
    const w = mount(Input)
    expect(w.attributes('data-glass')).toBeUndefined()
    expect(w.classes()).toContain('bg-field-bg')
  })

  it('glass replaces the field surface, keeps the focus ring and invalid styles, and does not leak', () => {
    const w = mount(Input, { props: { glass: true } })
    expect(w.attributes('data-glass')).toBe('')
    expect(w.attributes('glass')).toBeUndefined()
    for (const cls of ['bg-(color:--elf-glass-bg)', 'border-(color:--elf-glass-border)', 'shadow-(--elf-glass-highlight)', 'backdrop-blur-(--elf-glass-blur)'])
      expect(w.classes(), cls).toContain(cls)
    expect(w.classes()).not.toContain('bg-field-bg')
    expect(w.classes()).toContain('focus-visible:ring-3')
    expect(w.classes()).toContain('aria-invalid:border-destructive')
    expect(w.classes()).toContain('placeholder:text-muted-foreground')
    expect(mount(Input, { props: { glass: true, class: 'bg-red-500' } }).classes()).toContain('bg-red-500')
  })

  it('keeps the default classes and DOM when no variant or size is set', () => {
    const w = mount(Input)
    const original = 'h-9 w-full min-w-0 rounded-md border border-field bg-field-bg px-3 py-1 text-base text-foreground transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/30'
    expect(w.attributes('class')).toBe(original)
    expect(w.attributes('data-variant')).toBeUndefined()
    expect(w.attributes('data-size')).toBeUndefined()
  })

  it('underline draws only a bottom rule with a 2px ring-coloured focus rule and ignores glass', () => {
    const w = mount(Input, { props: { variant: 'underline', glass: true } })
    expect(w.attributes('data-variant')).toBe('underline')
    expect(w.attributes('data-glass')).toBeUndefined()
    for (const cls of ['border-x-0', 'border-t-0', 'bg-transparent', 'px-0', 'rounded-none', 'focus-visible:ring-0', 'focus-visible:border-ring', 'focus-visible:shadow-[inset_0_-1px_0_var(--color-ring)]', 'aria-invalid:border-destructive'])
      expect(w.classes(), cls).toContain(cls)
    expect(w.classes()).not.toContain('bg-field-bg')
    expect(w.classes()).not.toContain('px-3')
  })

  it('soft is a borderless muted fill that glass can still replace, and sizes change the height', () => {
    const soft = mount(Input, { props: { variant: 'soft', size: 'sm' } })
    expect(soft.classes()).toEqual(expect.arrayContaining(['border-transparent', 'bg-muted', 'h-8', 'focus-visible:ring-3']))
    expect(soft.attributes('data-size')).toBe('sm')
    const glass = mount(Input, { props: { variant: 'soft', glass: true } })
    expect(glass.attributes('data-glass')).toBe('')
    expect(glass.classes()).not.toContain('bg-muted')
    expect(mount(Input, { props: { size: 'lg' } }).classes()).toEqual(expect.arrayContaining(['h-10', 'px-4']))
  })
})
