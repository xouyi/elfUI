import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { computeGeometry, extremes, markIndices } from './sparkline'
import { Sparkline } from '.'

const graphic = (w: ReturnType<typeof mount>) => w.get('[data-slot="sparkline-graphic"]')

describe('Sparkline', () => {
  it('draws a polyline and describes the trend', () => {
    const w = mount(Sparkline, { props: { data: [12, 15, 9, 30] } })
    expect(w.attributes('data-variant')).toBe('line')
    expect(graphic(w).attributes('role')).toBe('img')
    expect(graphic(w).attributes('aria-label')).toBe('rising from 12 to 30 over 4 points; low 9, high 30')
    const line = w.get('polyline')
    expect(line.attributes('vector-effect')).toBe('non-scaling-stroke')
    expect(line.attributes('stroke')).toBe('currentColor')
  })

  it('says falling and flat', () => {
    expect(graphic(mount(Sparkline, { props: { data: [30, 20] } })).attributes('aria-label')).toContain('falling from 30 to 20 over 2 points')
    expect(graphic(mount(Sparkline, { props: { data: [5, 9, 5] } })).attributes('aria-label')).toContain('flat at 5 over 3 points')
  })

  it('adds the labels of the first and last point', () => {
    const w = mount(Sparkline, { props: { data: [1, 2, 3], labels: ['Mon', 'Tue', 'Wed'] } })
    expect(graphic(w).attributes('aria-label')).toContain('over 3 points, Mon to Wed')
  })

  it('handles empty and single series without inventing a trend', () => {
    const empty = mount(Sparkline, { props: { data: [] } })
    expect(graphic(empty).attributes('aria-label')).toBe('no data')
    expect(empty.find('polyline').exists()).toBe(false)
    const one = mount(Sparkline, { props: { data: [7], show: ['last'] } })
    expect(graphic(one).attributes('aria-label')).toBe('a single value, 7')
    expect(one.find('polyline').exists()).toBe(false)
    expect(one.findAll('[data-slot="sparkline-mark"]')).toHaveLength(1)
  })

  it('marks the last, lowest and highest points', () => {
    const w = mount(Sparkline, { props: { data: [4, 1, 9, 5], show: ['last', 'min', 'max'] } })
    const marks = w.findAll('[data-slot="sparkline-mark"]').map(m => m.attributes('data-mark'))
    expect(marks).toEqual(['min', 'max', 'last'])
    expect(mount(Sparkline, { props: { data: [4, 1, 9, 5] } }).findAll('[data-slot="sparkline-mark"]')).toHaveLength(0)
  })

  it('draws bars from zero and dims the unmarked ones', () => {
    const w = mount(Sparkline, { props: { data: [2, 4, 8], variant: 'bar', show: ['max'] } })
    const bars = w.findAll('[data-slot="sparkline-bar"]')
    expect(bars).toHaveLength(3)
    expect(Number(bars[2]!.attributes('height'))).toBeGreaterThan(Number(bars[0]!.attributes('height')))
    expect(bars[2]!.attributes('fill-opacity')).toBe('1')
    expect(bars[0]!.attributes('fill-opacity')).toBe('0.45')
  })

  it('draws win-loss ticks above, below and on the middle line', () => {
    const w = mount(Sparkline, { props: { data: [1, -1, 0], variant: 'win-loss', height: 24 } })
    const [win, loss, draw] = w.findAll('[data-slot="sparkline-bar"]').map(b => Number(b.attributes('y')))
    expect(win).toBeLessThan(12)
    expect(loss).toBeGreaterThan(12)
    expect(draw).toBeCloseTo(11)
    expect(graphic(w).attributes('aria-label')).toBe('1 won, 1 lost, 1 drawn over 3 points')
  })

  it('sizes the svg from width and height', () => {
    const w = mount(Sparkline, { props: { data: [1, 2], width: 120, height: 32 } })
    expect(graphic(w).attributes('viewBox')).toBe('0 0 120 32')
    expect(graphic(w).attributes('height')).toBe('32')
  })

  it('uses an explicit label instead of the generated sentence', () => {
    expect(graphic(mount(Sparkline, { props: { data: [1, 2], label: 'Score trend' } })).attributes('aria-label')).toBe('Score trend')
  })

  it('adds a table on demand with labels', () => {
    expect(mount(Sparkline, { props: { data: [1, 2] } }).find('table').exists()).toBe(false)
    const w = mount(Sparkline, { props: { data: [1000, 2], labels: ['a', 'b'], table: true, format: { useGrouping: false } } })
    expect(w.findAll('tbody tr')).toHaveLength(2)
    expect(w.get('tbody th').text()).toBe('a')
    expect(w.get('tbody td').text()).toBe('1000')
  })

  it('follows the locale', () => {
    const Root = defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(Sparkline, { data: [1, 5] })) })
    expect(graphic(mount(Root)).attributes('aria-label')).toBe('2 noktada 1 değerinden 5 değerine yükseliyor; en düşük 1, en yüksek 5')
  })

  it('merges a custom class', () => {
    expect(mount(Sparkline, { props: { data: [1], class: 'text-primary' } }).classes()).toContain('text-primary')
  })
})

describe('sparkline helpers', () => {
  it('finds extremes and marks without data', () => {
    expect(extremes([3, 1, 9, 9])).toEqual({ min: 1, max: 9, minIndex: 1, maxIndex: 2 })
    expect(markIndices([], ['last']).size).toBe(0)
  })

  it('centres a flat series', () => {
    const g = computeGeometry([4, 4, 4], 'line', 96, 24, [])
    expect(new Set(g.points.map(p => p.y)).size).toBe(1)
  })
})
