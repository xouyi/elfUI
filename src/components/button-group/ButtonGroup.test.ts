import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '.'

describe('ButtonGroup', () => {
  it('is a named group, horizontal by default', () => {
    const w = mount(ButtonGroup, { attrs: { 'aria-label': 'Zoom' } })
    expect(w.attributes('role')).toBe('group')
    expect(w.attributes('aria-label')).toBe('Zoom')
    expect(w.attributes('data-slot')).toBe('button-group')
    expect(w.attributes('data-orientation')).toBe('horizontal')
    expect(w.classes()).toContain('[&>*:not(:first-child)]:rounded-s-none')
  })

  it('stacks when vertical and merges a custom class last', () => {
    const w = mount(ButtonGroup, { props: { orientation: 'vertical', class: 'w-full' } })
    expect(w.classes()).toContain('flex-col')
    expect(w.classes()).toContain('w-full')
    expect(w.classes()).not.toContain('w-fit')
  })

  it('renders a vertical decorative separator', () => {
    const w = mount(ButtonGroupSeparator)
    expect(w.attributes('data-slot')).toBe('button-group-separator')
    expect(w.attributes('data-orientation')).toBe('vertical')
    expect(w.attributes('role')).toBe('none')
  })

  it('renders text, or the child element with asChild', () => {
    expect(mount(ButtonGroupText, { slots: { default: 'kg' } }).attributes('data-slot')).toBe('button-group-text')
    const w = mount(ButtonGroupText, { props: { asChild: true }, slots: { default: '<label for="x">kg</label>' } })
    expect(w.element.tagName).toBe('LABEL')
  })
})
