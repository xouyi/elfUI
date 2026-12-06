import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Meter } from './Meter.vue'

export const meterVariants = cva(
  'relative overflow-hidden rounded-(--elf-radius-pill) bg-secondary forced-colors:border forced-colors:border-[CanvasText]',
  {
    variants: {
      size: {
        sm: 'data-[orientation=horizontal]:h-2 data-[orientation=vertical]:w-2',
        default: 'data-[orientation=horizontal]:h-3 data-[orientation=vertical]:w-3',
        lg: 'data-[orientation=horizontal]:h-4 data-[orientation=vertical]:w-4',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

export type MeterVariants = VariantProps<typeof meterVariants>

/** What the position of the value means: `good` is the optimum region, `caution` a region next to it, `critical` a region further away. */
export type MeterZone = 'good' | 'caution' | 'critical'

export interface MeterProps {
  /** The measurement, clamped to `min` and `max`. */
  value: number
  /** Lowest value of the scale. */
  min?: number
  /** Highest value of the scale. */
  max?: number
  /**
   * Upper edge of the low region, as in the native `<meter>`. Values below it are in the low region. Defaults to `min`
   * (no low region).
   */
  low?: number
  /**
   * Lower edge of the high region. Values above it are in the high region. Defaults to `max` (no high region).
   */
  high?: number
  /**
   * The value that is best, as in the native `<meter>`: it decides which region is good. Put it in the middle region for a
   * target range (battery voltage), below `low` when less is better (error count) or above `high` when more is better
   * (charge). Without `low`, `high` and `optimum` the meter makes no judgement and the fill uses the primary colour.
   */
  optimum?: number
  /**
   * Accessible name of the meter ("Battery voltage"). Visible when `showValue` is set. Use `aria-labelledby` instead when a
   * visible label already exists.
   */
  label?: string
  /**
   * Replaces the default reading ("12.4 of 16") used for `aria-valuetext` and the visible text, for example "12.4 V of
   * 16 V". The zone name ("Good", "Caution", "Critical") is always appended, so the zone is never only a colour.
   */
  valueText?: string
  /** Show the label and the reading (value and zone) above the bar as text. */
  showValue?: boolean
  /** Direction of the bar. A vertical meter is as tall as its container, which defaults to 8rem. */
  orientation?: 'horizontal' | 'vertical'
  /** Bar thickness. */
  size?: MeterVariants['size']
  /** Extra classes for the whole component, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the track. */
  trackClass?: HTMLAttributes['class']
}

export interface MeterResolved {
  /** Value clamped into the scale. */
  value: number
  min: number
  max: number
  /** Position of the value on the scale, 0 to 100. */
  percent: number
  /** Edge positions of the low and high regions as percentages, `undefined` when they sit on the ends of the scale. */
  lowPercent?: number
  highPercent?: number
  /** `undefined` when no `low`, `high` or `optimum` was given. */
  zone?: MeterZone
}

/**
 * Resolves the zone of a value with the rules of the native `<meter>`: the scale has a low region (below `low`), a middle
 * region and a high region (above `high`). The region that holds `optimum` is good, a region next to it is a caution and a
 * region further away is critical.
 */
export function resolveMeter(input: { value: number, min?: number, max?: number, low?: number, high?: number, optimum?: number }): MeterResolved {
  const min = Number.isFinite(input.min) ? input.min! : 0
  let max = Number.isFinite(input.max) ? input.max! : 100
  if (max <= min) max = min + 100
  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  const value = clamp(Number.isFinite(input.value) ? input.value : min)
  const low = clamp(input.low ?? min)
  const high = Math.max(low, clamp(input.high ?? max))
  const percentOf = (n: number) => Math.round((n - min) / (max - min) * 100000) / 1000

  const judged = input.low !== undefined || input.high !== undefined || input.optimum !== undefined
  let zone: MeterZone | undefined
  if (judged) {
    const optimum = clamp(input.optimum ?? (min + max) / 2)
    const region = (n: number) => (n < low ? 0 : n > high ? 2 : 1)
    const distance = Math.abs(region(value) - region(optimum))
    zone = distance === 0 ? 'good' : distance === 1 ? 'caution' : 'critical'
  }

  return {
    value,
    min,
    max,
    percent: percentOf(value),
    lowPercent: low > min ? percentOf(low) : undefined,
    highPercent: high < max ? percentOf(high) : undefined,
    zone,
  }
}
