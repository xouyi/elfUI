import type { CalendarRootProps, RangeCalendarRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as Calendar } from './Calendar.vue'
export { default as RangeCalendar } from './RangeCalendar.vue'
export { calendarCellClass, calendarDayClass, calendarGridClass, calendarHeadCellClass, calendarMonthsClass, calendarRangeClass, calendarSelectedClass } from './styles'

interface CalendarSurfaceProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
  /** Accessible name of the previous month button. Defaults to the locale message `previousMonth`. */
  previousLabel?: string
  /** Accessible name of the next month button. Defaults to the locale message `nextMonth`. */
  nextLabel?: string
}

export interface CalendarProps extends CalendarRootProps, CalendarSurfaceProps {}
export interface RangeCalendarProps extends RangeCalendarRootProps, CalendarSurfaceProps {}
