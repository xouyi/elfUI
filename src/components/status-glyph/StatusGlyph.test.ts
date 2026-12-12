import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { StatusGlyph } from '.'

describe('StatusGlyph', () => {
  it.each([
    ['ok', 'OK', 'text-success-text'],
    ['warning', 'Warning', 'text-warning-text'],
    ['error', 'Error', 'text-destructive-text'],
    ['info', 'Information', 'text-info-text'],
    ['pending', 'Pending', 'text-muted-foreground'],
    ['unknown', 'Unknown', 'text-muted-foreground'],
  ] as const)('%s shows its word, its own shape and a token colour', (status, word, cls) => {
    const w = mount(StatusGlyph, { props: { status } })
    expect(w.attributes('data-slot')).toBe('status-glyph')
    expect(w.attributes('data-status')).toBe(status)
    expect(w.get('[data-slot="status-glyph-label"]').text()).toBe(word)
    expect(w.get('svg').attributes('aria-hidden')).toBe('true')
    expect(w.classes().join(' ')).toContain(cls)
  })

  it('gives every status a different silhouette', () => {
    const shapes = (['ok', 'warning', 'error', 'info', 'pending', 'unknown'] as const).map((status) => {
      const svg = mount(StatusGlyph, { props: { status } }).get('svg')
      return svg.findAll('circle, path:not([data-mark]), rect').map(n => `${n.element.tagName}:${n.attributes('d') ?? n.attributes('r') ?? n.attributes('width')}`).join('|')
    })
    expect(new Set(shapes).size).toBe(6)
  })

  it('defaults to unknown and uses a custom label in place of the word', () => {
    expect(mount(StatusGlyph).attributes('data-status')).toBe('unknown')
    expect(mount(StatusGlyph, { props: { status: 'error', label: 'Sync failed' } }).text()).toBe('Sync failed')
  })

  it('hides the label visually but keeps it for screen readers', () => {
    const w = mount(StatusGlyph, { props: { status: 'error', label: 'Offline', hideLabel: true } })
    expect(w.find('[data-slot="status-glyph-label"]').exists()).toBe(false)
    expect(w.get('[data-slot="visually-hidden"]').text()).toBe('Offline')
  })

  it('is a polite status region only when live and animates only after a change', async () => {
    expect(mount(StatusGlyph).attributes('role')).toBeUndefined()
    const w = mount(StatusGlyph, { props: { status: 'pending', live: true } })
    expect(w.attributes('role')).toBe('status')
    expect(w.get('svg').classes().join(' ')).not.toContain('elf-status-change')
    await w.setProps({ status: 'ok' })
    await nextTick()
    expect(w.get('svg').classes().join(' ')).toContain('animate-[elf-status-change_var(--elf-duration-slow)_var(--elf-ease-out)_1]')
    expect(w.get('svg').classes()).toContain('motion-reduce:animate-none')
    expect(w.get('svg').classes().join(' ')).not.toContain('infinite')
    expect(w.text()).toBe('OK')
  })

  it('supports sizes, as and a custom class', () => {
    const w = mount(StatusGlyph, { props: { size: 'lg', as: 'div', class: 'font-bold' } })
    expect(w.element.tagName).toBe('DIV')
    expect(w.attributes('data-size')).toBe('lg')
    expect(w.classes()).toEqual(expect.arrayContaining(['text-base', 'font-bold']))
  })

  it('follows the locale', () => {
    const w = mount(defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(StatusGlyph, { status: 'warning' })) }))
    expect(w.text()).toBe('Uyarı')
  })
})
