import type { HTMLAttributes } from 'vue'

export { default as Sparkline } from './Sparkline.vue'

export type SparklineVariant = 'line' | 'bar' | 'win-loss'

/** Points of the series that get a marker. */
export type SparklineMark = 'last' | 'min' | 'max'

export interface SparklineProps {
  /** The series, oldest first. Without at least two real values there is no trend: one value is described as a single value. */
  data: number[]
  /** One label per point (dates, match names). Used in the generated sentence and the optional table. */
  labels?: string[]
  /** Points to mark: the `last` value, the lowest (`min`) and the highest (`max`). Bars are dimmed except for the marked ones. */
  show?: SparklineMark[]
  /**
   * `line` draws a polyline scaled between the lowest and the highest value, so it shows shape and not size. `bar` draws
   * bars from zero. `win-loss` draws an up tick for a positive value, a down tick for a negative one and a short tick for zero.
   */
  variant?: SparklineVariant
  /** Height in pixels. */
  height?: number
  /** Width in pixels. The graphic scales down with CSS (`class="w-full"`) without losing its stroke width. */
  width?: number
  /** Number formatting for the generated sentence and the table: `Intl.NumberFormat` options or a function. */
  format?: Intl.NumberFormatOptions | ((value: number) => string)
  /** Add a visually hidden table with every value. */
  table?: boolean
  /** Replace the generated sentence, for example with the question the trend answers. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
