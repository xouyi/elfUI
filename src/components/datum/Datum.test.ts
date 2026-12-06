import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Datum, datumMoment, formatDatumAge, isDatumStale } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

const base = {
  value: 12.4,
  unit: 'V',
  label: 'Battery voltage',
  source: 'Pit battery sensor',
  asOf: '2026-03-14T14:05:00+03:00',
  now: '2026-03-14T14:20:00+03:00',
  timeZone: 'Europe/Istanbul',
}

function show(props: Record<string, unknown> = {}, locale?: string, slots?: Record<string, () => unknown>) {
  const Root = defineComponent({
    setup: () => () => locale
      ? h(ConfigProvider, { locale }, () => h(Datum, { ...base, ...props }, slots))
      : h(Datum, { ...base, ...props }, slots),
  })
  wrapper = mount(Root, { attachTo: document.body })
  return wrapper
}

async function open(w: ReturnType<typeof mount>) {
  await w.get('[data-slot="datum-trigger"]').trigger('click')
  await nextTick()
  return document.body.querySelector('[data-slot="datum-content"]')!
}

describe('Datum', () => {
  it('shows the value and unit as plain text next to a source button named after the label', () => {
    const w = show()
    expect(w.get('[data-slot="datum-value"]').text()).toBe('12.4')
    expect(w.get('[data-slot="datum-unit"]').text()).toBe('V')
    const trigger = w.get('[data-slot="datum-trigger"]')
    expect(trigger.element.tagName).toBe('BUTTON')
    expect(trigger.text()).toBe('Source for Battery voltage')
    expect(trigger.attributes('aria-haspopup')).toBe('dialog')
  })

  it('names the button after the value when there is no label', () => {
    const w = show({ label: undefined })
    expect(w.get('[data-slot="datum-trigger"]').text()).toBe('Source for 12.4 V')
  })

  it('formats numbers with the locale and keeps strings as given', () => {
    expect(show({ value: 12.4 }, 'tr').get('[data-slot="datum-value"]').text()).toBe('12,4')
    wrapper!.unmount()
    expect(show({ value: '12.40' }, 'tr').get('[data-slot="datum-value"]').text()).toBe('12.40')
  })

  it('opens a popover with source, measurement time and method', async () => {
    const w = show({ method: 'Median of 5 readings' })
    const content = await open(w)
    expect(content.getAttribute('role')).toBe('dialog')
    expect(content.getAttribute('aria-label')).toBe('Source for Battery voltage')
    expect(content.querySelector('[data-slot="datum-source"]')!.textContent).toBe('Pit battery sensor')
    const time = content.querySelector('time')!
    expect(time.getAttribute('datetime')).toBe('2026-03-14T11:05:00.000Z')
    expect(time.textContent).toContain('2:05')
    expect(content.querySelector('[data-slot="datum-measured"]')!.textContent).toContain('15 minutes ago')
    expect(content.querySelector('[data-slot="datum-method"]')!.textContent).toBe('Median of 5 readings')
  })

  it('says "Not stated" for a missing source or time and hides an empty method', async () => {
    const w = show({ source: undefined, asOf: undefined })
    const content = await open(w)
    expect(content.querySelector('[data-slot="datum-source"]')!.textContent).toBe('Not stated')
    expect(content.querySelector('[data-slot="datum-measured"]')!.textContent).toContain('Not stated')
    expect(content.querySelector('[data-slot="datum-method"]')).toBeNull()
  })

  it('marks an old value as stale with text, and not a fresh one', async () => {
    const hour = 3600 * 1000
    const fresh = show({ staleAfter: hour })
    expect(fresh.find('[data-slot="datum-stale"]').exists()).toBe(false)
    expect(fresh.get('[data-slot="datum"]').attributes('data-stale')).toBeUndefined()
    fresh.unmount()
    const old = show({ asOf: '2026-03-14T08:00:00+03:00', staleAfter: hour })
    expect(old.get('[data-slot="datum-stale"]').text()).toBe('Stale')
    expect(old.get('[data-slot="datum"]').attributes('data-stale')).toBe('')
    const content = await open(old)
    expect(content.querySelector('[data-slot="datum-measured"]')!.textContent).toContain('Stale')
  })

  it('follows the locale for texts and dates', async () => {
    const w = show({ method: 'x' }, 'tr')
    expect(w.get('[data-slot="datum-trigger"]').text()).toBe('Battery voltage kaynağı')
    const content = await open(w)
    expect(content.textContent).toContain('Kaynak')
    expect(content.textContent).toContain('Ölçüm zamanı')
    expect(content.textContent).toContain('Mar')
    expect(content.querySelector('[data-slot="datum-measured"]')!.textContent).toContain('15 dakika önce')
  })

  it('renders the detail slot in the popover', async () => {
    const w = show({}, undefined, { detail: () => h('p', 'Checked by Ada') })
    const content = await open(w)
    expect(content.querySelector('[data-slot="datum-detail"]')!.textContent).toBe('Checked by Ada')
  })

  it('merges a custom class and survives an invalid time zone', () => {
    const w = show({ class: 'text-lg', timeZone: 'Nowhere/Land' })
    expect(w.get('[data-slot="datum"]').classes()).toContain('text-lg')
  })
})

describe('datum helpers', () => {
  it('converts moments and ignores invalid ones', () => {
    expect(datumMoment(new Date(5))).toBe(5)
    expect(datumMoment(7)).toBe(7)
    expect(datumMoment('2026-03-14T00:00:00Z')).toBe(Date.UTC(2026, 2, 14))
    expect(datumMoment('nope')).toBeUndefined()
    expect(datumMoment(undefined)).toBeUndefined()
  })

  it('decides staleness only when everything is known', () => {
    expect(isDatumStale(0, 10, 5)).toBe(true)
    expect(isDatumStale(0, 5, 5)).toBe(false)
    expect(isDatumStale(undefined, 10, 5)).toBe(false)
    expect(isDatumStale(0, 10, undefined)).toBe(false)
  })

  it('formats ages in the largest fitting unit', () => {
    const now = Date.UTC(2026, 2, 14, 12)
    expect(formatDatumAge(now - 30_000, now, 'en')).toBe('30 seconds ago')
    expect(formatDatumAge(now - 3 * 3600_000, now, 'en')).toBe('3 hours ago')
    expect(formatDatumAge(now - 86400_000, now, 'en')).toBe('yesterday')
  })
})
