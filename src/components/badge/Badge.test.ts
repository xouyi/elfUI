import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Badge } from '.'

describe('Badge', () => {
  it('renders a span with the default variant', () => {
    const w = mount(Badge, { slots: { default: 'New' } })
    expect(w.element.tagName).toBe('SPAN')
    expect(w.text()).toBe('New')
    expect(w.classes()).toContain('bg-primary')
  })

  it.each([
    ['secondary', 'bg-secondary'],
    ['outline', 'border-border'],
    ['destructive', 'bg-destructive'],
    ['success', 'bg-success'],
    ['warning', 'bg-warning'],
    ['info', 'bg-info'],
  ] as const)('applies the %s variant', (variant, cls) => {
    const w = mount(Badge, { props: { variant } })
    expect(w.classes()).toContain(cls)
    expect(w.attributes('data-variant')).toBe(variant)
  })

  it('supports as', () => {
    expect(mount(Badge, { props: { as: 'a' } }).element.tagName).toBe('A')
  })

  it('is opaque by default', () => {
    const w = mount(Badge)
    expect(w.attributes('data-glass')).toBeUndefined()
    expect(w.classes()).toContain('bg-primary')
  })

  it.each(['default', 'secondary', 'outline', 'destructive', 'success', 'warning', 'info'] as const)('glass replaces the opaque surface of the %s variant', (variant) => {
    const w = mount(Badge, { props: { variant, glass: true } })
    expect(w.attributes('data-glass')).toBe('')
    expect(w.attributes('glass')).toBeUndefined()
    for (const cls of ['bg-(color:--elf-glass-bg)', 'shadow-(--elf-glass-highlight)', 'backdrop-blur-(--elf-glass-blur)'])
      expect(w.classes(), cls).toContain(cls)
    expect(w.classes()).toContain('text-foreground')
    expect(w.classes().filter(c => /^bg-(?!\()/.test(c))).toEqual([])
  })
})
