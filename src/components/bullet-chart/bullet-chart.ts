import type { ElfMessageKey } from '../../composables/use-elf-locale'
import type { BulletChartDirection, BulletChartRange } from './index'

/** Pure helpers of the bullet chart. No DOM access, safe on the server. */

export interface ResolvedBand {
  /** Start of the band on the scale. */
  from: number
  /** End of the band on the scale. */
  to: number
  /** The band's own name, or undefined when none was given. */
  label?: string
  /** Fill opacity of the foreground tint: the worst band is the darkest. */
  opacity: number
}

/** Opacities of the lightest and the darkest band. Both keep the value bar (foreground) at 3:1 or more against the band. */
const LIGHTEST = 0.1
const DARKEST = 0.3

export function normalizeRanges(ranges: ReadonlyArray<number | BulletChartRange> | undefined): BulletChartRange[] {
  return (ranges ?? [])
    .map(r => (typeof r === 'number' ? { to: r } : r))
    .filter(r => Number.isFinite(r.to))
    .sort((a, b) => a.to - b.to)
}

/** Builds the drawn bands, clipped to `min..max`. */
export function resolveBands(ranges: BulletChartRange[], min: number, max: number, direction: BulletChartDirection): ResolvedBand[] {
  const n = ranges.length
  let from = min
  return ranges.map((r, i) => {
    const to = Math.min(Math.max(r.to, from), max)
    // Rank 0 is the worst band: the lowest when higher is better, the highest when lower is better.
    const worstRank = direction === 'higher' ? i : n - 1 - i
    const darkness = n === 1 ? 1 : 1 - worstRank / (n - 1)
    const band = { from, to, label: r.label, opacity: LIGHTEST + (DARKEST - LIGHTEST) * darkness }
    from = to
    return band
  })
}

/** Position of `value` on the scale as a number from 0 to 100. */
export function toPercent(value: number, min: number, max: number): number {
  if (max <= min) return 0
  return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
}

/** Index of the band that contains `value` (the last band for values above it), or -1 without bands. */
export function bandIndex(ranges: BulletChartRange[], value: number): number {
  if (!ranges.length) return -1
  const i = ranges.findIndex(r => value <= r.to)
  return i === -1 ? ranges.length - 1 : i
}

// Same helper as in sparkline.ts on purpose: each registry item installs on its own, so they do not import each other.
export function createNumberFormatter(locale: string, format: Intl.NumberFormatOptions | ((value: number) => string) | undefined): (value: number) => string {
  if (typeof format === 'function') return format
  let numbers: Intl.NumberFormat
  try {
    numbers = new Intl.NumberFormat(locale, format)
  }
  catch {
    numbers = new Intl.NumberFormat()
  }
  return value => numbers.format(value)
}

export type Translate = (key: ElfMessageKey, params?: Record<string, string | number>) => string

/** The sentence an assistive technology reads instead of the graphic: "Completion: 82 of target 90, in the good range". */
export function describeBullet(t: Translate, options: { label?: string, value: string, target?: string, range?: { label?: string, index: number, count: number } }): string {
  let sentence = options.target === undefined ? options.value : t('bulletOfTarget', { value: options.value, target: options.target })
  if (options.range) {
    sentence = options.range.label
      ? t('bulletInRange', { summary: sentence, range: options.range.label })
      : t('bulletInUnnamedRange', { summary: sentence, index: options.range.index + 1, count: options.range.count })
  }
  return options.label ? `${options.label}: ${sentence}` : sentence
}
