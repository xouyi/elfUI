import type { DateValue } from '@internationalized/date'
import type { PopoverContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as DatePicker } from './DatePicker.vue'
export { default as DateRangePicker } from './DateRangePicker.vue'
export { formatDate, formatDateRange } from './format'

type Matcher = (date: DateValue) => boolean
type WeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6

/** A selected range. Both ends are `undefined` while nothing is picked and `end` is `undefined` after the first click. */
export interface DatePickerRange {
  start: DateValue | undefined
  end: DateValue | undefined
}

interface DatePickerBaseProps {
  /** Text shown in the trigger while nothing is selected. Defaults to the locale message `pickDate` (`pickDateRange` for the range picker). */
  placeholder?: string
  /** Disables the trigger and the calendar. */
  disabled?: boolean
  /** Marks the trigger as invalid: sets `aria-invalid="true"` and the destructive border and ring. Inside an `ElfField` the field's own invalid state applies too. */
  invalid?: boolean
  /** Shows a clear button while a value is selected. Its name defaults to the locale message `clear`. */
  clearable?: boolean
  /** Accessible name of the clear button. Defaults to the locale message `clear`. */
  clearLabel?: string
  /** Frosted-glass surface on the trigger and on the popover content. Both render `data-glass`. */
  glass?: boolean
  /** BCP 47 locale for month names, weekdays and the trigger text. Defaults to the active ElfUI locale. */
  locale?: string
  /** The earliest date that can be selected. */
  minValue?: DateValue
  /** The latest date that can be selected. */
  maxValue?: DateValue
  /** Marks dates that cannot be selected. They stay visible and are announced as unavailable. */
  isDateUnavailable?: Matcher
  /** Disables dates. */
  isDateDisabled?: Matcher
  /** First day of the week, 0 (Sunday) to 6. Defaults to Sunday. */
  weekStartsOn?: WeekStartsOn
  /** Months shown side by side. */
  numberOfMonths?: number
  /** Opens the popover on the given side of the trigger. */
  side?: PopoverContentProps['side']
  /** Alignment of the popover against the trigger. */
  align?: PopoverContentProps['align']
  /** Controlled open state. Use `v-model:open`. */
  open?: boolean
  /** Close the popover after a date (or a complete range) is selected. */
  closeOnSelect?: boolean
  /** Extra classes for the trigger button, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the popover content. */
  contentClass?: HTMLAttributes['class']
}

export interface DatePickerProps extends DatePickerBaseProps {
  /** The selected date. Use `v-model`. */
  modelValue?: DateValue | null
  /** Formats the date for the trigger. Defaults to `Intl.DateTimeFormat` with `dateStyle: 'medium'` in the active locale. */
  format?: (date: DateValue) => string
}

export interface DateRangePickerProps extends DatePickerBaseProps {
  /** The selected range. Use `v-model`. */
  modelValue?: DatePickerRange | null
  /** Formats one end of the range for the trigger. Defaults to `Intl.DateTimeFormat` with `dateStyle: 'medium'` in the active locale. */
  format?: (date: DateValue) => string
}
