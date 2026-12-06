import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Timeline, TimelineConnector, TimelineContent, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

function build(props: Record<string, unknown> = {}, content: Record<string, unknown> = {}, marker: Record<string, unknown> = {}) {
  return mount({
    render: () => h(Timeline, props, () => [
      h(TimelineItem, null, () => [
        h(TimelineMarker, marker),
        h(TimelineConnector),
        h(TimelineContent, content, () => [h(TimelineTitle, null, () => 'Kickoff'), h(TimelineTime, { datetime: '2026-01-10' })]),
      ]),
      h(TimelineItem, null, () => [h(TimelineMarker), h(TimelineConnector), h(TimelineContent, null, () => 'Second')]),
    ]),
  })
}

describe('Timeline', () => {
  it('renders an ordered list with items and the default orientation', () => {
    wrapper = build()
    const root = wrapper.find('[data-slot="timeline"]')
    expect(root.element.tagName).toBe('OL')
    expect(root.attributes('data-orientation')).toBe('vertical')
    expect(root.attributes('data-align')).toBe('left')
    expect(wrapper.findAll('li[data-slot="timeline-item"]')).toHaveLength(2)
    expect(wrapper.find('[data-slot="timeline-marker"]').attributes('aria-hidden')).toBe('true')
    expect(wrapper.find('[data-slot="timeline-connector"]').attributes('aria-hidden')).toBe('true')
  })

  it('reflects orientation and align, and ignores align when horizontal', () => {
    wrapper = build({ orientation: 'horizontal', align: 'alternate' })
    const root = wrapper.find('[data-slot="timeline"]')
    expect(root.attributes('data-orientation')).toBe('horizontal')
    expect(root.attributes('data-align')).toBe('left')
    wrapper.unmount()
    wrapper = build({ align: 'alternate' })
    expect(wrapper.find('[data-slot="timeline"]').attributes('data-align')).toBe('alternate')
  })

  it('applies the marker variant and renders a dot or the slot', () => {
    wrapper = build({}, {}, { variant: 'success' })
    const marker = wrapper.find('[data-slot="timeline-marker"]')
    expect(marker.attributes('data-variant')).toBe('success')
    expect(marker.classes()).toContain('border-success-text')
    expect(marker.find('span').exists()).toBe(true)
  })

  it('renders time as a time element with a datetime and a localized text', () => {
    wrapper = build()
    const time = wrapper.find('time')
    expect(time.attributes('datetime')).toBe('2026-01-10')
    expect(time.text()).toBe('Jan 10, 2026')
  })

  it('writes a Date as an ISO datetime and localizes the text', () => {
    wrapper = mount({
      render: () => h(ConfigProvider, { locale: 'tr' }, () => h(TimelineTime, { datetime: new Date('2026-03-20T00:00:00Z') })),
    })
    const time = wrapper.find('time')
    expect(time.attributes('datetime')).toBe('2026-03-20T00:00:00.000Z')
    expect(time.text()).toBe('20 Mar 2026')
  })

  it('draws content as a card, and glass implies a card with data-glass', () => {
    wrapper = build({}, { card: true })
    expect(wrapper.find('[data-slot="timeline-content"]').classes()).toContain('border')
    wrapper.unmount()
    wrapper = build({}, { glass: true })
    const content = wrapper.find('[data-slot="timeline-content"]')
    expect(content.attributes('data-glass')).toBeDefined()
    expect(content.classes().join(' ')).toContain('backdrop-blur')
  })

  it('merges a custom class last', () => {
    wrapper = build({ class: 'max-w-xs' })
    expect(wrapper.find('[data-slot="timeline"]').classes()).toContain('max-w-xs')
  })
})
