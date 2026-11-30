import type { VariantProps } from 'class-variance-authority'
import type { SliderRangeProps as RekaSliderRangeProps, SliderRootProps, SliderThumbProps as RekaSliderThumbProps, SliderTrackProps as RekaSliderTrackProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Slider } from './Slider.vue'
export { default as SliderRange } from './SliderRange.vue'
export { default as SliderThumb } from './SliderThumb.vue'
export { default as SliderTrack } from './SliderTrack.vue'

/**
 * Root classes. `size` and `variant` only set three CSS variables (`--slider-track`, `--slider-thumb`, `--slider-color`)
 * that the track, range and thumb parts read, so the parts stay independent of each other.
 */
export const sliderVariants = cva(
  'group/slider relative flex touch-none items-center select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[orientation=horizontal]:min-h-6 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-6 data-[orientation=vertical]:flex-col',
  {
    variants: {
      size: {
        sm: '[--slider-thumb:1rem] [--slider-track:0.25rem]',
        default: '[--slider-thumb:1.25rem] [--slider-track:0.375rem]',
        lg: '[--slider-thumb:1.5rem] [--slider-track:0.5rem]',
      },
      variant: {
        default: '[--slider-color:var(--color-primary)]',
        destructive: '[--slider-color:var(--color-destructive-text)]',
        success: '[--slider-color:var(--color-success-text)]',
        warning: '[--slider-color:var(--color-warning-text)]',
      },
    },
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
  },
)

export type SliderVariants = VariantProps<typeof sliderVariants>

export interface SliderProps extends SliderRootProps {
  /** Track thickness and thumb size. */
  size?: SliderVariants['size']
  /** Color of the filled range and the thumb border. */
  variant?: SliderVariants['variant']
  /**
   * Accessible name of each thumb, by index. Use it for range sliders ("Minimum price", "Maximum price").
   * Without it a single thumb takes `aria-label` / `aria-labelledby`, and several thumbs add "Minimum" / "Maximum" to that name.
   */
  thumbLabels?: string[]
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The root renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes for the root, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the track. */
  trackClass?: HTMLAttributes['class']
  /** Extra classes for the filled range. */
  rangeClass?: HTMLAttributes['class']
  /** Extra classes for every thumb. */
  thumbClass?: HTMLAttributes['class']
}

export interface SliderTrackProps extends RekaSliderTrackProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SliderRangeProps extends RekaSliderRangeProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SliderThumbProps extends RekaSliderThumbProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
