import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { ConfigProvider as ElfConfigProvider } from '../config-provider'
import { buildChartTable, ChartContainer, ChartDataTable, ChartLegend, ChartTooltip, createChartFormatter, LineChart, resolveChartColor, resolveChartSeries } from '.'

// The graphic is drawn by an optional library loaded on demand; the unit tests cover everything around it.
vi.mock('./load', () => ({ loadChartLib: () => new Promise(() => {}) }))

const data = [
  { event: 'Week 1', points: 1250.5, rank: 18 },
  { event: 'Week 2', points: 1830.25, rank: 14 },
]

describe('chart helpers', () => {
  it('maps tokens, custom colours and defaults to a CSS colour', () => {
    expect(resolveChartColor(undefined, 0)).toBe('var(--elf-chart-1)')
    expect(resolveChartColor(undefined, 5)).toBe('var(--elf-chart-1)')
    expect(resolveChartColor('chart-3', 0)).toBe('var(--elf-chart-3)')
    expect(resolveChartColor('--elf-primary', 0)).toBe('var(--elf-primary)')
    expect(resolveChartColor('#ffcc00', 0)).toBe('#ffcc00')
  })

  it('resolves labels, colours and dashes: colors win over config, config wins over defaults', () => {
    const series = resolveChartSeries(['a', 'b', 'c'], { a: { label: 'Alpha', color: 'chart-4' }, b: { color: 'chart-5' } }, ['#fff'])
    expect(series.map(s => s.label)).toEqual(['Alpha', 'b', 'c'])
    expect(series.map(s => s.color)).toEqual(['#fff', 'var(--elf-chart-5)', 'var(--elf-chart-3)'])
    expect(series[0]!.dash).toBeUndefined()
    expect(series[1]!.dash).toBeTruthy()
    expect(series[1]!.dash).not.toBe(series[2]!.dash)
  })

  it('formats numbers and dates with the locale', () => {
    expect(createChartFormatter('en')(1234.5)).toBe('1,234.5')
    expect(createChartFormatter('tr')(1234.5)).toBe('1.234,5')
    expect(createChartFormatter('en')('Week 1')).toBe('Week 1')
    expect(createChartFormatter('en')(null)).toBe('')
    expect(createChartFormatter('not a locale!')(1000)).toBeTruthy()
    expect(createChartFormatter('en')(new Date(2025, 2, 9))).toContain('2025')
  })

  it('builds the table rows with the given formatters', () => {
    const rows = buildChartTable(data, 'event', ['points'], v => `<${String(v)}>`, v => `#${String(v)}`)
    expect(rows).toEqual([
      { header: '<Week 1>', cells: ['#1250.5'] },
      { header: '<Week 2>', cells: ['#1830.25'] },
    ])
  })
})

describe('ChartContainer', () => {
  const props = { data, index: 'event', categories: ['points', 'rank'], config: { points: { label: 'Article views', color: 'chart-2' } }, title: 'Scores', description: 'Rising.' }

  it('names the graphic and sets one CSS variable per series', () => {
    const w = mount(ChartContainer, { props })
    const graphic = w.find('[data-slot="chart-graphic"]')
    expect(graphic.attributes('role')).toBe('img')
    expect(graphic.attributes('aria-label')).toBe('Scores. Rising.')
    const style = w.attributes('style')!
    expect(style).toContain('--chart-points: var(--elf-chart-2)')
    expect(style).toContain('--chart-rank: var(--elf-chart-2)')
  })

  it('renders the legend with the series labels', () => {
    const w = mount(ChartContainer, { props })
    expect(w.findAll('[data-slot="chart-legend-item"]').map(i => i.text())).toEqual(['Article views', 'rank'])
    expect(mount(ChartContainer, { props: { ...props, showLegend: false } }).find('[data-slot="chart-legend"]').exists()).toBe(false)
  })

  it('always renders the data table, visually hidden until it is shown', async () => {
    const w = mount(ChartContainer, { props })
    const table = w.find('[data-slot="chart-data-table"]')
    expect(table.attributes('data-visible')).toBe('false')
    expect(table.classes()).toContain('sr-only')
    expect(table.find('caption').text()).toBe('Chart data')
    expect(table.findAll('thead th').map(h => h.text())).toEqual(['event', 'Article views', 'rank'])
    expect(table.findAll('tbody tr')).toHaveLength(2)
    expect(table.findAll('tbody tr')[0]!.findAll('th, td').map(c => c.text())).toEqual(['Week 1', '1,250.5', '18'])

    const toggle = w.find('[data-slot="chart-data-toggle"]')
    expect(toggle.text()).toBe('Show data table')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    expect(toggle.attributes('aria-controls')).toBe(table.attributes('id'))
    await toggle.trigger('click')
    expect(table.attributes('data-visible')).toBe('true')
    expect(table.classes()).not.toContain('sr-only')
    expect(toggle.text()).toBe('Hide data table')
    expect(w.emitted('update:tableVisible')![0]).toEqual([true])
  })

  it('respects tableVisible and can hide the toggle', () => {
    const w = mount(ChartContainer, { props: { ...props, tableVisible: true, showDataToggle: false } })
    expect(w.find('[data-slot="chart-data-table"]').attributes('data-visible')).toBe('true')
    expect(w.find('[data-slot="chart-data-toggle"]').exists()).toBe(false)
  })

  it('uses custom formatters, labels and the index label', () => {
    const w = mount(ChartContainer, {
      props: { ...props, tableVisible: true, yFormatter: (v: number) => `${v} pts`, xFormatter: (v: string) => v.toUpperCase(), indexLabel: 'Event', labels: { chartData: 'Scores table', showData: 'Reveal' } },
    })
    expect(w.find('caption').text()).toBe('Scores table')
    expect(w.find('thead th').text()).toBe('Event')
    expect(w.find('tbody th').text()).toBe('WEEK 1')
    expect(w.find('tbody td').text()).toBe('1250.5 pts')
  })

  it('takes its texts and number format from the active locale', () => {
    const w = mount({ components: { ElfConfigProvider, ChartContainer }, setup: () => ({ props }), template: '<ElfConfigProvider locale="tr"><ChartContainer v-bind="props" /></ElfConfigProvider>' })
    expect(w.find('[data-slot="chart-data-toggle"]').text()).toBe('Veri tablosunu göster')
    expect(w.find('caption').text()).toBe('Grafik verileri')
    expect(w.find('tbody td').text()).toBe('1.250,5')
  })

  it('adds the glass surface', () => {
    const w = mount(ChartContainer, { props: { ...props, glass: true } })
    expect(w.attributes('data-glass')).toBe('')
    expect(w.classes().join(' ')).toContain('backdrop-blur')
  })
})

describe('LineChart', () => {
  it('renders the container, legend and table before the library has loaded', () => {
    const w = mount(LineChart, { props: { data, index: 'event', categories: ['points'], title: 'Points' } })
    expect(w.attributes('data-slot')).toBe('chart-container')
    expect(w.find('[data-slot="chart-graphic"]').attributes('aria-label')).toBe('Points')
    expect(w.findAll('tbody tr')).toHaveLength(2)
    expect(w.attributes('class')).toBeDefined()
  })
})

describe('parts', () => {
  it('lists legend items and tooltip rows', () => {
    const items = [{ key: 'a', label: 'Alpha', color: 'red', dash: '4 2' }]
    expect(mount(ChartLegend, { props: { items, variant: 'box' } }).text()).toBe('Alpha')
    const tip = mount(ChartTooltip, { props: { title: 'Q1', items: [{ label: 'Alpha', value: '12', color: 'red' }] } })
    expect(tip.text()).toContain('Q1')
    expect(tip.text()).toContain('12')
  })

  it('renders a labelled, focusable region when visible', () => {
    const w = mount(ChartDataTable, { props: { caption: 'Data', indexLabel: 'X', columns: ['Y'], rows: [{ header: 'a', cells: ['1'] }], visible: true } })
    expect(w.attributes('role')).toBe('region')
    expect(w.attributes('aria-label')).toBe('Data')
    expect(w.attributes('tabindex')).toBe('0')
  })
})
