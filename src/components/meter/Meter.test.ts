import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Meter, resolveMeter } from '.'

describe('Meter', () => {
  it('renders role=meter with the APG attributes and a name', () => {
    const w = mount(Meter, { props: { label: 'Battery voltage', value: 12.4, min: 10, max: 15 } })
    const meter = w.get('[role="meter"]')
    expect(meter.attributes('aria-valuenow')).toBe('12.4')
    expect(meter.attributes('aria-valuemin')).toBe('10')
    expect(meter.attributes('aria-valuemax')).toBe('15')
    expect(meter.attributes('aria-valuetext')).toBe('12.4 of 15')
    expect(meter.attributes('aria-label')).toBe('Battery voltage')
    expect(w.get('[data-slot="meter-indicator"]').attributes('style')).toContain('width: 48%')
  })

  it('defaults to a 0 to 100 scale, clamps the value and makes no judgement without zones', () => {
    const w = mount(Meter, { props: { label: 'L', value: 140 } })
    const meter = w.get('[role="meter"]')
    expect(meter.attributes('aria-valuenow')).toBe('100')
    expect(meter.attributes('aria-valuemax')).toBe('100')
    expect(w.attributes('data-zone')).toBeUndefined()
    expect(w.get('[data-slot="meter-indicator"]').classes()).toContain('bg-primary')
    expect(meter.attributes('aria-valuetext')).toBe('100 of 100')
  })

  it.each([
    [40, 'good', 'bg-success', 'Good'],
    [78, 'caution', 'bg-warning', 'Caution'],
    [96, 'critical', 'bg-destructive', 'Critical'],
  ] as const)('value %i is %s: the fill token changes and the zone is in the text', (value, zone, cls, word) => {
    const w = mount(Meter, { props: { label: 'Storage', value, low: 70, high: 90, optimum: 0 } })
    expect(w.attributes('data-zone')).toBe(zone)
    expect(w.get('[data-slot="meter-indicator"]').classes()).toContain(cls)
    expect(w.get('[role="meter"]').attributes('aria-valuetext')).toBe(`${value} of 100, ${word}`)
  })

  it('treats a middle optimum as a target range', () => {
    const zone = (value: number) => resolveMeter({ value, min: 10, max: 15, low: 11.8, high: 13.2, optimum: 12.6 }).zone
    expect(zone(12.4)).toBe('good')
    expect(zone(11)).toBe('caution')
    expect(zone(14.5)).toBe('caution')
  })

  it('treats a high optimum as more is better', () => {
    const zone = (value: number) => resolveMeter({ value, low: 25, high: 90, optimum: 100 }).zone
    expect(zone(95)).toBe('good')
    expect(zone(50)).toBe('caution')
    expect(zone(10)).toBe('critical')
  })

  it('appends the zone to a custom valueText and shows it with showValue', () => {
    const w = mount(Meter, { props: { label: 'Battery voltage', value: 11, min: 10, max: 15, low: 12, high: 14, optimum: 14.5, valueText: '11 V of 15 V', showValue: true } })
    expect(w.get('[data-slot="meter-value"]').text()).toBe('11 V of 15 V, Critical')
    const track = w.get('[role="meter"]')
    expect(track.attributes('aria-valuetext')).toBe('11 V of 15 V, Critical')
    expect(track.attributes('aria-labelledby')).toBe(w.get('[data-slot="meter-label"]').attributes('id'))
    expect(track.attributes('aria-label')).toBeUndefined()
  })

  it('draws ticks only for thresholds inside the scale', () => {
    expect(mount(Meter, { props: { label: 'L', value: 5, low: 20, high: 80 } }).findAll('[data-slot="meter-tick"]')).toHaveLength(2)
    expect(mount(Meter, { props: { label: 'L', value: 5, optimum: 20 } }).findAll('[data-slot="meter-tick"]')).toHaveLength(0)
  })

  it('supports vertical orientation and sizes', () => {
    const w = mount(Meter, { props: { label: 'Fuel', value: 25, orientation: 'vertical', size: 'lg' } })
    expect(w.attributes('data-orientation')).toBe('vertical')
    expect(w.get('[data-slot="meter-indicator"]').attributes('style')).toContain('height: 25%')
    expect(w.get('[role="meter"]').attributes('data-size')).toBe('lg')
  })

  it('uses an external aria-labelledby and passes attributes to the meter', () => {
    const w = mount(Meter, { props: { value: 3 }, attrs: { 'aria-labelledby': 'x', 'id': 'm' } })
    const meter = w.get('[role="meter"]')
    expect(meter.attributes('aria-labelledby')).toBe('x')
    expect(meter.attributes('aria-label')).toBeUndefined()
    expect(meter.attributes('id')).toBe('m')
  })

  it('merges a custom class last', () => {
    expect(mount(Meter, { props: { label: 'L', value: 1, class: 'max-w-xs' } }).classes()).toContain('max-w-xs')
  })

  it('follows the locale for the reading and the zone', () => {
    const w = mount(defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(Meter, { label: 'Akü', value: 96, low: 70, high: 90, optimum: 0 })) }))
    expect(w.get('[role="meter"]').attributes('aria-valuetext')).toBe('100 üzerinden 96, Kritik')
  })

  it('survives a degenerate scale and a missing value', () => {
    const r = resolveMeter({ value: Number.NaN, min: 5, max: 5 })
    expect(r.max).toBe(105)
    expect(r.value).toBe(5)
    expect(r.percent).toBe(0)
  })
})
