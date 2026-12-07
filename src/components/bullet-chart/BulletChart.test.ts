import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { normalizeRanges, resolveBands, toPercent } from './bullet-chart'
import { BulletChart } from '.'

const ranges = [{ to: 50, label: 'poor' }, { to: 80, label: 'ok' }, { to: 100, label: 'good' }]
const graphic = (w: ReturnType<typeof mount>) => w.get('[data-slot="bullet-chart-graphic"]')

describe('BulletChart', () => {
  it('renders one image named by a generated sentence', () => {
    const w = mount(BulletChart, { props: { label: 'Completion', value: 82, target: 90, ranges } })
    expect(w.attributes('data-slot')).toBe('bullet-chart')
    expect(graphic(w).attributes('role')).toBe('img')
    expect(graphic(w).attributes('aria-label')).toBe('Completion: 82 of target 90, in the good range')
  })

  it('works without a target, without ranges and without a label', () => {
    expect(graphic(mount(BulletChart, { props: { value: 5 } })).attributes('aria-label')).toBe('5')
    expect(graphic(mount(BulletChart, { props: { value: 5, target: 8 } })).attributes('aria-label')).toBe('5 of target 8')
  })

  it('names an unlabelled band by its position', () => {
    const w = mount(BulletChart, { props: { value: 60, ranges: [20, 70, 100] } })
    expect(graphic(w).attributes('aria-label')).toBe('60, in range 2 of 3')
  })

  it('does not require a chart dependency and draws track, bands, bar and target', () => {
    const w = mount(BulletChart, { props: { value: 60, target: 70, ranges } })
    expect(w.findAll('[data-slot="bullet-chart-range"]')).toHaveLength(3)
    expect(w.find('[data-slot="bullet-chart-bar"]').exists()).toBe(true)
    expect(w.find('[data-slot="bullet-chart-target"]').attributes('vector-effect')).toBe('non-scaling-stroke')
  })

  it('draws the worst band darkest and flips with direction', () => {
    const opacities = (direction: 'higher' | 'lower') => mount(BulletChart, { props: { value: 1, ranges, direction } })
      .findAll('[data-slot="bullet-chart-range"]')
      .map(r => Number(r.attributes('fill-opacity')))
    const higher = opacities('higher')
    expect(higher[0]).toBeGreaterThan(higher[1]!)
    expect(higher[1]).toBeGreaterThan(higher[2]!)
    const lower = opacities('lower')
    expect(lower[2]).toBeGreaterThan(lower[0]!)
  })

  it('sizes the bar from min to the value on the scale', () => {
    const w = mount(BulletChart, { props: { value: 25, max: 100 } })
    expect(w.get('[data-slot="bullet-chart-bar"]').attributes('width')).toBe('25')
    const v = mount(BulletChart, { props: { value: 25, max: 100, orientation: 'vertical' } })
    expect(v.attributes('data-orientation')).toBe('vertical')
    expect(v.get('[data-slot="bullet-chart-bar"]').attributes('height')).toBe('25')
  })

  it('formats numbers with Intl options and with a function', () => {
    const w = mount(BulletChart, { props: { value: 0.5, target: 0.8, format: { style: 'percent' } } })
    expect(graphic(w).attributes('aria-label')).toBe('50% of target 80%')
    const f = mount(BulletChart, { props: { value: 3, format: (n: number) => `${n} V` } })
    expect(graphic(f).attributes('aria-label')).toBe('3 V')
  })

  it('hides the visible header from assistive technology and can drop it', () => {
    const w = mount(BulletChart, { props: { label: 'Completion', value: 5 } })
    expect(w.get('[data-slot="bullet-chart-header"]').attributes('aria-hidden')).toBe('true')
    expect(mount(BulletChart, { props: { value: 5, showValue: false } }).find('[data-slot="bullet-chart-header"]').exists()).toBe(false)
  })

  it('adds a table on demand', () => {
    expect(mount(BulletChart, { props: { value: 5 } }).find('table').exists()).toBe(false)
    const w = mount(BulletChart, { props: { label: 'Storage', value: 58, target: 70, ranges, table: true } })
    expect(w.findAll('tbody tr')).toHaveLength(5)
    expect(w.text()).toContain('Up to 80')
  })

  it('follows the locale', () => {
    const Root = defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(BulletChart, { label: 'Tamamlama', value: 82, target: 90, ranges })) })
    expect(graphic(mount(Root)).attributes('aria-label')).toBe('Tamamlama: Hedef 90 üzerinden 82, good aralığında')
  })

  it('merges a custom class and passes attributes through', () => {
    const w = mount(BulletChart, { props: { value: 1, class: 'max-w-xs' }, attrs: { 'data-x': '1' } })
    expect(w.classes()).toContain('max-w-xs')
    expect(w.attributes('data-x')).toBe('1')
  })
})

describe('bullet chart helpers', () => {
  it('normalises, sorts and clips ranges', () => {
    expect(normalizeRanges([80, { to: 20, label: 'a' }, Number.NaN])).toEqual([{ to: 20, label: 'a' }, { to: 80 }])
    expect(resolveBands([{ to: 50 }, { to: 150 }], 0, 100, 'higher').map(b => [b.from, b.to])).toEqual([[0, 50], [50, 100]])
    expect(resolveBands([{ to: 10 }], 0, 100, 'higher')[0]!.opacity).toBeGreaterThan(0)
  })

  it('keeps positions inside the scale and survives an empty scale', () => {
    expect(toPercent(150, 0, 100)).toBe(100)
    expect(toPercent(-5, 0, 100)).toBe(0)
    expect(toPercent(5, 10, 10)).toBe(0)
  })
})
