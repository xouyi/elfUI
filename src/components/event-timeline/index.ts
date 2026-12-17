import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as EventTimeline } from './EventTimeline.vue'

/**
 * The mark of one event kind. Each kind gets its own shape and tone (in order of first appearance), so the kind is never
 * told by colour alone.
 */
export const eventTimelineMarkerVariants = cva(
  'block size-2.5 transition-transform duration-(--elf-duration-fast) ease-(--elf-ease-out) group-hover:scale-125 motion-reduce:transition-none forced-colors:bg-[CanvasText]',
  {
    variants: {
      shape: {
        circle: 'rounded-full',
        diamond: 'rotate-45',
        square: '',
        triangle: '[clip-path:polygon(50%_0,100%_100%,0_100%)]',
      },
      tone: {
        primary: 'bg-primary',
        success: 'bg-success',
        warning: 'bg-warning',
        destructive: 'bg-destructive',
      },
    },
    defaultVariants: {
      shape: 'circle',
      tone: 'primary',
    },
  },
)

export type EventTimelineMarkerVariants = VariantProps<typeof eventTimelineMarkerVariants>

/** One event on the track. */
export interface EventTimelineEvent {
  /** Position in seconds. */
  time: number
  /** Short name, used as the accessible name of the marker. */
  label: string
  /** Category ("chapter", "question"). Events of one kind share a shape, and the kinds are listed under the track. */
  kind?: string
}

export interface EventTimelineProps {
  /** Length of the track in seconds. */
  duration: number
  /** Events to mark on the track. They are rendered, and reached with the keyboard, in time order. */
  events?: EventTimelineEvent[]
  /**
   * An audio or video element to keep in sync: its `timeupdate` moves the scrubber and the scrubber, a marker or the jump
   * keys set its `currentTime`. Without it the timeline is a plain scrubber. Listeners are removed on unmount.
   */
  media?: HTMLMediaElement | null
  /** Width of the track as a multiple of the container (1 or more); above 1 the track scrolls sideways. */
  zoom?: number
  /** Accessible name of the scrubber. Defaults to the locale message "Playback position". */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
