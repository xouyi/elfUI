import type { SparklineMark, SparklineVariant } from './index'
import type { ElfMessageKey } from '../../composables/use-elf-locale'

/** Pure helpers of the sparkline. No DOM access, safe on the server. */

type Translate = (key: ElfMessageKey, params?: Record<string, string | number>) => string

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

export interface SparklinePoint {
  x: number
  y: number
  value: number
  index: number
}

export interface SparklineGeometry {
  points: SparklinePoint[]
  /** `points` joined for an SVG `polyline`. */
  polyline: string
  bars: Array<{ x: number, y: number, width: number, height: number, index: number }>
  /** Y position of the zero line (bars and win-loss). */
  baseline: number
  /** Indices to mark, by kind. */
  marks: Map<number, SparklineMark[]>
}

const PAD = 3

export function extremes(data: readonly number[]): { min: number, max: number, minIndex: number, maxIndex: number } {
  let minIndex = 0
  let maxIndex = 0
  data.forEach((v, i) => {
    if (v < data[minIndex]!) minIndex = i
    if (v > data[maxIndex]!) maxIndex = i
  })
  return { min: data[minIndex] ?? 0, max: data[maxIndex] ?? 0, minIndex, maxIndex }
}

export function markIndices(data: readonly number[], show: readonly SparklineMark[]): Map<number, SparklineMark[]> {
  const marks = new Map<number, SparklineMark[]>()
  if (!data.length) return marks
  const { minIndex, maxIndex } = extremes(data)
  const add = (i: number, m: SparklineMark) => marks.set(i, [...(marks.get(i) ?? []), m])
  if (show.includes('min')) add(minIndex, 'min')
  if (show.includes('max')) add(maxIndex, 'max')
  if (show.includes('last')) add(data.length - 1, 'last')
  return marks
}

export function computeGeometry(data: readonly number[], variant: SparklineVariant, width: number, height: number, show: readonly SparklineMark[]): SparklineGeometry {
  const n = data.length
  const innerW = width - PAD * 2
  const innerH = height - PAD * 2
  const marks = markIndices(data, show)
  const { min, max } = extremes(data)
  const y = (lo: number, hi: number, v: number) => (hi === lo ? PAD + innerH / 2 : PAD + innerH - ((v - lo) / (hi - lo)) * innerH)
  const x = (i: number) => (n === 1 ? width / 2 : PAD + (i / (n - 1)) * innerW)

  if (variant === 'line') {
    const points = data.map((value, index) => ({ x: x(index), y: y(min, max, value), value, index }))
    return { points, polyline: points.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' '), bars: [], baseline: height - PAD, marks }
  }

  const slot = innerW / Math.max(n, 1)
  const barWidth = Math.max(1, slot * 0.7)
  const bx = (i: number) => PAD + i * slot + (slot - barWidth) / 2
  if (variant === 'bar') {
    // Bars start at zero (or at the lowest value when every value is negative / positive) so their length is honest.
    const lo = Math.min(0, min)
    const hi = Math.max(0, max)
    const zero = y(lo, hi, 0)
    const bars = data.map((value, index) => {
      const top = y(lo, hi, value)
      const h = Math.max(Math.abs(zero - top), value === 0 ? 0 : 1)
      return { x: bx(index), y: Math.min(zero, top), width: barWidth, height: h, index }
    })
    return { points: [], polyline: '', bars, baseline: zero, marks }
  }

  // win-loss: fixed ticks above and below the middle line.
  const mid = height / 2
  const tick = innerH / 2
  const bars = data.map((value, index) => {
    if (value > 0) return { x: bx(index), y: mid - tick, width: barWidth, height: tick - 1, index }
    if (value < 0) return { x: bx(index), y: mid + 1, width: barWidth, height: tick - 1, index }
    return { x: bx(index), y: mid - 1, width: barWidth, height: 2, index }
  })
  return { points: [], polyline: '', bars, baseline: mid, marks }
}

/** The sentence an assistive technology reads: "rising from 12 to 30 over 7 points, Mon to Sun; low 12, high 30". */
export function describeSparkline(t: Translate, options: { data: readonly number[], labels?: readonly string[], variant: SparklineVariant, format: (value: number) => string }): string {
  const { data, labels, variant, format } = options
  const count = data.length
  if (!count) return t('sparklineEmpty')
  const first = data[0]!
  const last = data[count - 1]!
  if (variant === 'win-loss') {
    const wins = data.filter(v => v > 0).length
    const losses = data.filter(v => v < 0).length
    return t('sparklineWinLoss', { wins, losses, draws: count - wins - losses, count })
  }
  if (count === 1) return t('sparklineSingle', { to: format(last) })
  const key = last > first ? 'sparklineRising' : last < first ? 'sparklineFalling' : 'sparklineFlat'
  let sentence = t(key, { from: format(first), to: format(last), count })
  if (labels && labels.length >= 2 && labels[0] && labels[count - 1]) sentence = t('sparklineSpan', { summary: sentence, first: labels[0], last: labels[count - 1]! })
  const { min, max } = extremes(data)
  return t('sparklineExtremes', { summary: sentence, min: format(min), max: format(max) })
}
