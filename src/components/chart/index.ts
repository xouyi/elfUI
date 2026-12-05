import type { HTMLAttributes } from 'vue'
import type { ChartConfig, ChartSeries } from './chart'

export { default as AreaChart } from './AreaChart.vue'
export { default as BarChart } from './BarChart.vue'
export { default as ChartContainer } from './ChartContainer.vue'
export { default as ChartDataTable } from './ChartDataTable.vue'
export { default as ChartLegend } from './ChartLegend.vue'
export { default as ChartTooltip } from './ChartTooltip.vue'
export { default as DonutChart } from './DonutChart.vue'
export { default as LineChart } from './LineChart.vue'
export {
  buildChartTable,
  chartColorCount,
  chartDashes,
  createChartFormatter,
  resolveChartColor,
  resolveChartSeries,
} from './chart'
export type { ChartConfig, ChartSeries, ChartSeriesConfig, ChartTableRow } from './chart'

/** One row of chart data: the `index` key holds the x value (or the slice name) and each series key holds a number. */
export type ChartDatum = Record<string, unknown>

/** Text overrides. Each falls back to the active locale (`showData`, `hideData`, `chartData`). */
export interface ChartLabels {
  /** Label of the button that reveals the data table. */
  showData?: string
  /** Label of the button that hides the data table. */
  hideData?: string
  /** Caption of the data table. */
  chartData?: string
}

/** Formats a tick, a tooltip value or a table cell. Defaults to `Intl.NumberFormat` / `Intl.DateTimeFormat` for the active locale. */
export type ChartFormatter = (value: any, index?: number) => string

export interface ChartContainerProps {
  /** Rows of data. Used for the accessible data table. */
  data?: ChartDatum[]
  /** Key of the x value (or the slice name for a donut) in each row. */
  index?: string
  /** Series keys, one number column each. */
  categories?: string[]
  /** Label and colour of each series, keyed by series key. */
  config?: ChartConfig
  /** Series colours in `categories` order: `chart-1` to `chart-5` or any CSS colour. Wins over `config`. */
  colors?: string[]
  /** Short name of the chart. Together with `description` it is the accessible name of the graphic (`role="img"`). */
  title?: string
  /** One or two sentences with the takeaway, appended to the accessible name. */
  description?: string
  /** Height of the graphic in pixels. */
  height?: number
  /** Show the legend under the graphic. */
  showLegend?: boolean
  /** Series shown in the legend. Defaults to the resolved `categories`. */
  legendItems?: ChartSeries[]
  /** Swatch style of the legend: a short line with the series dash pattern, or a filled box. */
  legendVariant?: 'line' | 'box'
  /** Show the data table under the graphic. Supports `v-model:table-visible`. When `false` the table stays in the page, visually hidden, for assistive technology. */
  tableVisible?: boolean
  /** Show the button that toggles the data table. */
  showDataToggle?: boolean
  /** Header of the first table column. Defaults to the `index` key. */
  indexLabel?: string
  /** Formats the index column of the table. */
  xFormatter?: ChartFormatter
  /** Formats the values of the table. */
  yFormatter?: ChartFormatter
  /** Text overrides for the toggle button and the table caption. */
  labels?: ChartLabels
  /**
   * Frosted-glass surface behind the chart: a translucent background with a backdrop blur, a soft edge and an inner top
   * highlight, drawn from the theme tokens `--elf-glass-*`. It falls back to the opaque card surface when `backdrop-filter`
   * is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

/** Props every chart shares. The graphic is drawn with Unovis, loaded on demand in the browser. */
export interface ChartProps extends Omit<ChartContainerProps, 'legendItems' | 'legendVariant'> {
  /** Show the tooltip while hovering the graphic. */
  showTooltip?: boolean
  /** Animate transitions when the data changes. Never animates under `prefers-reduced-motion: reduce`. */
  animate?: boolean
}

export type ChartCurve = 'linear' | 'monotone' | 'step'

/** Props of the charts that plot `index` on the x axis (line, area and bar). */
export interface ChartXYProps extends ChartProps {
  /** Draw the grid lines. */
  showGrid?: boolean
  /** Draw the x axis. */
  showXAxis?: boolean
  /** Draw the y axis. */
  showYAxis?: boolean
  /** Label under the x axis. */
  xLabel?: string
  /** Label beside the y axis. */
  yLabel?: string
}

export interface LineChartProps extends ChartXYProps {
  /** How points are joined. */
  curve?: ChartCurve
  /** Draw a dot on every data point. */
  showMarkers?: boolean
}

export interface AreaChartProps extends ChartXYProps {
  /** How points are joined. */
  curve?: ChartCurve
  /** Stack the series on top of each other instead of overlapping them. */
  stacked?: boolean
}

export interface BarChartProps extends ChartXYProps {
  /** `vertical` draws columns, `horizontal` draws bars from the left (the index goes on the y axis). */
  orientation?: 'vertical' | 'horizontal'
  /** `grouped` puts the series side by side, `stacked` on top of each other. */
  type?: 'grouped' | 'stacked'
}

export interface DonutChartProps extends ChartProps {
  /** Key of the value in each row. Defaults to the first of `categories`. */
  category?: string
  /** Thickness of the ring in pixels. */
  arcWidth?: number
  /** Text in the middle of the ring, for example the total. */
  centerLabel?: string
  /** Smaller text under `centerLabel`. */
  centerSubLabel?: string
}

export interface ChartLegendProps {
  /** Series to list. */
  items: ChartSeries[]
  /** Swatch style: a line with the series dash pattern, or a filled box. */
  variant?: 'line' | 'box'
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ChartTooltipItem {
  /** Series name. */
  label: string
  /** Formatted value. */
  value: string
  /** CSS colour of the swatch. */
  color: string
  /** Dash pattern of the swatch for line series. */
  dash?: string
}

export interface ChartTooltipProps {
  /** Heading, usually the formatted index value. */
  title?: string
  /** One row per series. */
  items: ChartTooltipItem[]
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ChartDataTableProps {
  /** Table caption. */
  caption: string
  /** Header of the first column. */
  indexLabel: string
  /** Column headers after the first. */
  columns: string[]
  /** Table body. */
  rows: Array<{ header: string, cells: string[] }>
  /** Show the table. When `false` it is visually hidden but still read by assistive technology. */
  visible?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
