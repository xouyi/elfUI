import type { HTMLAttributes } from 'vue'

export { default as Datum } from './Datum.vue'

/** A moment: a `Date`, an ISO 8601 string or a timestamp in milliseconds. */
export type DatumMoment = Date | string | number

export interface DatumProps {
  /**
   * The figure. A number is formatted with the active locale (`12.4` becomes `12,4` in Turkish); a string is shown exactly
   * as given, so pass text when you need a fixed number of decimals.
   */
  value: string | number
  /** Unit shown after the value, for example `V`, `%` or `pcs`. */
  unit?: string
  /**
   * Name of the measurement ("Battery voltage"). It makes the source button read "Source for Battery voltage". Without it
   * the button is named after the value.
   */
  label?: string
  /** Where the value comes from: a sensor, a system, a person or a document ("Pit battery sensor"). */
  source?: string
  /** When the value was measured or last confirmed. The popover shows it in the locale's format and as a relative age. */
  asOf?: DatumMoment
  /** How the value was obtained or calculated ("Median of 5 readings"). The row is hidden when empty. */
  method?: string
  /**
   * Age in milliseconds after which the value counts as stale. A stale value shows the visible text "Stale" next to it, not
   * only a colour. Ignored without `asOf`.
   */
  staleAfter?: number
  /**
   * The moment "now" for the stale check and the relative age. Defaults to the time of mounting on the client; the stale
   * state is not rendered on the server. Pass a fixed value for tests and screenshots.
   */
  now?: DatumMoment
  /** IANA time zone used to format `asOf` ("Europe/Istanbul"). Defaults to the viewer's zone. */
  timeZone?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

/** Converts a `DatumMoment` to milliseconds, or `undefined` when it is missing or not a valid date. */
export function datumMoment(moment: DatumMoment | undefined): number | undefined {
  if (moment === undefined || moment === null || moment === '') return undefined
  const ms = moment instanceof Date ? moment.getTime() : new Date(moment).getTime()
  return Number.isNaN(ms) ? undefined : ms
}

/** Whether a value measured at `asOf` is older than `staleAfter` milliseconds at `now`. */
export function isDatumStale(asOf: number | undefined, now: number | undefined, staleAfter: number | undefined): boolean {
  if (asOf === undefined || now === undefined || staleAfter === undefined) return false
  return now - asOf > staleAfter
}

const relativeUnits: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600 * 1000],
  ['month', 30 * 24 * 3600 * 1000],
  ['day', 24 * 3600 * 1000],
  ['hour', 3600 * 1000],
  ['minute', 60 * 1000],
]

/** "2 hours ago" in the given locale, from the difference between `asOf` and `now`. */
export function formatDatumAge(asOf: number, now: number, locale: string): string {
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  const diff = asOf - now
  for (const [unit, size] of relativeUnits) {
    if (Math.abs(diff) >= size) return formatter.format(Math.round(diff / size), unit)
  }
  return formatter.format(Math.round(diff / 1000), 'second')
}

/** Formats a moment in the locale, falling back to the viewer's zone when `timeZone` is not a valid IANA name. */
export function formatDatumMoment(ms: number, locale: string, timeZone?: string): string {
  const options: Intl.DateTimeFormatOptions = { dateStyle: 'medium', timeStyle: 'short' }
  try {
    return new Intl.DateTimeFormat(locale, { ...options, timeZone }).format(ms)
  }
  catch {
    return new Intl.DateTimeFormat(locale, options).format(ms)
  }
}
