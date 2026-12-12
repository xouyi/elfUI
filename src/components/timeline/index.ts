import type { VariantProps } from 'class-variance-authority'
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Timeline } from './Timeline.vue'
export { default as TimelineConnector } from './TimelineConnector.vue'
export { default as TimelineContent } from './TimelineContent.vue'
export { default as TimelineItem } from './TimelineItem.vue'
export { default as TimelineMarker } from './TimelineMarker.vue'
export { default as TimelineTime } from './TimelineTime.vue'
export { default as TimelineTitle } from './TimelineTitle.vue'

/**
 * The list owns `data-orientation` and `data-align`; every part lays itself out from those attributes through
 * `group-data-*` variants, so the parts need no shared JavaScript state.
 */
export const timelineVariants = cva('group/timeline flex list-none p-0 data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col', {
  variants: {
    orientation: { vertical: '', horizontal: '' },
    align: { start: '', alternate: '' },
  },
  defaultVariants: { orientation: 'vertical', align: 'start' },
})

/** One entry. A two-row grid: the marker and connector on the first row (or column), the content next to or below them. */
export const timelineItemClass = 'group/timeline-item relative grid min-w-0 group-data-[orientation=horizontal]/timeline:flex-1 group-data-[orientation=horizontal]/timeline:grid-cols-[auto_1fr] group-data-[orientation=horizontal]/timeline:gap-x-2 group-data-[orientation=horizontal]/timeline:gap-y-3 group-data-[orientation=vertical]/timeline:grid-cols-[auto_1fr] group-data-[orientation=vertical]/timeline:gap-x-3 group-data-[align=alternate]/timeline:group-data-[orientation=vertical]/timeline:grid-cols-[1fr_auto_1fr]'

export const timelineMarkerVariants = cva('relative z-10 flex size-6 shrink-0 items-center justify-center rounded-(--elf-radius-pill) border-2 bg-background text-sm [&_svg]:size-3.5 row-start-1 group-data-[orientation=vertical]/timeline:col-start-1 group-data-[align=alternate]/timeline:group-data-[orientation=vertical]/timeline:col-start-2 group-data-[orientation=horizontal]/timeline:col-start-1', {
  variants: {
    variant: {
      default: 'border-primary text-primary',
      success: 'border-success-text text-success-text',
      warning: 'border-warning-text text-warning-text',
      destructive: 'border-destructive-text text-destructive-text',
    },
  },
  defaultVariants: { variant: 'default' },
})

/** The line that joins a marker to the next one. Hidden on the last item. */
export const timelineConnectorClass = 'bg-border group-last/timeline-item:hidden group-data-[orientation=horizontal]/timeline:col-start-2 group-data-[orientation=horizontal]/timeline:row-start-1 group-data-[orientation=horizontal]/timeline:h-px group-data-[orientation=horizontal]/timeline:w-full group-data-[orientation=horizontal]/timeline:self-center group-data-[orientation=vertical]/timeline:col-start-1 group-data-[orientation=vertical]/timeline:row-start-2 group-data-[orientation=vertical]/timeline:min-h-6 group-data-[orientation=vertical]/timeline:w-px group-data-[orientation=vertical]/timeline:justify-self-center group-data-[align=alternate]/timeline:group-data-[orientation=vertical]/timeline:col-start-2'

export const timelineContentClass = 'min-w-0 text-sm wrap-break-word group-data-[orientation=horizontal]/timeline:col-span-2 group-data-[orientation=horizontal]/timeline:row-start-2 group-data-[orientation=vertical]/timeline:col-start-2 group-data-[orientation=vertical]/timeline:row-span-2 group-data-[orientation=vertical]/timeline:row-start-1 group-data-[orientation=vertical]/timeline:pb-6 group-last/timeline-item:pb-0 group-data-[align=alternate]/timeline:group-data-[orientation=vertical]/timeline:group-odd/timeline-item:col-start-1 group-data-[align=alternate]/timeline:group-data-[orientation=vertical]/timeline:group-odd/timeline-item:text-end group-data-[align=alternate]/timeline:group-data-[orientation=vertical]/timeline:group-even/timeline-item:col-start-3'

export type TimelineVariants = VariantProps<typeof timelineVariants>
export type TimelineMarkerVariants = VariantProps<typeof timelineMarkerVariants>

export interface TimelineProps extends PrimitiveProps {
  /** Direction of the list. */
  orientation?: TimelineVariants['orientation']
  /** `start` keeps every entry on one side of the line; `alternate` puts entries on both sides (vertical only). */
  align?: TimelineVariants['align']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TimelineItemProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TimelineMarkerProps extends PrimitiveProps {
  /** Colour of the ring and the icon. The marker is decorative: say the status in the text too. */
  variant?: TimelineMarkerVariants['variant']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TimelineConnectorProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TimelineContentProps extends PrimitiveProps {
  /** Draw the content as a bordered card. */
  card?: boolean
  /**
   * Frosted-glass card: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Implies `card`. It falls back to the opaque surface when `backdrop-filter`
   * is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The part renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TimelineTitleProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TimelineTimeProps extends PrimitiveProps {
  /** Machine-readable value of the `datetime` attribute. A `Date` is written as an ISO string. Without slot content the date is also shown, formatted for the active locale. */
  datetime?: string | Date
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
