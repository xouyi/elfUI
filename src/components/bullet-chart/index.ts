import type { HTMLAttributes } from 'vue'

export { default as BulletChart } from './BulletChart.vue'

/** One qualitative band of a bullet chart: it runs from the previous band's `to` (or `min`) up to `to`. */
export interface BulletChartRange {
  /** Upper end of the band, in the unit of `value`. */
  to: number
  /** Name of the band ("poor", "ok", "good"), used in the generated sentence. Without it the sentence says "range 2 of 3". */
  label?: string
}

/** Which end of the scale is the good one. It decides which band is drawn darkest. */
export type BulletChartDirection = 'higher' | 'lower'

export type BulletChartOrientation = 'horizontal' | 'vertical'

export interface BulletChartProps {
  /** The measure. Drawn as the dark bar. */
  value: number
  /** The goal, drawn as a line across the bar. */
  target?: number
  /**
   * Qualitative bands in ascending order, as thresholds (`[60, 80, 100]`) or as `{ to, label }` objects. They are drawn
   * with neutral tints of the foreground token, never with traffic-light colours, so the chart reads the same without colour.
   */
  ranges?: Array<number | BulletChartRange>
  /** End of the scale. Defaults to the largest of the last band, the value and the target. */
  max?: number
  /** Start of the scale. The bar always starts here, so keep it at `0` unless the measure cannot go below another value. */
  min?: number
  /** What is measured. Starts the generated sentence and is shown above the chart. */
  label?: string
  /**
   * Number formatting for the value, target and band edges: `Intl.NumberFormat` options (used with the locale of the
   * `ElfConfigProvider`) or a function.
   */
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  /** Whether a high or a low value is good. The darkest band is the worst one: the lowest for `higher`, the highest for `lower`. */
  direction?: BulletChartDirection
  /** Direction of the bar. */
  orientation?: BulletChartOrientation
  /** Show the label and the formatted value as text above the chart. Turn it off when the surrounding layout shows them. */
  showValue?: boolean
  /** Add a visually hidden table with the value, the target and the bands. */
  table?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
