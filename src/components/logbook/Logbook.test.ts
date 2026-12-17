import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { Logbook } from '.'

const entries = [
  { id: 1, time: '2026-03-02T08:15:00', author: 'Morning shift', text: 'Replaced the band saw blade.', tags: ['saw', 'blade'] },
  { id: 2, time: '2026-03-02T13:40:00', author: 'Workshop lead', text: 'Cleaned the extractor filter.' },
  { id: 3, time: '2026-03-03T09:00:00', text: 'Oiled the lathe.' },
]
const articles = (w: ReturnType<typeof mount>) => w.findAll('article')

describe('Logbook', () => {
  it('renders a feed of articles with position and set size', () => {
    const w = mount(Logbook, { props: { entries } })
    const feed = w.get('[role="feed"]')
    expect(feed.attributes('aria-label')).toBe('Logbook')
    expect(articles(w).map(a => [a.attributes('aria-posinset'), a.attributes('aria-setsize')])).toEqual([['1', '3'], ['2', '3'], ['3', '3']])
    expect(articles(w).every(a => a.attributes('tabindex') === '0')).toBe(true)
  })

  it('shows author, time, tags and text, with a machine-readable time', () => {
    const w = mount(Logbook, { props: { entries, label: 'Workshop log' } })
    const first = articles(w)[0]!
    expect(first.get('[data-slot="logbook-author"]').text()).toBe('Morning shift')
    expect(first.get('time').attributes('datetime')).toBe(new Date('2026-03-02T08:15:00').toISOString())
    expect(first.text()).toContain('Replaced the band saw blade.')
    expect(first.findAll('li').map(li => li.text())).toEqual(['saw', 'blade'])
    expect(first.attributes('aria-label')).toContain('Morning shift')
    expect(w.get('[role="feed"]').attributes('aria-label')).toBe('Workshop log')
    expect(articles(w)[2]!.find('[data-slot="logbook-author"]').exists()).toBe(false)
  })

  it('keeps an unparseable time as text without a datetime', () => {
    const w = mount(Logbook, { props: { entries: [{ id: 1, time: 'last Tuesday', text: 'x' }] } })
    expect(w.get('time').text()).toBe('last Tuesday')
    expect(w.get('time').attributes('datetime')).toBeUndefined()
  })

  it('moves focus between entries with Page Down and Page Up', async () => {
    const w = mount(Logbook, { props: { entries }, attachTo: document.body })
    const list = articles(w)
    list[0]!.element.focus()
    await list[0]!.trigger('keydown', { key: 'PageDown' })
    expect(document.activeElement).toBe(list[1]!.element)
    await list[1]!.trigger('keydown', { key: 'PageUp' })
    expect(document.activeElement).toBe(list[0]!.element)
    await list[0]!.trigger('keydown', { key: 'PageUp' })
    expect(document.activeElement).toBe(list[0]!.element)
    w.unmount()
  })

  it('groups by day with headings and keeps the position in the whole feed', () => {
    const w = mount(Logbook, { props: { entries, groupBy: 'day' } })
    expect(w.findAll('[data-slot="logbook-group"]')).toHaveLength(2)
    expect(w.findAll('h3')[0]!.text()).toContain('2026')
    expect(articles(w)[2]!.attributes('aria-posinset')).toBe('3')
  })

  it('groups with a function that returns the label, in the order of the entries', () => {
    const w = mount(Logbook, { props: { entries, groupBy: e => (e.tags ? 'Tagged' : 'Untagged') } })
    expect(w.findAll('h3').map(h => h.text())).toEqual(['Tagged', 'Untagged'])
    const merged = mount(Logbook, { props: { entries, groupBy: () => 'All' } })
    expect(merged.findAll('h3')).toHaveLength(1)
  })

  it('has no headings without groupBy', () => {
    expect(mount(Logbook, { props: { entries } }).findAll('h3')).toHaveLength(0)
  })

  it('renders the entry slot inside each article', () => {
    const w = mount(Logbook, { props: { entries }, slots: { entry: `<template #entry="{ entry, index }"><b>{{ index }}:{{ entry.id }}</b></template>` } })
    expect(articles(w).map(a => a.text())).toEqual(['0:1', '1:2', '2:3'])
    expect(articles(w)[0]!.attributes('aria-posinset')).toBe('1')
  })

  it('shows the empty state instead of the feed, and the composer stays', () => {
    const w = mount(Logbook, { props: { entries: [] } })
    expect(w.find('[role="feed"]').exists()).toBe(false)
    expect(w.get('[data-slot="empty"]').text()).toContain('No entries yet')
    expect(w.find('textarea').exists()).toBe(true)
  })

  it('renders one entry', () => {
    const w = mount(Logbook, { props: { entries: [entries[0]!] } })
    expect(articles(w)[0]!.attributes('aria-setsize')).toBe('1')
  })

  it('omits the composer when readonly', () => {
    const w = mount(Logbook, { props: { entries, readonly: true } })
    expect(w.find('textarea').exists()).toBe(false)
    expect(w.find('button').exists()).toBe(false)
    expect(mount(Logbook, { props: { entries: [], readonly: true } }).get('[data-slot="empty"]').text()).toContain('Entries will appear here.')
  })

  it('binds the draft and submits the trimmed text with the button', async () => {
    const w = mount(Logbook, { props: { entries, draft: '' } })
    const button = w.get('button[type="submit"]')
    expect(button.attributes('disabled')).toBeDefined()
    await w.get('textarea').setValue('  Checked the guards.  ')
    expect(w.emitted('update:draft')!.at(-1)).toEqual(['  Checked the guards.  '])
    await w.setProps({ draft: '  Checked the guards.  ' })
    expect(button.attributes('disabled')).toBeUndefined()
    await w.get('form').trigger('submit')
    expect(w.emitted('submit')).toEqual([['Checked the guards.']])
  })

  it('submits with Ctrl+Enter and Cmd+Enter but not with plain Enter or an empty draft', async () => {
    const w = mount(Logbook, { props: { entries, draft: 'Done' } })
    const area = w.get('textarea')
    await area.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('submit')).toBeUndefined()
    await area.trigger('keydown', { key: 'Enter', ctrlKey: true })
    await area.trigger('keydown', { key: 'Enter', metaKey: true })
    expect(w.emitted('submit')).toEqual([['Done'], ['Done']])
    await w.setProps({ draft: '   ' })
    await nextTick()
    await area.trigger('keydown', { key: 'Enter', ctrlKey: true })
    expect(w.emitted('submit')).toHaveLength(2)
  })

  it('names the composer', () => {
    expect(mount(Logbook, { props: { entries } }).get('textarea').attributes('aria-label')).toBe('New entry')
  })
})
