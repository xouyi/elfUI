import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { SplitterGroup, SplitterHandle, SplitterPanel } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

function build(group: Record<string, unknown> = {}, handle: Record<string, unknown> = {}, locale?: string) {
  const tree = () => h(SplitterGroup, { direction: 'horizontal', ...group }, () => [
    h(SplitterPanel, { defaultSize: 50 }, () => 'One'),
    h(SplitterHandle, handle),
    h(SplitterPanel, { defaultSize: 50 }, () => 'Two'),
  ])
  wrapper = mount({ render: () => (locale ? h(ConfigProvider, { locale }, tree) : tree()) }, { attachTo: document.body })
  return wrapper
}

describe('Splitter', () => {
  it('renders a group, two panels and a named, focusable separator', async () => {
    build()
    await nextTick()
    const group = document.querySelector('[data-slot="splitter-group"]')!
    expect(group.getAttribute('data-orientation')).toBe('horizontal')
    expect(document.querySelectorAll('[data-slot="splitter-panel"]')).toHaveLength(2)
    const handle = document.querySelector('[data-slot="splitter-handle"]')!
    expect(handle.getAttribute('role')).toBe('separator')
    expect(handle.getAttribute('tabindex')).toBe('0')
    expect(handle.getAttribute('aria-label')).toBe('Resize')
    expect(handle.getAttribute('data-orientation')).toBe('horizontal')
  })

  it('takes the handle name from the locale and lets label win', async () => {
    build({}, {}, 'tr')
    await nextTick()
    expect(document.querySelector('[data-slot="splitter-handle"]')!.getAttribute('aria-label')).toBe('Yeniden boyutlandır')
    wrapper!.unmount()
    build({}, { label: 'Resize sidebar' })
    await nextTick()
    expect(document.querySelector('[data-slot="splitter-handle"]')!.getAttribute('aria-label')).toBe('Resize sidebar')
  })

  it('shows the grip only with withHandle', async () => {
    build()
    await nextTick()
    expect(document.querySelector('[data-slot="splitter-grip"]')).toBeNull()
    wrapper!.unmount()
    build({}, { withHandle: true })
    await nextTick()
    expect(document.querySelector('[data-slot="splitter-grip"]')!.getAttribute('aria-hidden')).toBe('true')
  })

  it('supports the vertical direction', async () => {
    build({ direction: 'vertical' })
    await nextTick()
    expect(document.querySelector('[data-slot="splitter-handle"]')!.getAttribute('data-orientation')).toBe('vertical')
  })

  it('adds glass classes and data-glass and merges classes', async () => {
    build({ glass: true, class: 'h-40' })
    await nextTick()
    const group = document.querySelector('[data-slot="splitter-group"]')!
    expect(group.hasAttribute('data-glass')).toBe(true)
    expect(group.className).toContain('h-40')
    expect(group.className).toContain('backdrop-blur')
  })
})
