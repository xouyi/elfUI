/** Pure helpers shared by the chart components. No DOM access, safe on the server. */

/** Label and colour of one series (a key of `categories`, or a row of a donut chart). */
export interface ChartSeriesConfig {
  /** Name shown in the legend, tooltip and data table. Defaults to the series key. */
  label?: string
  /** Colour token (`chart-1` to `chart-5`) or any CSS colour (`var(--elf-primary)`, `#ffcc00`). Defaults to the next chart token. */
  color?: string
}

/** Maps a series key to its label and colour. */
export type ChartConfig = Record<string, ChartSeriesConfig>

/** A series with its label, colour and line dash resolved. */
export interface ChartSeries {
  /** The series key. */
  key: string
  /** Display name. */
  label: string
  /** A CSS colour value (usually `var(--elf-chart-N)`). */
  color: string
  /** SVG dash pattern that tells line series apart without colour; `undefined` for a solid line. */
  dash?: string
}

/** One row of a chart data table. */
export interface ChartTableRow {
  /** Formatted value of the index column. */
  header: string
  /** Formatted values, one per column. */
  cells: string[]
}

/** The number of chart colour tokens a theme defines (`--elf-chart-1` to `--elf-chart-5`). */
export const chartColorCount = 5

/** Dash patterns assigned to series in order (the first series stays solid). */
export const chartDashes: ReadonlyArray<string | undefined> = [undefined, '7 4', '2 3', '10 3 2 3', '1 4']

/** Resolves a colour token or CSS colour to a CSS value. `chart-3` becomes `var(--elf-chart-3)`. */
export function resolveChartColor(color: string | undefined, index: number): string {
  if (!color) return `var(--elf-chart-${(index % chartColorCount) + 1})`
  if (/^chart-[1-5]$/.test(color)) return `var(--elf-${color})`
  if (color.startsWith('--')) return `var(${color})`
  return color
}

/** Builds the series list: label from `config` (or the key), colour from `colors[i]`, then `config`, then the chart token. */
export function resolveChartSeries(keys: readonly string[], config: ChartConfig = {}, colors: readonly string[] = []): ChartSeries[] {
  return keys.map((key, i) => ({
    key,
    label: config[key]?.label ?? key,
    color: resolveChartColor(colors[i] ?? config[key]?.color, i),
    dash: chartDashes[i % chartDashes.length],
  }))
}

/** Default tick and value formatter: `Intl.NumberFormat(locale)` for numbers, `Intl.DateTimeFormat(locale)` for dates, text otherwise. */
export function createChartFormatter(locale: string): (value: unknown) => string {
  let numbers: Intl.NumberFormat
  let dates: Intl.DateTimeFormat
  try {
    numbers = new Intl.NumberFormat(locale)
    dates = new Intl.DateTimeFormat(locale)
  }
  catch {
    numbers = new Intl.NumberFormat()
    dates = new Intl.DateTimeFormat()
  }
  return (value) => {
    if (typeof value === 'number') return numbers.format(value)
    if (value instanceof Date) return dates.format(value)
    return value == null ? '' : String(value)
  }
}

/** Builds the rows of the accessible data table from the chart data. */
export function buildChartTable(
  data: ReadonlyArray<Record<string, unknown>>,
  index: string,
  columns: readonly string[],
  formatIndex: (value: unknown) => string,
  formatValue: (value: unknown) => string,
): ChartTableRow[] {
  return data.map(row => ({
    header: formatIndex(row[index]),
    cells: columns.map(key => formatValue(row[key])),
  }))
}
