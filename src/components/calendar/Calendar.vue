<script setup lang="ts">
import type { CalendarRootEmits } from 'reka-ui'
import type { CalendarProps } from './index'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import {
  CalendarCell,
  CalendarCellTrigger,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHead,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarHeader,
  CalendarHeading,
  CalendarNext,
  CalendarPrev,
  CalendarRoot,
  useForwardPropsEmits,
} from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'
import { calendarCellClass, calendarDayClass, calendarGridClass, calendarHeadCellClass, calendarMonthsClass, calendarSelectedClass } from './styles'

const props = withDefaults(defineProps<CalendarProps>(), {
  glass: false,
})
const emits = defineEmits<CalendarRootEmits>()

const { t, locale } = useElfLocale()

const delegatedProps = reactiveOmit(props, 'class', 'glass', 'previousLabel', 'nextLabel', 'locale', 'calendarLabel')
const forwarded = useForwardPropsEmits(delegatedProps, emits)

const navClass = cn(buttonVariants({ variant: 'outline', size: 'icon' }), 'size-8 bg-transparent p-0 opacity-80 hover:opacity-100 rtl:rotate-180')
</script>

<template>
  <CalendarRoot
    v-slot="{ grid, weekDays }"
    data-slot="calendar"
    :data-glass="props.glass ? '' : undefined"
    :locale="props.locale ?? locale.code"
    :calendar-label="props.calendarLabel ?? t('calendar')"
    v-bind="forwarded"
    :class="cn('w-fit rounded-md p-3', props.glass && [glassClasses, 'text-foreground'], props.class)"
  >
    <CalendarHeader data-slot="calendar-header" class="relative flex w-full items-center justify-between gap-2 pb-2">
      <CalendarPrev data-slot="calendar-prev" data-elf-corner="flat" :aria-label="props.previousLabel ?? t('previousMonth')" :class="navClass">
        <ChevronLeft class="size-4" aria-hidden="true" />
      </CalendarPrev>
      <CalendarHeading data-slot="calendar-heading" class="text-sm font-medium" />
      <CalendarNext data-slot="calendar-next" data-elf-corner="flat" :aria-label="props.nextLabel ?? t('nextMonth')" :class="navClass">
        <ChevronRight class="size-4" aria-hidden="true" />
      </CalendarNext>
    </CalendarHeader>

    <div :class="calendarMonthsClass">
      <CalendarGrid v-for="month in grid" :key="month.value.toString()" data-slot="calendar-grid" :class="calendarGridClass">
        <CalendarGridHead>
          <CalendarGridRow class="flex">
            <CalendarHeadCell v-for="day in weekDays" :key="day" :class="calendarHeadCellClass">
              {{ day }}
            </CalendarHeadCell>
          </CalendarGridRow>
        </CalendarGridHead>
        <CalendarGridBody>
          <CalendarGridRow v-for="(weekDates, index) in month.rows" :key="`weekDate-${index}`" class="mt-2 flex w-full">
            <CalendarCell v-for="weekDate in weekDates" :key="weekDate.toString()" :date="weekDate" :class="calendarCellClass">
              <CalendarCellTrigger
                :day="weekDate"
                :month="month.value"
                data-slot="calendar-day"
                :class="cn(calendarDayClass, calendarSelectedClass)"
              />
            </CalendarCell>
          </CalendarGridRow>
        </CalendarGridBody>
      </CalendarGrid>
    </div>
  </CalendarRoot>
</template>
