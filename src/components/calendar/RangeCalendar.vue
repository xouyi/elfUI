<script setup lang="ts">
import type { RangeCalendarRootEmits } from 'reka-ui'
import type { RangeCalendarProps } from './index'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import {
  RangeCalendarCell,
  RangeCalendarCellTrigger,
  RangeCalendarGrid,
  RangeCalendarGridBody,
  RangeCalendarGridHead,
  RangeCalendarGridRow,
  RangeCalendarHeadCell,
  RangeCalendarHeader,
  RangeCalendarHeading,
  RangeCalendarNext,
  RangeCalendarPrev,
  RangeCalendarRoot,
  useForwardPropsEmits,
} from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import { calendarCellClass, calendarDayClass, calendarGridClass, calendarHeadCellClass, calendarMonthsClass, calendarRangeClass } from './styles'

const props = withDefaults(defineProps<RangeCalendarProps>(), {
  glass: false,
})
const emits = defineEmits<RangeCalendarRootEmits>()

const { t, locale } = useElfLocale()

const delegatedProps = reactiveOmit(props, 'class', 'glass', 'previousLabel', 'nextLabel', 'locale', 'calendarLabel')
const forwarded = useForwardPropsEmits(delegatedProps, emits)

const navClass = cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'size-8 bg-transparent p-0 opacity-80 hover:opacity-100 rtl:rotate-180')
</script>

<template>
  <RangeCalendarRoot
    v-slot="{ grid, weekDays }"
    data-slot="range-calendar"
    :data-glass="props.glass ? '' : undefined"
    :locale="props.locale ?? locale.code"
    :calendar-label="props.calendarLabel ?? t('calendar')"
    v-bind="forwarded"
    :class="cn('w-fit rounded-md p-3', props.glass && [glassClasses, 'text-foreground'], props.class)"
  >
    <RangeCalendarHeader data-slot="range-calendar-header" class="relative flex w-full items-center justify-between gap-2 pb-2">
      <RangeCalendarPrev data-slot="range-calendar-prev" data-elf-corner="flat" :aria-label="props.previousLabel ?? t('previousMonth')" :class="navClass">
        <ChevronLeft class="size-4" aria-hidden="true" />
      </RangeCalendarPrev>
      <RangeCalendarHeading data-slot="range-calendar-heading" class="text-sm font-medium" />
      <RangeCalendarNext data-slot="range-calendar-next" data-elf-corner="flat" :aria-label="props.nextLabel ?? t('nextMonth')" :class="navClass">
        <ChevronRight class="size-4" aria-hidden="true" />
      </RangeCalendarNext>
    </RangeCalendarHeader>

    <div :class="calendarMonthsClass">
      <RangeCalendarGrid v-for="month in grid" :key="month.value.toString()" data-slot="range-calendar-grid" :class="calendarGridClass">
        <RangeCalendarGridHead>
          <RangeCalendarGridRow class="flex">
            <RangeCalendarHeadCell v-for="day in weekDays" :key="day" :class="calendarHeadCellClass">
              {{ day }}
            </RangeCalendarHeadCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridHead>
        <RangeCalendarGridBody>
          <RangeCalendarGridRow v-for="(weekDates, index) in month.rows" :key="`weekDate-${index}`" class="mt-2 flex w-full">
            <RangeCalendarCell v-for="weekDate in weekDates" :key="weekDate.toString()" :date="weekDate" :class="calendarCellClass">
              <RangeCalendarCellTrigger
                :day="weekDate"
                :month="month.value"
                data-slot="range-calendar-day"
                :class="cn(calendarDayClass, calendarRangeClass)"
              />
            </RangeCalendarCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridBody>
      </RangeCalendarGrid>
    </div>
  </RangeCalendarRoot>
</template>
