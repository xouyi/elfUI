import { CalendarDate } from '@internationalized/date'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Calendar, RangeCalendar } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

const dec = new CalendarDate(2026, 12, 10)

function days(w: NonNullable<typeof wrapper>) {
  return w.findAll('[data-slot="calendar-day"]')
}

describe('Calendar', () => {
  it('renders a grid with the month heading and labelled navigation buttons', () => {
    wrapper = mount(Calendar, { props: { defaultValue: dec }, attachTo: document.body })
    expect(wrapper.attributes('data-slot')).toBe('calendar')
    expect(wrapper.find('table[data-slot="calendar-grid"]').exists()).toBe(true)
    expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('December 2026')
    expect(wrapper.get('[data-slot="calendar-prev"]').attributes('aria-label')).toBe('Previous month')
    expect(wrapper.get('[data-slot="calendar-next"]').attributes('aria-label')).toBe('Next month')
  })

  it('marks the selected day and emits update:modelValue on click', async () => {
    wrapper = mount(Calendar, { props: { defaultValue: dec }, attachTo: document.body })
    const selected = wrapper.findAll('[data-selected]')
    expect(selected).toHaveLength(1)
    expect(selected[0]!.text()).toBe('10')
    const twelve = days(wrapper).find(d => d.text() === '12' && !d.attributes('data-outside-view'))!
    await twelve.trigger('click')
    const emitted = wrapper.emitted('update:modelValue')!
    expect((emitted[0]![0] as CalendarDate).toString()).toBe('2026-12-12')
  })

  it('moves to the next month with the next button', async () => {
    wrapper = mount(Calendar, { props: { defaultValue: dec }, attachTo: document.body })
    await wrapper.get('[data-slot="calendar-next"]').trigger('click')
    await nextTick()
    expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('January 2027')
  })

  it('disables days outside minValue and maxValue and flags unavailable days', () => {
    wrapper = mount(Calendar, {
      props: { defaultValue: dec, minValue: new CalendarDate(2026, 12, 5), maxValue: new CalendarDate(2026, 12, 20), isDateUnavailable: (d: { day: number }) => d.day === 15 },
      attachTo: document.body,
    })
    const inMonth = days(wrapper).filter(d => !d.attributes('data-outside-view'))
    const byDay = (n: string) => inMonth.find(d => d.text() === n)!
    expect(byDay('4').attributes('data-disabled')).toBeDefined()
    expect(byDay('21').attributes('data-disabled')).toBeDefined()
    expect(byDay('10').attributes('data-disabled')).toBeUndefined()
    expect(byDay('15').attributes('data-unavailable')).toBeDefined()
  })

  it('renders several months', () => {
    wrapper = mount(Calendar, { props: { defaultValue: dec, numberOfMonths: 2 }, attachTo: document.body })
    expect(wrapper.findAll('[data-slot="calendar-grid"]')).toHaveLength(2)
  })

  it('uses the Turkish month name and button labels inside the config provider', () => {
    wrapper = mount({ render: () => h(ConfigProvider, { locale: 'tr' }, () => h(Calendar, { defaultValue: dec })) }, { attachTo: document.body })
    expect(wrapper.get('[data-slot="calendar-heading"]').text()).toBe('Aralık 2026')
    expect(wrapper.get('[data-slot="calendar-prev"]').attributes('aria-label')).toBe('Önceki ay')
    expect(wrapper.get('[data-slot="calendar-next"]').attributes('aria-label')).toBe('Sonraki ay')
  })

  it('lets label props override the locale', () => {
    wrapper = mount(Calendar, { props: { defaultValue: dec, previousLabel: 'Back', nextLabel: 'Forward' }, attachTo: document.body })
    expect(wrapper.get('[data-slot="calendar-prev"]').attributes('aria-label')).toBe('Back')
    expect(wrapper.get('[data-slot="calendar-next"]').attributes('aria-label')).toBe('Forward')
  })

  it('applies the glass surface and merges a custom class', () => {
    wrapper = mount(Calendar, { props: { defaultValue: dec, glass: true, class: 'w-96' }, attachTo: document.body })
    expect(wrapper.attributes('data-glass')).toBe('')
    expect(wrapper.classes().some(c => c.includes('--elf-glass-bg'))).toBe(true)
    expect(wrapper.classes()).toContain('w-96')
    expect(wrapper.classes()).not.toContain('w-fit')
  })
})

describe('RangeCalendar', () => {
  it('marks the start, the end and the days between', () => {
    wrapper = mount(RangeCalendar, {
      props: { defaultValue: { start: new CalendarDate(2026, 12, 7), end: new CalendarDate(2026, 12, 9) } },
      attachTo: document.body,
    })
    expect(wrapper.attributes('data-slot')).toBe('range-calendar')
    expect(wrapper.findAll('[data-selected]').map(d => d.text())).toEqual(['7', '8', '9'])
    expect(wrapper.get('[data-selection-start]').text()).toBe('7')
    expect(wrapper.get('[data-selection-end]').text()).toBe('9')
  })

  it('emits the start of a range on the first click', async () => {
    wrapper = mount(RangeCalendar, { props: { defaultPlaceholder: dec }, attachTo: document.body })
    const eight = wrapper.findAll('[data-slot="range-calendar-day"]').find(d => d.text() === '8' && !d.attributes('data-outside-view'))!
    ;(eight.element as HTMLElement).click()
    await nextTick()
    const last = wrapper.emitted('update:modelValue')!.at(-1)![0] as { start: CalendarDate, end?: CalendarDate }
    expect(last.start.toString()).toBe('2026-12-08')
    expect(last.end).toBeUndefined()
  })
})
