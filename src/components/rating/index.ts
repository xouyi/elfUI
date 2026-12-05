import type { VariantProps } from 'class-variance-authority'
import type { RatingRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Rating } from './Rating.vue'

/**
 * Root classes. `size` only sets the `--rating-size` variable that every star reads, so the parts stay independent of
 * each other. The smallest size keeps the 24px WCAG 2.2 target size.
 */
export const ratingVariants = cva(
  'group/rating inline-flex w-fit items-center gap-0.5 select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
  {
    variants: {
      size: {
        sm: '[--rating-size:1.5rem]',
        default: '[--rating-size:1.75rem]',
        lg: '[--rating-size:2.25rem]',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

export type RatingVariants = VariantProps<typeof ratingVariants>

export interface RatingProps extends Omit<RatingRootProps, 'length' | 'step' | 'modelValue' | 'defaultValue'> {
  /** Current rating, bound with `v-model`. `0` or `undefined` means no rating. */
  modelValue?: number
  /** Initial rating when uncontrolled. */
  defaultValue?: number
  /** Number of stars. */
  max?: number
  /** Let users pick half stars (a step of 0.5). */
  allowHalf?: boolean
  /**
   * Show the value without letting users change it. Renders a single image with the accessible name "Rating: 4 of 5"
   * instead of radio buttons. The value may be fractional (an average of 3.7 fills 70% of the fourth star).
   */
  readonly?: boolean
  /** Star size. */
  size?: RatingVariants['size']
  /** Preview the rating under the pointer before it is chosen. */
  hoverable?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
