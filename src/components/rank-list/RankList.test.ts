import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { ConfigProvider } from '../config-provider'
import { RankList } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

// A stateful host so v-model round-trips like in an app.
function host(initial: unknown[], props: Record<string, unknown> = {}, slots: Record<string, (p: { item: { title: string }, position: number }) => string> = {}) {
  const items = ref(initial)
  wrapper = mount(defineComponent({
    setup: () => () => h(RankList, { 'modelValue': items.value, 'onUpdate:modelValue': (v: unknown[]) => (items.value = v), 'label': 'Priority', ...props }, slots),
  }), { attachTo: document.body })
  return { items, w: wrapper }
}
const rows = (w: { findAll: (s: string) => { text: () => string }[] }) => w.findAll('[data-slot="rank-list-item"]').map(r => r.text().replace(/^\d+\s*/, ''))
const status = (w: { get: (s: string) => { text: () => string } }) => w.get('[data-slot="rank-list-status"]').text()
const press = (w: ReturnType<typeof mount>, index: number, key: string, altKey = true) =>
  w.findAll('[data-slot="rank-list-item"]')[index]!.trigger('keydown', { key, altKey })
const button = (w: ReturnType<typeof mount>, label: string) => w.findAll('button').find(b => b.attributes('aria-label') === label)!

describe('RankList', () => {
  it('renders a named listbox of options with the rank and a roving tab stop', () => {
    const { w } = host(['Paint', 'Sand', 'Varnish'])
    const list = w.get('[role="listbox"]')
    expect(list.attributes('aria-label')).toBe('Priority')
    expect(list.attributes('aria-describedby')).toBe(w.get('p.sr-only').attributes('id'))
    const options = w.findAll('[role="option"]')
    expect(options).toHaveLength(3)
    expect(options.map(o => o.attributes('tabindex'))).toEqual(['0', '-1', '-1'])
    expect(rows(w)).toEqual(['Paint', 'Sand', 'Varnish'])
    expect(w.get('[role="status"]').attributes('aria-live')).toBe('polite')
  })

  it('moves the item with Alt+ArrowDown and announces the position', async () => {
    const { items, w } = host(['Paint', 'Sand', 'Varnish'])
    await press(w, 0, 'ArrowDown')
    expect(items.value).toEqual(['Sand', 'Paint', 'Varnish'])
    expect(status(w)).toBe('Paint moved to position 2 of 3')
    await nextTick()
    expect(document.activeElement).toBe(w.findAll('[role="option"]')[1]!.element)
  })

  it('moves to the top and bottom with Alt+Home and Alt+End', async () => {
    const { items, w } = host(['a', 'b', 'c', 'd'])
    await press(w, 2, 'Home')
    expect(items.value).toEqual(['c', 'a', 'b', 'd'])
    expect(status(w)).toBe('c moved to position 1 of 4')
    await press(w, 0, 'End')
    expect(items.value).toEqual(['a', 'b', 'd', 'c'])
    expect(status(w)).toBe('c moved to position 4 of 4')
  })

  it('stops at the ends without announcing', async () => {
    const { items, w } = host(['a', 'b'])
    await press(w, 0, 'ArrowUp')
    await press(w, 1, 'ArrowDown')
    expect(items.value).toEqual(['a', 'b'])
    expect(status(w)).toBe('')
  })

  it('moves focus with plain arrows, Home and End and leaves the order alone', async () => {
    const { items, w } = host(['a', 'b', 'c'])
    await press(w, 0, 'ArrowDown', false)
    expect(document.activeElement).toBe(w.findAll('[role="option"]')[1]!.element)
    await press(w, 1, 'End', false)
    expect(document.activeElement).toBe(w.findAll('[role="option"]')[2]!.element)
    expect(items.value).toEqual(['a', 'b', 'c'])
  })

  it('selects the focused item and enables the buttons that make sense for it', async () => {
    const { w } = host(['a', 'b', 'c'])
    expect(button(w, 'Move up').attributes('disabled')).toBeDefined()
    await w.findAll('[role="option"]')[0]!.trigger('focus')
    expect(w.findAll('[role="option"]')[0]!.attributes('aria-selected')).toBe('true')
    expect(button(w, 'Move up').attributes('disabled')).toBeDefined()
    expect(button(w, 'Move to top').attributes('disabled')).toBeDefined()
    expect(button(w, 'Move down').attributes('disabled')).toBeUndefined()
  })

  it('moves the selected item with the buttons and keeps it selected', async () => {
    const { items, w } = host(['a', 'b', 'c'])
    await w.findAll('[role="option"]')[1]!.trigger('focus')
    await button(w, 'Move to bottom').trigger('click')
    expect(items.value).toEqual(['a', 'c', 'b'])
    expect(status(w)).toBe('b moved to position 3 of 3')
    expect(w.findAll('[role="option"]')[2]!.attributes('aria-selected')).toBe('true')
    await button(w, 'Move to top').trigger('click')
    expect(items.value).toEqual(['b', 'a', 'c'])
    await button(w, 'Move down').trigger('click')
    expect(items.value).toEqual(['a', 'b', 'c'])
    await button(w, 'Move up').trigger('click')
    expect(items.value).toEqual(['b', 'a', 'c'])
  })

  it('does nothing when disabled', async () => {
    const { items, w } = host(['a', 'b'], { disabled: true })
    await w.findAll('[role="option"]')[0]!.trigger('focus')
    await press(w, 0, 'ArrowDown')
    expect(items.value).toEqual(['a', 'b'])
    expect(w.findAll('button').every(b => b.attributes('disabled') !== undefined)).toBe(true)
    expect(w.get('[role="listbox"]').attributes('aria-disabled')).toBe('true')
    expect(w.attributes('data-disabled')).toBeDefined()
  })

  it('renders an empty list as text, with no listbox and no buttons', () => {
    const { w } = host([])
    expect(w.find('[role="listbox"]').exists()).toBe(false)
    expect(w.find('button').exists()).toBe(false)
    expect(w.get('[data-slot="rank-list-empty"]').text()).toBe('Nothing to rank yet.')
  })

  it('handles one item: nothing can move', async () => {
    const { w } = host(['only'])
    await w.get('[role="option"]').trigger('focus')
    expect(w.findAll('button').every(b => b.attributes('disabled') !== undefined)).toBe(true)
  })

  it('uses itemKey for object items and the item slot', async () => {
    const { items, w } = host([{ id: 1, title: 'Amélie' }, { id: 2, title: 'WALL-E' }], { itemKey: 'id' }, { item: ({ item, position }) => `${position}: ${item.title}` })
    expect(w.findAll('[data-slot="rank-list-item-label"]').map(l => l.text())).toEqual(['1: Amélie', '2: WALL-E'])
    await w.findAll('[role="option"]')[0]!.trigger('keydown', { key: 'ArrowDown', altKey: true })
    expect((items.value as { id: number }[]).map(f => f.id)).toEqual([2, 1])
    expect(w.get('[data-slot="rank-list-status"]').text()).toBe('1: Amélie moved to position 2 of 2')
  })

  it('accepts a function as itemKey', () => {
    const { w } = host([{ n: 'x' }, { n: 'y' }], { itemKey: (i: { n: string }) => i.n })
    expect(w.findAll('[role="option"]')).toHaveLength(2)
  })

  it('reorders by pointer drag and emits once on release', async () => {
    const { items, w } = host(['a', 'b', 'c'])
    const list = w.get('[role="listbox"]').element as HTMLElement
    list.setPointerCapture = () => {}
    const els = w.findAll('[role="option"]').map(o => o.element as HTMLElement)
    els.forEach((el, i) => (el.getBoundingClientRect = () => ({ top: i * 40, height: 40, bottom: i * 40 + 40 } as DOMRect)))
    await w.findAll('[data-slot="rank-list-handle"]')[0]!.trigger('pointerdown', { button: 0, pointerId: 1 })
    await w.get('[role="listbox"]').trigger('pointermove', { clientY: 110 })
    expect(items.value).toEqual(['a', 'b', 'c'])
    expect(rows(w)).toEqual(['b', 'c', 'a'])
    await w.get('[role="listbox"]').trigger('pointerup', { pointerId: 1 })
    expect(items.value).toEqual(['b', 'c', 'a'])
    expect(status(w)).toBe('a moved to position 3 of 3')
  })

  it('discards a drag on pointercancel', async () => {
    const { items, w } = host(['a', 'b'])
    const list = w.get('[role="listbox"]').element as HTMLElement
    list.setPointerCapture = () => {}
    await w.findAll('[data-slot="rank-list-handle"]')[0]!.trigger('pointerdown', { button: 0, pointerId: 1 })
    await w.get('[role="listbox"]').trigger('pointercancel', { pointerId: 1 })
    expect(items.value).toEqual(['a', 'b'])
    expect(status(w)).toBe('')
  })

  it('announces in the active locale', async () => {
    const items = ref(['Boya', 'Zımpara'])
    wrapper = mount(defineComponent({
      setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(RankList, { 'modelValue': items.value, 'onUpdate:modelValue': (v: unknown[]) => (items.value = v as string[]), 'label': 'Öncelik' })),
    }), { attachTo: document.body })
    await wrapper.findAll('[role="option"]')[0]!.trigger('keydown', { key: 'ArrowDown', altKey: true })
    expect(wrapper.get('[data-slot="rank-list-status"]').text()).toBe('Boya, 2 öğe içinde 2. sıraya taşındı')
    expect(wrapper.findAll('button')[0]!.attributes('aria-label')).toBe('En üste taşı')
  })

  it('merges a custom class last', () => {
    const { w } = host(['a'], { class: 'max-w-xs' })
    expect(w.classes()).toContain('max-w-xs')
  })
})
