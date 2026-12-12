import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Button } from '.'

describe('Button', () => {
  it('renders a button with default variant and size', () => {
    const w = mount(Button, { slots: { default: 'Save' } })
    expect(w.element.tagName).toBe('BUTTON')
    expect(w.text()).toBe('Save')
    expect(w.attributes('data-variant')).toBe('default')
    expect(w.attributes('data-size')).toBe('default')
    expect(w.classes()).toContain('bg-primary')
  })

  it.each([
    ['secondary', 'bg-secondary'],
    ['outline', 'border-outline'],
    ['ghost', 'hover:bg-accent'],
    ['destructive', 'bg-destructive'],
    ['link', 'underline-offset-4'],
  ] as const)('applies the %s variant', (variant, cls) => {
    const w = mount(Button, { props: { variant } })
    expect(w.classes()).toContain(cls)
  })

  it.each([
    ['sm', 'min-h-8'],
    ['lg', 'min-h-10'],
    ['icon', 'size-9'],
  ] as const)('applies the %s size', (size, cls) => {
    expect(mount(Button, { props: { size } }).classes()).toContain(cls)
  })

  it('does not glow by default and exposes no glow marker', () => {
    const w = mount(Button)
    expect(w.attributes('data-glow')).toBeUndefined()
    expect(w.classes().some(c => c.includes('elf-glow'))).toBe(false)
  })

  it.each([
    ['default', '--elf-primary'],
    ['secondary', '--elf-secondary-foreground'],
    ['outline', '--elf-primary'],
    ['ghost', '--elf-primary'],
    ['destructive', '--elf-destructive'],
    ['link', '--elf-primary'],
  ] as const)('glow on the %s variant uses %s', (variant, token) => {
    const w = mount(Button, { props: { variant, glow: true } })
    expect(w.attributes('data-glow')).toBe('')
    expect(w.classes()).toContain('shadow-(--elf-glow-rest)')
    expect(w.classes()).toContain(`[--elf-glow-color:var(${token})]`)
  })

  it('drops the glow without motion and in forced-colors mode', () => {
    const w = mount(Button, { props: { glow: true } })
    expect(w.classes()).toContain('motion-reduce:transition-none')
    expect(w.classes()).toContain('forced-colors:shadow-none')
  })

  it('merges custom classes over variant classes', () => {
    const w = mount(Button, { props: { class: 'h-20' } })
    expect(w.classes()).toContain('h-20')
    expect(w.classes()).not.toContain('min-h-9')
  })

  it('renders another element through as', () => {
    const w = mount(Button, { props: { as: 'a' }, attrs: { href: '/x' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('/x')
  })

  it('merges onto the child with asChild', () => {
    const w = mount(Button, { props: { asChild: true }, slots: { default: '<a href="/y">Go</a>' } })
    expect(w.element.tagName).toBe('A')
    expect(w.classes()).toContain('bg-primary')
  })

  it('respects disabled', () => {
    const w = mount(Button, { attrs: { disabled: '' } })
    expect(w.attributes('disabled')).toBeDefined()
  })

  it('is opaque by default and exposes no glass marker', () => {
    const w = mount(Button)
    expect(w.attributes('data-glass')).toBeUndefined()
    expect(w.classes().some(c => c.includes('elf-glass'))).toBe(false)
  })

  it.each(['default', 'secondary', 'outline', 'ghost', 'destructive'] as const)('glass replaces the opaque surface of the %s variant', (variant) => {
    const w = mount(Button, { props: { variant, glass: true } })
    expect(w.attributes('data-glass')).toBe('')
    for (const cls of ['bg-(color:--elf-glass-bg)', 'shadow-(--elf-glass-highlight)', 'backdrop-blur-(--elf-glass-blur)'])
      expect(w.classes(), cls).toContain(cls)
    expect(w.classes()).toContain('text-foreground')
    expect(w.classes().filter(c => /^bg-(?!\()/.test(c))).toEqual([])
  })

  it('uses the glass edge on the outline variant', () => {
    expect(mount(Button, { props: { variant: 'outline', glass: true } }).classes()).toContain('border-(color:--elf-glass-border)')
  })

  it('keeps the link variant free of a glass surface', () => {
    const w = mount(Button, { props: { variant: 'link', glass: true } })
    expect(w.classes()).not.toContain('bg-(color:--elf-glass-bg)')
  })

  it('lets consumer classes override the glass surface', () => {
    const w = mount(Button, { props: { glass: true, class: 'bg-red-500' } })
    expect(w.classes()).toContain('bg-red-500')
    expect(w.classes()).not.toContain('bg-(color:--elf-glass-bg)')
  })

  describe('loading', () => {
    it('is idle by default', () => {
      const w = mount(Button, { slots: { default: 'Save' } })
      expect(w.attributes('aria-busy')).toBeUndefined()
      expect(w.attributes('data-loading')).toBeUndefined()
      expect(w.attributes('disabled')).toBeUndefined()
      expect(w.find('[data-slot="spinner"]').exists()).toBe(false)
    })

    it('disables the button, marks it busy and shows a spinner before the label', () => {
      const w = mount(Button, { props: { loading: true }, slots: { default: 'Save' } })
      expect(w.attributes('disabled')).toBeDefined()
      expect(w.attributes('aria-busy')).toBe('true')
      expect(w.attributes('data-loading')).toBe('')
      expect(w.attributes('loading')).toBeUndefined()
      const spinner = w.get('[data-slot="spinner"]')
      expect(spinner.attributes('aria-hidden')).toBe('true')
      expect(w.element.firstElementChild).toBe(spinner.element)
      expect(w.text()).toContain('Save')
    })

    it('does not emit clicks while loading', async () => {
      const w = mount(Button, { props: { loading: true } })
      await w.trigger('click')
      expect(w.emitted('click')).toBeUndefined()
    })

    it('keeps an icon button square by hiding its icon', () => {
      const w = mount(Button, { props: { loading: true, size: 'icon' }, slots: { default: '<svg data-testid="icon"></svg>' } })
      expect(w.classes()).toContain('size-9')
      expect(w.classes()).toContain('[&>:not([data-slot=spinner])]:hidden')
    })

    it('marks an asChild child aria-disabled without adding a spinner', () => {
      const w = mount(Button, { props: { loading: true, asChild: true }, slots: { default: '<a href="/x">Go</a>' } })
      expect(w.element.tagName).toBe('A')
      expect(w.attributes('aria-disabled')).toBe('true')
      expect(w.attributes('aria-busy')).toBe('true')
      expect(w.attributes('disabled')).toBeUndefined()
      expect(w.find('[data-slot="spinner"]').exists()).toBe(false)
    })
  })

  describe('quiet variants and morph', () => {
    it('subtle is a tinted fill with no border', () => {
      const w = mount(Button, { props: { variant: 'subtle' } })
      expect(w.attributes('data-variant')).toBe('subtle')
      expect(w.classes()).toEqual(expect.arrayContaining(['bg-primary/10', 'text-foreground', 'hover:bg-primary/20']))
      expect(w.classes()).not.toContain('border')
    })

    it('underline is always underlined, thickens on hover and drops the box padding', () => {
      const w = mount(Button, { props: { variant: 'underline' } })
      expect(w.classes()).toEqual(expect.arrayContaining(['underline', 'decoration-1', 'hover:decoration-2', 'px-0', 'h-auto', 'focus-visible:ring-3']))
      expect(w.classes()).not.toContain('px-4')
    })

    it('morph is a pill at rest and square on hover and focus, static under reduced motion', () => {
      const w = mount(Button, { props: { morph: true } })
      expect(w.attributes('data-morph')).toBe('')
      expect(w.classes()).toEqual(expect.arrayContaining(['rounded-[min(var(--elf-radius-pill),1.25rem)]', 'hover:rounded-none', 'focus-visible:rounded-none', 'motion-reduce:transition-none']))
      expect(w.classes()).not.toContain('rounded-md')
      expect(mount(Button).attributes('data-morph')).toBeUndefined()
    })
  })
})
