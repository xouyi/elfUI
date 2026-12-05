import type { DateValue } from '@internationalized/date'
import { getLocalTimeZone } from '@internationalized/date'

/** Formats a date with `Intl.DateTimeFormat` (`dateStyle: 'medium'`) in the given locale. */
export function formatDate(date: DateValue, locale: string, options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }): string {
  return new Intl.DateTimeFormat(locale, options).format(date.toDate(getLocalTimeZone()))
}

/** Formats a range as `start – end`; a range without an end shows the start and an en dash. */
export function formatDateRange(range: { start?: DateValue, end?: DateValue }, format: (date: DateValue) => string): string {
  if (!range.start)
    return ''
  return range.end ? `${format(range.start)} – ${format(range.end)}` : `${format(range.start)} –`
}
