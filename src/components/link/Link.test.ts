import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Link } from '.'

describe('Link', () => {
  it('renders an always-underlined anchor with the inline variant', () => {
    const w = mount(Link, { attrs: { href: '/matches/q12' }, slots: { default: 'Match Q12' } })
    expect(w.element.tagName).toBe('A')
    expect(w.attributes('href')).toBe('/matches/q12')
    expect(w.attributes('data-slot')).toBe('link')
    expect(w.attributes('data-variant')).toBe('inline')
    expect(w.classes()).toEqual(expect.arrayContaining(['underline', 'text-primary', 'hover:decoration-2', 'focus-visible:outline-ring']))
    expect(w.attributes('rel')).toBeUndefined()
    expect(w.find('svg').exists()).toBe(false)
  })

  it('keeps muted links underlined and gives standalone links a trailing arrow', () => {
    expect(mount(Link, { props: { variant: 'muted' } }).classes()).toEqual(expect.arrayContaining(['underline', 'text-muted-foreground']))
    const w = mount(Link, { props: { variant: 'standalone', arrow: true }, slots: { default: 'View all' } })
    expect(w.classes()).toContain('inline-flex')
    expect(w.get('svg').attributes('aria-hidden')).toBe('true')
  })

  it('marks external links: rel, icon and a visually hidden note, also from target="_blank"', () => {
    const w = mount(Link, { props: { external: true }, attrs: { href: 'https://example.com' }, slots: { default: 'Docs' } })
    expect(w.attributes('target')).toBe('_blank')
    expect(w.attributes('rel')).toBe('noopener noreferrer')
    expect(w.attributes('data-external')).toBe('')
    expect(w.get('.sr-only').text()).toBe('(opens in a new tab)')
    const auto = mount(Link, { attrs: { href: 'https://example.com', target: '_blank' } })
    expect(auto.attributes('rel')).toBe('noopener noreferrer')
    const optOut = mount(Link, { props: { external: false }, attrs: { href: 'https://example.com', target: '_blank' } })
    expect(optOut.find('.sr-only').exists()).toBe(false)
  })

  it('reads the external note from the locale and lets the prop win', () => {
    const Harness = defineComponent(() => () => h(ConfigProvider, { locale: 'tr' }, () => h(Link, { external: true, href: 'https://example.com' }, () => 'Belgeler')))
    expect(mount(Harness).get('.sr-only').text()).toBe('(yeni sekmede açılır)')
    expect(mount(Link, { props: { external: true, externalLabel: '(new window)' } }).get('.sr-only').text()).toBe('(new window)')
  })

  it('renders the child with asChild and merges classes last', () => {
    const w = mount(Link, { props: { asChild: true, class: 'no-underline' }, slots: { default: '<a href="/x">Go</a>' } })
    expect(w.element.tagName).toBe('A')
    expect(w.classes()).toContain('no-underline')
    expect(w.classes()).not.toContain('underline')
  })
})
