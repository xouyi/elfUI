import type { DateValue } from '@internationalized/date'
import { CalendarDate } from '@internationalized/date'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { DatePicker, DateRangePicker, formatDate, formatDateRange } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

const dec = new CalendarDate(2026, 12, 10)

describe('formatDate', () => {
  it('formats with the given locale', () => {
    expect(formatDate(dec, 'en')).toBe('Dec 10, 2026')
    expect(formatDate(dec, 'tr')).toBe('10 Ara 2026')
  })

  it('formats a range and a half-open range', () => {
    const f = (d: DateValue) => formatDate(d, 'en')
    expect(formatDateRange({ start: dec, end: new CalendarDate(2026, 12, 12) }, f)).toBe('Dec 10, 2026 – Dec 12, 2026')
    expect(formatDateRange({ start: dec, end: undefined }, f)).toBe('Dec 10, 2026 –')
    expect(formatDateRange({ start: undefined, end: undefined }, f)).toBe('')
  })
})

describe('DatePicker', () => {
  it('shows the localized placeholder and a haspopup trigger', () => {
    wrapper = mount(DatePicker, { attachTo: document.body })
    const trigger = wrapper.get('[data-slot="date-picker-trigger"]')
    expect(trigger.text()).toBe('Pick a date')
    expect(trigger.attributes('aria-haspopup')).toBe('dialog')
    expect(trigger.attributes('data-empty')).toBeDefined()
  })

  it('uses Turkish texts inside the config provider', () => {
    wrapper = mount({ render: () => h(ConfigProvider, { locale: 'tr' }, () => h(DatePicker)) }, { attachTo: document.body })
    expect(wrapper.get('[data-slot="date-picker-trigger"]').text()).toBe('Tarih seçin')
  })

  it('formats the value in the active locale, with a format prop and with a placeholder prop', async () => {
    wrapper = mount(DatePicker, { props: { modelValue: dec }, attachTo: document.body })
    expect(wrapper.get('[data-slot="date-picker-trigger"]').text()).toBe('Dec 10, 2026')
    await wrapper.setProps({ format: (d: DateValue) => `day ${d.day}` })
    expect(wrapper.get('[data-slot="date-picker-trigger"]').text()).toBe('day 10')
    await wrapper.setProps({ modelValue: undefined, placeholder: 'Choose' })
    expect(wrapper.get('[data-slot="date-picker-trigger"]').text()).toBe('Choose')
  })

  it('forwards attributes to the trigger button', () => {
    wrapper = mount(DatePicker, { attrs: { id: 'x', 'aria-label': 'Deadline' }, attachTo: document.body })
    const trigger = wrapper.get('[data-slot="date-picker-trigger"]')
    expect(trigger.attributes('id')).toBe('x')
    expect(trigger.attributes('aria-label')).toBe('Deadline: Pick a date')
    expect(wrapper.attributes('id')).toBeUndefined()
  })

  it('opens a calendar in a portal, selects a date, emits and closes', async () => {
    wrapper = mount(DatePicker, { props: { modelValue: dec }, attachTo: document.body })
    await wrapper.get('button').trigger('click')
    await nextTick()
    const content = document.body.querySelector('[data-slot="popover-content"]')!
    expect(content).not.toBeNull()
    expect(content.querySelector('[data-slot="calendar-heading"]')!.textContent).toBe('December 2026')
    const fifteen = [...content.querySelectorAll<HTMLElement>('[data-slot="calendar-day"]')].find(d => d.textContent!.trim() === '15' && !d.hasAttribute('data-outside-view'))!
    fifteen.click()
    await nextTick()
    const emitted = wrapper.emitted('update:modelValue')!
    expect((emitted[0]![0] as CalendarDate).toString()).toBe('2026-12-15')
    expect(wrapper.emitted('update:open')!.at(-1)).toEqual([false])
  })

  it('clears the value with the clear button', async () => {
    wrapper = mount(DatePicker, { props: { modelValue: dec, clearable: true }, attachTo: document.body })
    const clear = wrapper.get('[data-slot="date-picker-clear"]')
    expect(clear.attributes('aria-label')).toBe('Clear')
    await clear.trigger('click')
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([undefined])
  })

  it('hides the clear button without a value and when disabled; disables the trigger', async () => {
    wrapper = mount(DatePicker, { props: { clearable: true }, attachTo: document.body })
    expect(wrapper.find('[data-slot="date-picker-clear"]').exists()).toBe(false)
    await wrapper.setProps({ modelValue: dec, disabled: true })
    expect(wrapper.find('[data-slot="date-picker-clear"]').exists()).toBe(false)
    expect(wrapper.get('[data-slot="date-picker-trigger"]').attributes('disabled')).toBeDefined()
  })

  it('renders glass on the trigger and on the content', async () => {
    wrapper = mount(DatePicker, { props: { glass: true }, attachTo: document.body })
    expect(wrapper.get('[data-slot="date-picker-trigger"]').attributes('data-glass')).toBe('')
    await wrapper.get('button').trigger('click')
    await nextTick()
    expect(document.body.querySelector('[data-slot="popover-content"]')!.hasAttribute('data-glass')).toBe(true)
  })
})

describe('DateRangePicker', () => {
  it('shows the range placeholder, then the formatted range', async () => {
    wrapper = mount(DateRangePicker, { attachTo: document.body })
    const trigger = () => wrapper!.get('[data-slot="date-range-picker-trigger"]')
    expect(trigger().text()).toBe('Pick a date range')
    await wrapper.setProps({ modelValue: { start: dec, end: new CalendarDate(2026, 12, 12) } })
    expect(trigger().text()).toBe('Dec 10, 2026 – Dec 12, 2026')
  })

  it('stays open after the first click and closes after the second', async () => {
    wrapper = mount(DateRangePicker, { attachTo: document.body })
    await wrapper.get('button').trigger('click')
    await nextTick()
    const pick = (n: string) => [...document.body.querySelectorAll<HTMLElement>('[data-slot="range-calendar-day"]')].find(d => d.textContent!.trim() === n && !d.hasAttribute('data-outside-view'))!
    pick('8').click()
    await nextTick()
    expect(wrapper.emitted('update:open')?.at(-1)).not.toEqual([false])
    pick('11').click()
    await nextTick()
    const last = wrapper.emitted('update:modelValue')!.at(-1)![0] as { start: CalendarDate, end: CalendarDate }
    expect(last.end.day - last.start.day).toBe(3)
    expect(wrapper.emitted('update:open')!.at(-1)).toEqual([false])
  })
})
