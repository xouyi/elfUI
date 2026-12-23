import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemMedia, ItemSeparator, ItemTitle } from '.'

const components = { Item, ItemContent, ItemGroup, ItemSeparator, ItemTitle }

describe('Item', () => {
  it('renders a div with default variant and size', () => {
    const w = mount(Item)
    expect(w.element.tagName).toBe('DIV')
    expect(w.attributes('data-slot')).toBe('item')
    expect(w.attributes('data-variant')).toBe('default')
    expect(w.attributes('data-size')).toBe('default')
    expect(w.attributes('role')).toBeUndefined()
  })

  it.each([['outline', 'border-border'], ['muted', 'bg-muted/50']] as const)('applies the %s variant', (variant, cls) => {
    expect(mount(Item, { props: { variant } }).classes()).toContain(cls)
  })

  it('merges a class last, passes attributes and renders the child with asChild', () => {
    const w = mount(Item, { props: { asChild: true, size: 'sm', class: 'px-2' }, attrs: { 'data-x': '1' }, slots: { default: '<a href="/x">Loan</a>' } })
    expect(w.element.tagName).toBe('A')
    expect(w.classes()).toContain('px-2')
    expect(w.classes()).not.toContain('px-4')
    expect(w.attributes('data-x')).toBe('1')
  })

  it('has list semantics in a group and keeps the link role', () => {
    const w = mount({ components, template: '<ItemGroup aria-label="Loans"><Item as="a" href="/a"><ItemContent><ItemTitle>A</ItemTitle><Item>nested</Item></ItemContent></Item><ItemSeparator /></ItemGroup>' })
    expect(w.attributes('role')).toBe('list')
    expect(w.findAll('[role="listitem"]')).toHaveLength(1)
    expect(w.get('[role="listitem"] > a').attributes('role')).toBeUndefined()
    expect(w.get('[data-slot="item-separator"]').attributes('role')).toBe('none')
  })

  it('renders every part with its data-slot', () => {
    const parts = [[ItemActions, 'actions'], [ItemContent, 'content'], [ItemDescription, 'description'], [ItemFooter, 'footer'], [ItemHeader, 'header'], [ItemMedia, 'media'], [ItemTitle, 'title']] as const
    for (const [part, slot] of parts)
      expect(mount(part).attributes('data-slot')).toBe(`item-${slot}`)
    expect(mount(ItemMedia, { props: { variant: 'icon' } }).classes()).toContain('size-8')
  })
})
