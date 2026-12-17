import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Logbook } from './Logbook.vue'

/** The article of one entry: a quiet rail on the start edge, in the style of Timeline. */
export const logbookEntryVariants = cva(
  'flex min-w-0 flex-col gap-1.5 border-s border-border py-2 ps-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
)

/** One note in the stream. */
export interface LogbookEntry {
  /** Stable identifier, used as the list key. */
  id: string | number
  /** When it was written: a `Date`, an ISO string or a timestamp in milliseconds. */
  time: Date | string | number
  /** The text. Line breaks are kept. */
  text: string
  /** Who wrote it. */
  author?: string
  /** Short labels shown as badges. */
  tags?: string[]
}

/** How entries are grouped under headings: by calendar `day`, or by a function that returns the group label of an entry. */
export type LogbookGroupBy = 'day' | ((entry: LogbookEntry) => string)

export interface LogbookProps {
  /** Entries in the order they should read (oldest first puts the composer next to the newest). */
  entries: LogbookEntry[]
  /**
   * Adds a heading before each run of entries with the same group. `'day'` groups by calendar day in the locale's format;
   * a function returns the label itself. Entries are not reordered: the groups follow the order of `entries`.
   */
  groupBy?: LogbookGroupBy
  /** Hides the composer. */
  readonly?: boolean
  /** Accessible name of the feed. Defaults to the locale message "Logbook". */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
